import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(
  new URL("./verify-services-v1-seo-output.mjs", import.meta.url),
  "utf8",
);

test("checks the origin of every sitemap URL before using its pathname", () => {
  const loopStart = source.indexOf("for (const location of sitemapUrls)");
  assert.ok(loopStart >= 0, "the sitemap URL loop must exist");
  const loopEnd = source.indexOf("const robots", loopStart);
  const loop = source.slice(loopStart, loopEnd);
  const originCheck = loop.indexOf("url.origin === SITE_ORIGIN");
  const pathnameUse = loop.indexOf(".pathname");

  assert.ok(originCheck >= 0, "each sitemap URL must check its origin");
  assert.ok(pathnameUse >= 0, "the sitemap URL pathname must be read");
  assert.ok(
    originCheck < pathnameUse,
    "the origin must be checked before the pathname is considered",
  );
});

test("collects JSON-LD types declared as strings or string arrays", () => {
  const visitStart = source.indexOf("const visit =");
  const visitEnd = source.indexOf("visit(structuredData)", visitStart);
  const visit = source.slice(visitStart, visitEnd);

  assert.match(visit, /Array\.isArray\(value\["@type"\]\)/);
  assert.match(visit, /typeof type === "string"/);
});

const { socialImageFailures, socialMetadataFailures } = await import(
  "./verify-services-v1-seo-output.mjs"
);
const validImage = await readFile(new URL("../public/social/og-software-studio-v2.png", import.meta.url));
const validImageUrl = "https://mgalvan.dev/social/og-software-studio-v2.png";
const validPage = { ogImage: validImageUrl };
const validMetadata = `
  <meta property="og:image" content="${validImageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${validImageUrl}">
`;

test("accepts the published PNG and absolute social metadata", () => {
  assert.deepEqual(socialImageFailures(validImage, "fixture"), []);
  assert.deepEqual(socialMetadataFailures(validMetadata, "/", validPage), []);
});

test("rejects missing, truncated, or non-PNG image data without throwing", () => {
  for (const image of [Buffer.alloc(0), validImage.subarray(0, 20), Buffer.from("<svg></svg>")]) {
    assert.ok(socialImageFailures(image, "fixture").length > 0);
  }
});

for (const [offset, dimension, size] of [[16, "width", 1200], [20, "height", 630]]) {
  test(`rejects a PNG with the wrong ${dimension}`, () => {
    const image = Buffer.from(validImage);
    image.writeUInt32BE(size - 1, offset);
    assert.deepEqual(socialImageFailures(image, "fixture"), [
      `fixture: social image ${dimension} is not ${size}`,
    ]);
  });
}

for (const [name, value, replacement] of [
  ["og:image", validImageUrl, "/social/og-software-studio-v2.png"],
  ["og:image:width", "1200", "1199"],
  ["og:image:height", "630", "629"],
  ["twitter:card", "summary_large_image", "summary"],
  ["twitter:image", validImageUrl, "https://mgalvan.dev/social/og-software-studio-v3.png"],
]) {
  test(`rejects incorrect or missing ${name}`, () => {
    const tag = new RegExp(`<meta [^>]*["']${name}["'][^>]*>`);
    const invalidMetadata = validMetadata.replace(tag, (match) => match.replace(value, replacement));
    assert.equal(socialMetadataFailures(invalidMetadata, "/es/", validPage).length, 1);
    assert.equal(socialMetadataFailures(validMetadata.replace(tag, ""), "/es/", validPage).length, 1);
  });
}
