import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [baseUrl = "http://127.0.0.1:4322", outputDir = ".qa/screens"] = process.argv.slice(2);
const widths = [320, 375, 768, 900, 1024, 1100, 1440];
const routes = [
  { id: "en", path: "/" },
  { id: "es", path: "/es/" },
  { id: "marfen-en", path: "/work/marfen/" },
  { id: "marfen-es", path: "/es/trabajos/marfen/" },
  { id: "software-en", path: "/services/custom-software-development/" },
  { id: "software-es", path: "/es/servicios/software-a-medida/" },
  { id: "automation-en", path: "/services/automation-and-integrations/" },
  { id: "automation-es", path: "/es/servicios/automatizacion-e-integraciones/" },
  { id: "ai-en", path: "/services/applied-ai/" },
  { id: "ai-es", path: "/es/servicios/inteligencia-artificial-aplicada/" },
  { id: "web-en", path: "/services/web-development/" },
  { id: "web-es", path: "/es/servicios/desarrollo-web/" },
  { id: "partnership-en", path: "/partnerships/" },
  { id: "partnership-es", path: "/es/colaboraciones/" },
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
    headings: [...document.querySelectorAll("h1, h2, h3")].map(
      (heading) => `${heading.tagName} ${heading.textContent.trim().replace(/\s+/g, " ").slice(0, 80)}`,
    ),
    sections: [...document.querySelectorAll("main section")].map(
      (section) => section.id || section.getAttribute("aria-labelledby") || "(unnamed)",
    ),
    brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
      .map((anchor) => anchor.getAttribute("href").slice(1))
      .filter((id) => id && !ids.has(id)),
    smallTargets: [...document.querySelectorAll("a, button, summary, select, input:not([type=hidden]), textarea")]
      .filter((element) => visible(element))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.height < 24 || rect.width < 24;
      })
      .map((element) => `${element.tagName} ${element.textContent.trim().slice(0, 40)}`),
    overflowingElements: [...document.querySelectorAll("body *")]
      .filter((element) => visible(element) && element.getBoundingClientRect().right > documentElement.clientWidth + 1)
      .slice(0, 5)
      .map((element) => `${element.tagName}.${element.className}`),
  };
};

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const report = {};
const findings = [];

try {
  for (const route of routes) {
    report[route.id] = {};
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
      });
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
      const responses404 = [];
      page.on("response", (response) => {
        if (response.status() >= 400 && !ignoredConsoleUrls.some((ignored) => response.url().includes(ignored))) {
          responses404.push(`${response.status()} ${response.url()}`);
        }
      });

      await page.goto(baseUrl + route.path, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        for (let offset = 0; offset < document.documentElement.scrollHeight; offset += window.innerHeight) {
          window.scrollTo(0, offset);
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      await page.screenshot({ path: `${outputDir}/${route.id}-${width}.png`, fullPage: true });
      const pageReport = await page.evaluate(collectPageReport);
      const entry = { ...pageReport, consoleErrors, failedResponses: responses404 };
      report[route.id][width] = entry;

      const label = `${route.id}@${width}`;
      if (entry.horizontalOverflow) findings.push(`${label}: horizontal overflow ${entry.scrollWidth}/${entry.clientWidth}`);
      if (entry.h1Count !== 1) findings.push(`${label}: ${entry.h1Count} h1 elements`);
      if (entry.brokenAnchors.length) findings.push(`${label}: broken anchors ${entry.brokenAnchors.join(", ")}`);
      if (entry.smallTargets.length) findings.push(`${label}: small targets ${entry.smallTargets.join(" | ")}`);
      if (entry.failedResponses.length) findings.push(`${label}: failed responses ${entry.failedResponses.join(" | ")}`);
      await context.close();
    }
  }
} finally {
  await browser.close();
}

await writeFile(`${outputDir}/report.json`, `${JSON.stringify({ baseUrl, widths, report, findings }, null, 2)}\n`);

for (const route of routes) {
  const widest = report[route.id][widths.at(-1)];
  console.log(`${route.id}: ${widest.sections.join(" > ")}`);
  console.log(`${route.id} heights: ${widths.map((width) => `${width}=${report[route.id][width].pageHeight}`).join(" ")}`);
}
console.log(findings.length ? `Findings:\n- ${findings.join("\n- ")}` : "No automated findings.");
process.exitCode = findings.length ? 1 : 0;
