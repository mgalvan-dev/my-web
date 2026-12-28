import { chromium, firefox, webkit } from "playwright";

const base = process.argv[2] ?? "http://127.0.0.1:4330";
const engines = { chromium, firefox, webkit };
const widths = [320, 390, 768, 1024, 1440];
const report = {};

const textSpacing =
  "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}";

for (const [name, engine] of Object.entries(engines)) {
  const result = { launched: false, checks: {} };
  report[name] = result;
  let browser;
  try {
    browser = await engine.launch();
    result.launched = true;
  } catch (error) {
    result.error = String(error.message).split("\n")[0];
    continue;
  }
  result.version = browser.version();
  const checks = result.checks;

  for (const path of ["/es/", "/", "/es/trabajos/marfen/", "/work/marfen/"]) {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: width < 700 ? 800 : 900 }, isMobile: false });
      await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(String(error)));
      page.on("console", (message) => {
        if (message.type() === "error" && !/404|Failed to load resource/.test(message.text())) errors.push(message.text());
      });
      await page.goto(base + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      for (let y = 0; y <= max; y += 500) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(800);
      const base1 = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        broken: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
        h1: document.querySelectorAll("h1").length,
      }));
      await page.addStyleTag({ content: textSpacing });
      await page.waitForTimeout(400);
      const spaced = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        clipped: [...document.querySelectorAll("body *")]
          .filter((element) => {
            const style = getComputedStyle(element);
            if (!element.textContent?.trim() || element.closest("[aria-hidden='true']")) return false;
            if (!["hidden", "clip"].includes(style.overflowY) || style.display === "inline") return false;
            return element.scrollHeight > element.clientHeight + 2 && element.clientHeight > 0 && !element.matches(".w, .step__c, .svc__d, .lens__i");
          })
          .map((element) => element.className || element.tagName)
          .slice(0, 5),
      }));
      const key = `${path}@${width}`;
      checks[key] = {
        overflow: base1.overflow,
        broken: base1.broken,
        h1: base1.h1,
        errors: errors.length,
        spacingOverflow: spaced.overflow,
        spacingClipped: spaced.clipped,
      };
      await context.close();
    }
  }

  for (const [label, options] of [
    ["reduced", { reducedMotion: "reduce", javaScriptEnabled: true }],
    ["nojs", { javaScriptEnabled: false }],
  ]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
    const page = await context.newPage();
    await page.goto(base + "/es/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    checks[label] = await page.evaluate(() => {
      const hidden = [...document.querySelectorAll("[data-reveal], .w > span, [data-io] *")].filter((element) => {
        const style = getComputedStyle(element);
        return Number(style.opacity) === 0;
      }).length;
      const words = [...document.querySelectorAll(".w > span")].filter((element) => getComputedStyle(element).transform !== "none").length;
      return {
        hiddenReveals: hidden,
        transformedWords: words,
        stageOn: document.querySelector("[data-work]").classList.contains("stage-on"),
        servicePanelsVisible: [...document.querySelectorAll(".svc__d")].filter((element) => element.getBoundingClientRect().height > 0).length,
        h1Text: document.querySelector("h1").textContent.trim(),
        formHidden: getComputedStyle(document.querySelector("#contact-form")).display === "none",
        formMethod: document.querySelector("#contact-form").getAttribute("method"),
      };
    });
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
    const page = await context.newPage();
    await page.goto(base + "/es/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    const track = await page.evaluate(() => scrollY + document.querySelector("[data-track]").getBoundingClientRect().top);
    const total = await page.evaluate(() => document.querySelector("[data-track]").offsetHeight - innerHeight);
    const steps = [];
    for (const fraction of [0.17, 0.5, 0.83]) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), track + total * fraction);
      await page.waitForTimeout(1300);
      steps.push(await page.evaluate(() => document.querySelector("[data-shots]").dataset.step + "/" + document.querySelector(".step[aria-current]")?.dataset.step));
    }
    await page.locator('.svc__btn[aria-controls="svc-panel-ai"]').focus();
    const focusActivates = await page.locator('.svc__btn[aria-controls="svc-panel-ai"]').getAttribute("aria-expanded");
    await page.goto(base + "/es/?service=ai#contact", { waitUntil: "networkidle" });
    const preselected = await page.locator("#service").inputValue();
    checks.interaction = {
      stageOn: await page.evaluate(() => document.querySelector("[data-work]").classList.contains("stage-on")),
      steps,
      focusActivates,
      preselected,
      viewTransitions: await page.evaluate(() => typeof CSS !== "undefined" && CSS.supports("view-transition-name: x")),
      offsetPath: await page.evaluate(() => CSS.supports("offset-path", 'path("M0 0")')),
    };
    await context.close();
  }

  await browser.close();
}

const summary = {};
for (const [name, result] of Object.entries(report)) {
  if (!result.launched) {
    summary[name] = { launched: false, error: result.error };
    continue;
  }
  const entries = Object.entries(result.checks).filter(([key]) => key.includes("@"));
  summary[name] = {
    launched: true,
    version: result.version,
    pages: entries.length,
    overflow: entries.filter(([, v]) => v.overflow > 0).map(([k, v]) => `${k}:+${v.overflow}`),
    broken: entries.filter(([, v]) => v.broken).map(([k]) => k),
    h1NotOne: entries.filter(([, v]) => v.h1 !== 1).map(([k]) => k),
    consoleErrors: entries.filter(([, v]) => v.errors).map(([k, v]) => `${k}:${v.errors}`),
    spacingOverflow: entries.filter(([, v]) => v.spacingOverflow > 0).map(([k, v]) => `${k}:+${v.spacingOverflow}`),
    spacingClipped: entries.filter(([, v]) => v.spacingClipped.length).map(([k, v]) => `${k}:${v.spacingClipped.join("|")}`),
    reduced: result.checks.reduced,
    nojs: result.checks.nojs,
    interaction: result.checks.interaction,
  };
}
console.log(JSON.stringify(summary, null, 1));
