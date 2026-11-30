import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

import { startDevServer } from "./server.mjs";

let server;
let browser;

before(async () => {
  server = await startDevServer();
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.stop();
});

const openPage = async (path, width = 1280) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(server.baseUrl + path, { waitUntil: "networkidle" });
  return { page, context };
};

const measureContrast = () => {
  const parse = (value) => {
    const srgb = value.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
    if (srgb) return [Number(srgb[1]) * 255, Number(srgb[2]) * 255, Number(srgb[3]) * 255, Number(srgb[4] ?? 1)];
    const rgb = value.match(/rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:,? \/? ?([\d.]+))?\)/);
    if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), Number(rgb[4] ?? 1)];
    return null;
  };
  const blend = (top, bottom) => {
    const alpha = top[3];
    return [0, 1, 2].map((index) => top[index] * alpha + bottom[index] * (1 - alpha)).concat(1);
  };
  const luminance = ([red, green, blue]) => {
    const channel = (value) => {
      const scaled = value / 255;
      return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue);
  };
  const ratio = (first, second) => {
    const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
    return (lighter + 0.05) / (darker + 0.05);
  };
  const backgroundsBehind = (element) => {
    const layers = [];
    for (let node = element; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      const gradientColors = [...style.backgroundImage.matchAll(/rgba?\([^)]+\)|color\(srgb[^)]+\)/g)]
        .map(([color]) => parse(color))
        .filter(Boolean);
      const color = parse(style.backgroundColor);
      layers.push({ color: color && color[3] > 0 ? color : null, gradientColors });
      if (color && color[3] === 1) break;
    }
    const base = [10, 10, 10, 1];
    const candidates = [[]];
    for (const layer of layers) {
      if (layer.gradientColors.length) {
        const expanded = [];
        for (const candidate of candidates) {
          for (const gradientColor of layer.gradientColors) expanded.push([...candidate, gradientColor]);
        }
        candidates.splice(0, candidates.length, ...expanded);
      }
      if (layer.color) for (const candidate of candidates) candidate.push(layer.color);
    }
    return candidates.map((stack) => stack.reduceRight((below, above) => blend(above, below), base));
  };
  const visible = (element) => {
    if (element.closest("[hidden], [aria-hidden='true']")) return false;
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.visibility !== "hidden" && style.display !== "none" && Number(style.opacity) > 0 && rect.width > 1 && rect.height > 1;
  };

  const failures = [];
  let checked = 0;
  for (const element of document.querySelectorAll("body *")) {
    const ownText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    if (!ownText || !visible(element)) continue;
    const style = getComputedStyle(element);
    const foreground = parse(style.color);
    if (!foreground) continue;
    const size = Number.parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    const required = large ? 3 : 4.5;
    checked += 1;
    for (const background of backgroundsBehind(element)) {
      const value = ratio(blend(foreground, background), background);
      if (value < required) {
        failures.push(`${element.tagName} "${element.textContent.trim().slice(0, 40)}" ${value.toFixed(2)} < ${required}`);
        break;
      }
    }
  }

  const controlFailures = [];
  for (const control of document.querySelectorAll("input:not([type=hidden]):not([hidden]), select, textarea")) {
    const border = parse(getComputedStyle(control).borderTopColor);
    for (const background of backgroundsBehind(control.parentElement)) {
      const value = ratio(blend(border, background), background);
      if (value < 3) controlFailures.push(`${control.id} border ${value.toFixed(2)} < 3`);
    }
  }

  return { checked, failures, controlFailures };
};

for (const path of ["/", "/es/"]) {
  for (const width of [375, 1280]) {
    test(`text and form control contrast meet WCAG AA on ${path} at ${width}px`, async () => {
      const { page, context } = await openPage(path, width);
      const result = await page.evaluate(measureContrast);
      assert.ok(result.checked > 50, `only ${result.checked} text elements were checked`);
      assert.deepEqual(result.failures, []);
      assert.deepEqual(result.controlFailures, []);
      await context.close();
    });
  }
}

test("keyboard users reach the skip link first and always see the focus", async () => {
  const { page, context } = await openPage("/es/");
  const stops = [];
  for (let index = 0; index < 80; index += 1) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate(() => {
      const element = document.activeElement;
      if (!element || element === document.body) return null;
      const style = getComputedStyle(element);
      return {
        label: `${element.tagName} ${(element.getAttribute("aria-label") ?? element.textContent).trim().slice(0, 40)}`,
        href: element.getAttribute("href"),
        outlined: style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0,
      };
    });
    if (!stop) break;
    stops.push(stop);
  }
  assert.ok(stops.length > 30, `only ${stops.length} focus stops`);
  assert.ok(stops.some(({ label }) => label.startsWith("BUTTON")), "the submit button must be reachable");
  assert.equal(stops[0].href, "#main");
  assert.ok(stops.slice(0, 12).some(({ href }) => href === "#services"));
  assert.ok(stops.slice(0, 15).some(({ href }) => href === "#contact"));
  for (const stop of stops) assert.ok(stop.outlined, `${stop.label} has no visible focus`);
  await context.close();
});

test("at 200% zoom the keyboard reaches every menu item and Escape closes the menu", async () => {
  for (const [width, height] of [[640, 330], [683, 384]]) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: "reduce" });
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
    const page = await context.newPage();
    await page.goto(`${server.baseUrl}/es/`, { waitUntil: "networkidle" });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);

    await page.focus("[data-navigation-menu] summary");
    await page.keyboard.press("Enter");
    const items = await page.locator("[data-navigation-links] a").count();
    for (let index = 0; index < items; index += 1) {
      await page.keyboard.press("Tab");
      const visible = await page.evaluate(() => {
        const rect = document.activeElement.getBoundingClientRect();
        return document.activeElement.closest("[data-navigation-links]") !== null && rect.top >= 0 && rect.bottom <= window.innerHeight;
      });
      assert.ok(visible, `menu item ${index + 1} is hidden at ${width}x${height}`);
    }

    await page.keyboard.press("Escape");
    assert.equal(await page.locator("[data-navigation-menu]").evaluate((menu) => menu.open), false);
    assert.equal(await page.evaluate(() => document.activeElement?.tagName), "SUMMARY");

    await page.keyboard.press("Enter");
    await page.keyboard.press("Shift+Tab");
    assert.equal(await page.locator("[data-navigation-menu]").evaluate((menu) => menu.open), false);
    await context.close();
  }
});

test("landmarks and headings form a single, ordered outline", async () => {
  for (const path of ["/", "/es/"]) {
    const { page, context } = await openPage(path);
    const outline = await page.evaluate(() => ({
      landmarks: ["header", "nav", "main", "footer"].map((selector) => document.querySelectorAll(selector).length),
      levels: [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((heading) => Number(heading.tagName[1])),
      unlabeledControls: [...document.querySelectorAll("input:not([type=hidden]):not([hidden]), select, textarea")]
        .filter((control) => !control.labels?.length)
        .map((control) => control.id),
      imagesWithoutAlt: [...document.querySelectorAll("img:not([alt])")].length,
      lang: document.documentElement.lang,
    }));
    assert.deepEqual(outline.landmarks.map((count) => count > 0), [true, true, true, true], path);
    assert.equal(outline.levels.filter((level) => level === 1).length, 1, path);
    assert.equal(outline.levels[0], 1, path);
    outline.levels.forEach((level, index) => {
      if (index > 0) assert.ok(level <= outline.levels[index - 1] + 1, `${path}: heading jumps to h${level}`);
    });
    assert.deepEqual(outline.unlabeledControls, [], path);
    assert.equal(outline.imagesWithoutAlt, 0, path);
    assert.equal(outline.lang, path === "/" ? "en" : "es");
    await context.close();
  }
});

test("reduced motion disables the hero entrance and hover lifts", async () => {
  const { page, context } = await openPage("/es/");
  const motion = await page.evaluate(() => {
    const hero = document.querySelector("#hero-title").parentElement;
    const button = document.querySelector("#main section a[href='#contact']");
    return {
      heroAnimation: getComputedStyle(hero).animationName,
      buttonTransition: getComputedStyle(button).transitionDuration,
    };
  });
  assert.equal(motion.heroAnimation, "none");
  assert.ok(motion.buttonTransition.split(",").every((duration) => Number.parseFloat(duration) <= 0.01));
  await context.close();
});
