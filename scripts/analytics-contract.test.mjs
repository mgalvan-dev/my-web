import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

import {
  ANALYTICS_EVENTS,
  buildClickEvent,
  createContactResultReporter,
} from "../src/components/analytics/analytics-payload.mjs";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const listFiles = async (directory) => {
  const entries = await readdir(new URL(directory, root), {
    withFileTypes: true,
  });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = `${directory}/${entry.name}`;
      return entry.isDirectory() ? listFiles(path) : [path];
    }),
  );
  return nested.flat();
};

const ID = "3f1c2a7e-8b4d-4c1a-9e2f-6d5b4a3c2b1a";

test("the taxonomy contains exactly the approved logical events", () => {
  assert.deepEqual(ANALYTICS_EVENTS, [
    "contact_cta_click",
    "product_click",
    "external_contact_click",
    "contact_submit_success",
    "contact_submit_error",
  ]);
});

test("click events only carry locale, placement, topic and channel", () => {
  assert.deepEqual(
    buildClickEvent(
      {
        analyticsEvent: "contact_cta_click",
        analyticsPlacement: "nav",
        analyticsServiceId: "networking",
        analyticsChannel: "email",
        analyticsEmail: "ada@example.com",
        service: "networking",
      },
      "es",
    ),
    {
      name: "contact_cta_click",
      properties: {
        locale: "es",
        placement: "nav",
        service_id: "networking",
        channel: "email",
      },
    },
  );
});

test("click events drop unsafe values and unknown service ids", () => {
  assert.deepEqual(
    buildClickEvent(
      {
        analyticsEvent: "external_contact_click",
        analyticsChannel: "ada@example.com",
        analyticsPlacement: "Hero CTA",
        analyticsServiceId: "pricing",
      },
      "xx",
    ),
    { name: "external_contact_click", properties: {} },
  );
});

test("unknown or submission events cannot be triggered by clicks", () => {
  for (const analyticsEvent of [
    "form_submitted",
    "contact_submit_success",
    "contact_submit_error",
    undefined,
  ]) {
    assert.equal(
      buildClickEvent({ analyticsEvent }, "en"),
      null,
      String(analyticsEvent),
    );
  }
});

test("a confirmed submission is reported once, with its service when chosen", () => {
  const report = createContactResultReporter("en");
  assert.deepEqual(
    report({ status: "success", submissionId: ID, serviceId: "opportunity" }),
    {
      name: "contact_submit_success",
      properties: { locale: "en", service_id: "opportunity" },
    },
  );
  assert.equal(
    report({ status: "success", submissionId: ID, serviceId: "opportunity" }),
    null,
  );
  assert.deepEqual(
    report({
      status: "success",
      submissionId: `${ID.slice(0, -1)}c`,
      serviceId: "",
    }),
    {
      name: "contact_submit_success",
      properties: { locale: "en" },
    },
  );
  assert.equal(report({ status: "success", submissionId: "" }), null);
});

test("failed submissions are reported without form content", () => {
  const report = createContactResultReporter("es");
  const failure = {
    status: "error",
    submissionId: ID,
    serviceId: "opportunity",
    message: "Hola",
  };
  assert.deepEqual(report(failure), {
    name: "contact_submit_error",
    properties: { locale: "es" },
  });
  assert.deepEqual(report(failure), {
    name: "contact_submit_error",
    properties: { locale: "es" },
  });
  assert.equal(report({ status: "pending" }), null);
});

test("every instrumented element uses an approved click event", async () => {
  const sources = await Promise.all(
    (await listFiles("src"))
      .filter((path) => path.endsWith(".astro"))
      .map(async (path) => [path, await read(path)]),
  );
  const instrumented = sources.flatMap(([path, source]) =>
    [...source.matchAll(/data-analytics-event="([^"]+)"/g)].map(([, name]) => [
      path,
      name,
    ]),
  );
  assert.ok(instrumented.length > 0);
  for (const [path, name] of instrumented) {
    assert.ok(
      ANALYTICS_EVENTS.includes(name) && !name.startsWith("contact_submit_") && name !== "service_cta_click",
      `${path}: ${name}`,
    );
  }
  for (const [path, source] of sources) {
    assert.doesNotMatch(
      source,
      /data-analytics-form|form_started|form_submitted|_clicked"/,
      path,
    );
  }
});

test("the rendered home calls to action declare their placement", async () => {
  const expectations = [
    [
      "src/components/studio/studio.astro",
      ["product_click", "hero"],
    ],
    [
      "src/components/site-chrome/SiteHeader.astro",
      ["contact_cta_click", "nav"],
    ],
    [
      "src/components/site-chrome/SiteFooter.astro",
      ["external_contact_click", "footer"],
    ],
    [
      "src/components/contact-cta/contact-cta.astro",
      ["external_contact_click", "contact"],
      ["external_contact_click", "contact_error"],
    ],
  ];
  for (const [path, ...pairs] of expectations) {
    const source = await read(path);
    for (const [name, placement] of pairs) {
      assert.match(
        source,
        new RegExp(
          `data-analytics-event="${name}"[\\s\\S]{0,120}data-analytics-placement="${placement}"`,
        ),
        `${path}: ${name}@${placement}`,
      );
    }
  }
  const home = await read("src/components/studio/studio.astro");
  assert.doesNotMatch(home, /data-analytics-event="service_cta_click"/);
});

test("one shared listener tracks clicks and confirmed contact results", async () => {
  const [listener, layout, contact] = await Promise.all([
    read("src/components/analytics/analytics-events.astro"),
    read("src/layouts/Layout.astro"),
    read("src/components/contact-cta/contact-cta.astro"),
  ]);
  assert.match(layout, /<AnalyticsEvents \/>/);
  assert.equal(
    (listener.match(/document\.addEventListener\("click"/g) ?? []).length,
    1,
  );
  assert.match(listener, /document\.addEventListener\("contact:result"/);
  assert.match(
    listener,
    /track\(analyticsEvent\.name, analyticsEvent\.properties\)/,
  );
  assert.match(listener, /\.catch\(/);
  assert.doesNotMatch(
    listener,
    /preventDefault|stopPropagation|FormData|\.value\b/,
  );
  assert.doesNotMatch(contact, /\btrack\s*\(|@vercel\/analytics/);
});
