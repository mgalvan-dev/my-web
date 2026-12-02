import { copyFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

const [
  baseUrl = "http://127.0.0.1:4330",
  outputDirectory = "docs/reports/creative-polish-captures",
  videoDirectory = "docs/reports/creative-polish-videos",
] = process.argv.slice(2);

mkdirSync(outputDirectory, { recursive: true });
mkdirSync(videoDirectory, { recursive: true });

const browser = await chromium.launch();

const open = async (path, { width, height, reduced = false, record = false }) => {
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < 700,
    hasTouch: width < 700,
    reducedMotion: reduced ? "reduce" : "no-preference",
    ...(record ? { recordVideo: { dir: outputDirectory + "/.video", size: { width, height } } } : {}),
  });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(baseUrl + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2400);
  return { context, page };
};

const scrollTo = async (page, y, wait = 1800) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(wait);
};

const top = (page, selector) =>
  page.evaluate((query) => scrollY + document.querySelector(query).getBoundingClientRect().top, selector);

{
  const { context, page } = await open("/es/", { width: 1440, height: 900 });
  await page.screenshot({ path: `${outputDirectory}/hero-es-desktop.png` });
  const track = await top(page, "[data-track]");
  const total = await page.evaluate(() => document.querySelector("[data-track]").offsetHeight - innerHeight);
  const names = ["marfen-1-venta", "marfen-2-inventario", "marfen-3-reportes"];
  for (let step = 0; step < 3; step += 1) {
    await scrollTo(page, track + total * ((step + 0.5) / 3), 2200);
    await page.screenshot({ path: `${outputDirectory}/${names[step]}-es-desktop.png` });
  }
  await scrollTo(page, (await top(page, "#services")) + 120, 1600);
  const buttons = ["web", "software", "automation", "ai"];
  for (let index = 0; index < buttons.length; index += 1) {
    await page.locator(`.svc__btn[aria-controls="svc-panel-${buttons[index]}"]`).hover();
    await page.waitForTimeout(1900);
    await page.screenshot({ path: `${outputDirectory}/servicios-${index + 1}-${buttons[index]}-es-desktop.png` });
  }
  await scrollTo(page, (await top(page, "#process")) - 40, 2400);
  await page.screenshot({ path: `${outputDirectory}/enfoque-es-desktop.png` });
  await scrollTo(page, (await top(page, "#about")) - 40, 2200);
  await page.screenshot({ path: `${outputDirectory}/fundador-es-desktop.png` });
  await scrollTo(page, (await top(page, "#contact")) + 60, 2000);
  await page.screenshot({ path: `${outputDirectory}/contacto-es-desktop.png` });
  await scrollTo(page, 999999, 2400);
  await page.screenshot({ path: `${outputDirectory}/footer-es-desktop.png` });
  await context.close();
}

for (const [lang, path] of [["es", "/es/"], ["en", "/"]]) {
  const { context, page } = await open(path, { width: 1440, height: 900, reduced: true });
  await page.screenshot({ path: `${outputDirectory}/home-${lang}-desktop-completa.png`, fullPage: true });
  await context.close();
}

{
  const { context, page } = await open("/", { width: 1440, height: 900 });
  await page.screenshot({ path: `${outputDirectory}/hero-en-desktop.png` });
  await context.close();
}

{
  const { context, page } = await open("/es/", { width: 390, height: 844 });
  await page.screenshot({ path: `${outputDirectory}/hero-es-movil.png` });
  await context.close();
}

{
  const { context, page } = await open("/es/", { width: 390, height: 844, reduced: true });
  await page.screenshot({ path: `${outputDirectory}/home-es-movil-completa.png`, fullPage: true });
  await context.close();
}

for (const [width, height, label] of [[1440, 900, "desktop"], [390, 844, "movil"]]) {
  const { context, page } = await open("/es/trabajos/marfen/", { width, height, reduced: true });
  await page.screenshot({ path: `${outputDirectory}/caso-es-${label}-completo.png`, fullPage: true });
  await context.close();
  const motion = await open("/es/trabajos/marfen/", { width, height });
  await motion.page.screenshot({ path: `${outputDirectory}/caso-es-${label}-hero.png` });
  await motion.context.close();
}

{
  const { context, page } = await open("/work/marfen/", { width: 1440, height: 900, reduced: true });
  await page.screenshot({ path: `${outputDirectory}/caso-en-desktop-completo.png`, fullPage: true });
  await context.close();
}

{
  const { context, page } = await open("/es/", { width: 1440, height: 900, record: true });
  const sleep = (ms) => page.waitForTimeout(ms);
  const wheel = async (distance, duration) => {
    const steps = Math.max(1, Math.round(duration / 16));
    await page.mouse.move(720, 450);
    for (let index = 0; index < steps; index += 1) {
      await page.mouse.wheel(0, distance / steps);
      await sleep(16);
    }
  };
  await page.mouse.move(300, 300);
  await sleep(1200);
  await page.mouse.move(1100, 500, { steps: 40 });
  await sleep(1200);
  await wheel(900, 1800);
  await sleep(700);
  await wheel(2400, 9000);
  await sleep(800);
  await wheel(900, 1600);
  for (const id of ["software", "automation", "ai", "web"]) {
    await page.locator(`.svc__btn[aria-controls="svc-panel-${id}"]`).hover();
    await sleep(1500);
  }
  await wheel(1100, 2000);
  await sleep(1500);
  await wheel(900, 1700);
  await sleep(1600);
  await wheel(1000, 1800);
  await sleep(1200);
  await wheel(3000, 2400);
  await sleep(2000);
  const video = await page.video().path();
  await context.close();
  copyFileSync(video, `${videoDirectory}/home-implementada-es.webm`);
}

await browser.close();
console.log("capturas y grabación generadas");
