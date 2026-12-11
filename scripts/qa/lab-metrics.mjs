import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const [baseUrl = "http://127.0.0.1:4322", outputDir = ".qa/lab", runsArgument = "3"] = process.argv.slice(2);
const runs = Number(runsArgument);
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
const throttling = {
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
  cpuSlowdown: 4,
};

const observeMetrics = () => {
  window.__labMetrics = { lcp: 0, cls: 0, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) window.__labMetrics.lcp = entry.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.__labMetrics.cls += entry.value;
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      window.__labMetrics.longTasks.push({ start: entry.startTime, duration: entry.duration });
    }
  }).observe({ type: "longtask", buffered: true });
};

const readMetrics = () => {
  const paint = performance.getEntriesByName("first-contentful-paint")[0];
  const fcp = paint ? paint.startTime : 0;
  const navigation = performance.getEntriesByType("navigation")[0];
  const resources = performance.getEntriesByType("resource");
  const transferBytes =
    (navigation?.transferSize ?? 0) + resources.reduce((total, resource) => total + (resource.transferSize ?? 0), 0);
  const tbt = window.__labMetrics.longTasks
    .filter((task) => task.start >= fcp)
    .reduce((total, task) => total + Math.max(0, task.duration - 50), 0);
  return {
    fcp,
    lcp: window.__labMetrics.lcp,
    cls: window.__labMetrics.cls,
    tbt,
    load: navigation ? navigation.loadEventEnd : 0,
    transferBytes,
    requests: resources.length + 1,
  };
};

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
};

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch();
const results = {};

try {
  for (const route of routes) {
    const samples = [];
    for (let run = 0; run < runs; run += 1) {
      const context = await browser.newContext({
        viewport: { width: 412, height: 823 },
        deviceScaleFactor: 1.75,
        isMobile: true,
        hasTouch: true,
      });
      const page = await context.newPage();
      const session = await context.newCDPSession(page);
      await session.send("Network.enable");
      await session.send("Network.setCacheDisabled", { cacheDisabled: true });
      await session.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: throttling.latency,
        downloadThroughput: throttling.downloadThroughput,
        uploadThroughput: throttling.uploadThroughput,
      });
      await session.send("Emulation.setCPUThrottlingRate", { rate: throttling.cpuSlowdown });
      await page.addInitScript(observeMetrics);
      await page.route("**/_vercel/**", (request) => request.abort());
      await page.goto(baseUrl + route.path, { waitUntil: "load" });
      await page.waitForTimeout(1500);
      samples.push(await page.evaluate(readMetrics));
      await context.close();
    }
    const keys = Object.keys(samples[0]);
    results[route.id] = {
      samples,
      median: Object.fromEntries(keys.map((key) => [key, median(samples.map((sample) => sample[key]))])),
    };
  }
} finally {
  await browser.close();
}

await writeFile(`${outputDir}/lab-metrics.json`, `${JSON.stringify({ baseUrl, runs, throttling, results }, null, 2)}\n`);

for (const [id, { median: value }] of Object.entries(results)) {
  console.log(
    `${id}: FCP ${Math.round(value.fcp)} ms · LCP ${Math.round(value.lcp)} ms · CLS ${value.cls.toFixed(3)} · TBT ${Math.round(value.tbt)} ms · load ${Math.round(value.load)} ms · ${Math.round(value.transferBytes / 1024)} KB · ${value.requests} requests`,
  );
}
