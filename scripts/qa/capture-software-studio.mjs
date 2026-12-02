import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [baseUrl = "http://127.0.0.1:4322", outputDir = "docs/reports/software-studio-captures"] = process.argv.slice(2);
const widths = [320, 390, 768, 1024, 1440];
const routes = [
  { id: "home-en", path: "/" },
  { id: "home-es", path: "/es/" },
  { id: "case-en", path: "/work/marfen/" },
  { id: "case-es", path: "/es/trabajos/marfen/" },
];
const ignoredConsoleUrls = ["/_vercel/"];

const collectPageReport = () => {
  const documentElement = document.documentElement;
  const visible = (element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
  };
  const ids = new Set([...document.querySelectorAll("[id]")].map((element) => element.id));
  return {
    horizontalOverflow: documentElement.scrollWidth > documentElement.clientWidth,
    scrollWidth: documentElement.scrollWidth,
    clientWidth: documentElement.clientWidth,
    pageHeight: documentElement.scrollHeight,
    h1Count: document.querySelectorAll("h1").length,
    mainCount: document.querySelectorAll("main").length,
    headings: [...document.querySelectorAll("h1, h2, h3")].map(
      (heading) => `${heading.tagName} ${heading.textContent.trim().replace(/\s+/g, " ").slice(0, 80)}`,
    ),
    sections: [...document.querySelectorAll("main section")].map(
      (section) => section.id || section.getAttribute("aria-labelledby") || "(unnamed)",
    ),
    brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
      .map((anchor) => anchor.getAttribute("href").slice(1))
      .filter((id) => id && !ids.has(id)),
    lazyImages: [...document.querySelectorAll("img[loading=lazy]")].map((image) => ({
      src: image.getAttribute("src"),
      complete: image.complete,
      naturalWidth: image.naturalWidth,
    })),
    unlabeledControls: [...document.querySelectorAll("input:not([type=hidden]):not([hidden]), select, textarea")]
      .filter((control) => !control.labels?.length)
      .map((control) => control.id),
    smallTargets: [...document.querySelectorAll("a, button, summary, select, input:not([type=hidden]), textarea")]
      .filter((element) => visible(element))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.height < 44 || rect.width < 44;
      })
      .map((element) => `${element.tagName} ${element.textContent.trim().slice(0, 40)}`),
    overflowingElements: [...document.querySelectorAll("body *")]
      .filter((element) => visible(element) && element.getBoundingClientRect().right > documentElement.clientWidth + 1)
      .slice(0, 5)
      .map((element) => `${element.tagName}.${element.className}`),
  };
};

const settleImages = async (page) => {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(250);
  await page.evaluate(async () => {
    const images = [...document.querySelectorAll("img")];
    await Promise.all(images.map((image) => (image.complete ? null : new Promise((resolve) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", resolve, { once: true });
    }))));
    await Promise.all(images.map((image) => (image.decode ? image.decode().catch(() => undefined) : undefined)));
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
};

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const report = {};
const findings = [];

try {
  for (const route of routes) {
    report[route.id] = {};
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on("console", (message) => {
        const url = message.location().url ?? "";
        if (message.type() === "error" && !ignoredConsoleUrls.some((ignored) => url.includes(ignored))) {
          consoleErrors.push(message.text());
        }
      });
      page.on("requestfailed", (request) => {
        if (!ignoredConsoleUrls.some((ignored) => request.url().includes(ignored))) {
          consoleErrors.push(`request failed: ${request.url()}`);
        }
      });
      page.on("pageerror", (error) => consoleErrors.push(String(error)));
      page.on("response", (response) => {
        if (response.status() >= 400 && !ignoredConsoleUrls.some((ignored) => response.url().includes(ignored))) {
          consoleErrors.push(`${response.status()} ${response.url()}`);
        }
      });

      const response = await page.goto(`${baseUrl}${route.path}`, { waitUntil: "networkidle" });
      await settleImages(page);
      const metrics = await page.evaluate(collectPageReport);
      await page.screenshot({ path: `${outputDir}/${route.id}-${width}.png`, fullPage: true });
      report[route.id][width] = {
        status: response?.status() ?? null,
        url: page.url(),
        ...metrics,
        consoleErrors,
      };
      if (metrics.horizontalOverflow || metrics.h1Count !== 1 || metrics.brokenAnchors.length || consoleErrors.length) {
        findings.push(`${route.id}@${width}: ${JSON.stringify({
          overflow: metrics.horizontalOverflow,
          h1: metrics.h1Count,
          anchors: metrics.brokenAnchors,
          errors: consoleErrors,
        })}`);
      }
      const undecoded = metrics.lazyImages.filter((image) => !image.complete || image.naturalWidth === 0);
      if (undecoded.length) findings.push(`${route.id}@${width}: lazy images not decoded ${JSON.stringify(undecoded)}`);
      await context.close();
    }
  }
} finally {
  await browser.close();
}

await writeFile(`${outputDir}/report.json`, `${JSON.stringify({ baseUrl, widths, report, findings }, null, 2)}\n`);
console.log(`captured ${routes.length * widths.length} screenshots into ${outputDir}`);
for (const route of routes) {
  const statuses = widths.map((width) => `${width}:${report[route.id][width].status}`);
  const heights = widths.map((width) => `${width}=${report[route.id][width].pageHeight}`);
  console.log(`${route.id} status ${statuses.join(" ")}`);
  console.log(`${route.id} heights ${heights.join(" ")}`);
}
console.log(`findings: ${findings.length}`);
for (const finding of findings) console.log(`- ${finding}`);
