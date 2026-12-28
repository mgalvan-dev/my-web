import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";

import { PUBLIC_ROUTES, HOME_ROUTES } from "../fixtures/studio-contract.mjs";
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

const openPage = async (path, width = 1280, height = 900, theme = "dark") => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  if (theme === "light") {
    await context.addInitScript(() => localStorage.setItem("mgalvan-theme", "light"));
  }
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

const widths = [320, 390, 768, 1024, 1440];

test("footer language and X links have non-overlapping targets and visible keyboard focus", async () => {
  for (const route of HOME_ROUTES) {
    for (const width of widths) {
      const { page, context } = await openPage(route.path, width);
      const targets = page.locator(".foot [data-language-switch], .foot a[href='https://x.com/mgalvan_dev']");
      assert.equal(await targets.count(), 2);
      for (const target of await targets.all()) {
        const box = await target.boundingBox();
        assert.ok(box && box.width >= 24 && box.height >= 24, `${route.path}@${width}: ${await target.textContent()} ${JSON.stringify(box)}`);
        await target.scrollIntoViewIfNeeded();
        await page.evaluate(() => document.body.focus());
        let reached = false;
        for (let index = 0; index < 90; index += 1) {
          await page.keyboard.press("Tab");
          if (await target.evaluate((element) => element === document.activeElement)) {
            reached = true;
            break;
          }
        }
        assert.ok(reached, `${route.path}@${width}: target is reachable by keyboard`);
        assert.ok(await target.evaluate((element) => {
          const style = getComputedStyle(element);
          return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
        }));
        const overlap = await target.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return [...document.querySelectorAll("a, button, summary, input:not([type=hidden]), select, textarea")]
            .filter((other) => other !== element && other.getClientRects().length && getComputedStyle(other).visibility !== "hidden")
            .some((other) => {
              const box = other.getBoundingClientRect();
              return rect.left < box.right && rect.right > box.left && rect.top < box.bottom && rect.bottom > box.top;
            });
        });
        assert.equal(overlap, false, `${route.path}@${width}: overlapping target`);
      }
      await context.close();
    }
  }
});

for (const route of PUBLIC_ROUTES) {
  for (const width of widths) {
    test(`text and control contrast meet WCAG AA on ${route.path} at ${width}px`, async () => {
      await Promise.all(["dark", "light"].map(async (theme) => {
        const { page, context } = await openPage(route.path, width, 900, theme);
        try {
          const result = await page.evaluate(measureContrast);
          assert.ok(result.checked > 25, `only ${result.checked} text elements were checked`);
          assert.deepEqual(result.failures, [], theme + ": " + result.failures.join(", "));
          assert.deepEqual(result.controlFailures, [], theme + ": " + result.controlFailures.join(", "));
        } finally {
          await context.close();
        }
      }));
    });
  }
}

test("keyboard users reach the skip link first and always see the focus", async () => {
  for (const route of PUBLIC_ROUTES) {
    const { page, context } = await openPage(route.path);
    const stops = [];
    const visited = new Set();
    for (let index = 0; index < 90; index += 1) {
      await page.keyboard.press("Tab");
      const stop = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        if (!element.hasAttribute("data-e2e-focus-check")) {
          element.setAttribute("data-e2e-focus-check", String(document.querySelectorAll("[data-e2e-focus-check]").length + 1));
        }
        const style = getComputedStyle(element);
        return {
          key: element.getAttribute("data-e2e-focus-check"),
          label: `${element.tagName} ${(element.getAttribute("aria-label") ?? element.textContent).trim().slice(0, 40)}`,
          href: element.getAttribute("href"),
          outlined: style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) > 0,
        };
      });
      if (!stop) break;
      if (visited.has(stop.key)) break;
      visited.add(stop.key);
      stops.push(stop);
    }
    assert.ok(stops.length >= (HOME_ROUTES.some((home) => home.path === route.path) ? 25 : 8), `${route.path}: ${stops.length} focus stops`);
    assert.equal(stops[0].href, "#main", route.path);
    for (const stop of stops) assert.ok(stop.outlined, `${route.path}: ${stop.label} has no visible focus`);
    if (route.path === "/" || route.path === "/es/") {
      assert.ok(stops.some(({ label }) => label.startsWith("BUTTON")), `${route.path}: submit must be reachable`);
    }
    await context.close();
  }
});

test("at 200% zoom the navigation stays reachable without horizontal overflow", async () => {
  for (const [width, height] of [[640, 330], [683, 384], [320, 480]]) {
    for (const route of HOME_ROUTES) {
      const { page, context } = await openPage(route.path, width, height);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);

      await page.evaluate(() => {
        const menu = document.querySelector("header details.menu");
        if (menu) menu.open = true;
      });
      const links = await page.locator("header nav a").count();
      assert.ok(links >= 4, route.path);
      for (let index = 0; index < links; index += 1) {
        const link = page.locator("header nav a").nth(index);
        await link.focus();
        const visible = await link.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return rect.top >= 0 && rect.bottom <= window.innerHeight && rect.left >= 0 && rect.right <= window.innerWidth;
        });
        assert.ok(visible, `${route.path}@${width}: header link ${index + 1} is hidden`);
      }
      await context.close();
    }
  }
});

test("landmarks and headings form a single, ordered outline", async () => {
  for (const route of PUBLIC_ROUTES) {
    const { page, context } = await openPage(route.path);
    const outline = await page.evaluate(() => ({
      landmarks: ["header", "nav", "main", "footer"].map((selector) => document.querySelectorAll(selector).length),
      levels: [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((heading) => Number(heading.tagName[1])),
      unlabeledControls: [...document.querySelectorAll("input:not([type=hidden]):not([hidden]), select, textarea")]
        .filter((control) => !control.labels?.length)
        .map((control) => control.id),
      imagesWithoutAlt: [...document.querySelectorAll("img:not([alt])")].length,
      lang: document.documentElement.lang,
    }));
    assert.deepEqual(outline.landmarks.map((count) => count > 0), [true, true, true, true], route.path);
    assert.equal(outline.levels.filter((level) => level === 1).length, 1, route.path);
    assert.equal(outline.levels[0], 1, route.path);
    outline.levels.forEach((level, index) => {
      if (index > 0) assert.ok(level <= outline.levels[index - 1] + 1, `${route.path}: heading jumps to h${level}`);
    });
    assert.deepEqual(outline.unlabeledControls, [], route.path);
    assert.equal(outline.imagesWithoutAlt, 0, route.path);
    assert.equal(outline.lang, route.lang);
    await context.close();
  }
});

test("reduced motion disables entrance animations, lifts and smooth scrolling", async () => {
  for (const route of PUBLIC_ROUTES) {
    const { page, context } = await openPage(route.path);
    const motion = await page.evaluate(() => {
      const animations = [...document.querySelectorAll("body *")]
        .map((element) => getComputedStyle(element))
        .filter((style) => style.animationName !== "none" && Number.parseFloat(style.animationDuration) > 0.011)
        .length;
      const transitions = [...document.querySelectorAll("body *")]
        .map((element) => getComputedStyle(element))
        .filter((style) => style.transitionDuration.split(",").some((duration) => Number.parseFloat(duration) > 0.011))
        .length;
      return {
        animations,
        transitions,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      };
    });
    assert.equal(motion.animations, 0, `${route.path}: animations still run`);
    assert.equal(motion.transitions, 0, `${route.path}: transitions still run`);
    assert.equal(motion.scrollBehavior, "auto", route.path);
    await context.close();
  }
});
