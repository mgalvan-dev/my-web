import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readSource = (path) =>
  readFile(new URL(`../${path}`, import.meta.url), "utf8");
const readAsset = (path) =>
  readFile(new URL(`../public/${path}`, import.meta.url));

test("the four versioned social images are optimized 1200 by 630 PNGs", async () => {
  const assets = [
    "social/og-software-studio-v2.png",
    "social/og-marco-galvan-v1.png",
    "social/og-marfen-es-v1.png",
    "social/og-marfen-en-v1.png",
  ];
  for (const asset of assets) {
    const png = await readAsset(asset);
    assert.deepEqual(
      png.subarray(0, 8),
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    );
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.ok(png.length <= 250 * 1024, `${asset} stays under 250 KB`);
  }
});

test("the home switches to the personal PNG while both layouts declare dimensions", async () => {
  const [homeLayout, cvLayout] = await Promise.all([
    readSource("src/layouts/Layout.astro"),
    readSource("src/layouts/CVLayout.astro"),
  ]);

  assert.match(homeLayout, /page === "home" \? "\/social\/og-marco-galvan-v1\.png"/);
  assert.match(cvLayout, /social\/og-software-studio-v2\.png/);
  for (const source of [homeLayout, cvLayout]) {
    assert.match(source, /property="og:image:width"\s+content="1200"/);
    assert.match(source, /property="og:image:height"\s+content="630"/);
  }
});

test("the approved Marfen images are localized and remain route-specific", async () => {
  const [english, spanish] = await Promise.all([
    readSource("src/pages/work/marfen/index.astro"),
    readSource("src/pages/es/trabajos/marfen/index.astro"),
  ]);
  assert.match(english, /ogImage="\/social\/og-marfen-en-v1\.png"/);
  assert.match(spanish, /ogImage="\/social\/og-marfen-es-v1\.png"/);
  const products = await readSource("src/data/products.ts");
  assert.match(english, /metadata=\{getProduct\("marfen"\)\.locales\.en\.metadata\}/);
  assert.match(spanish, /metadata=\{getProduct\("marfen"\)\.locales\.es\.metadata\}/);
  assert.match(products, /Marfen retail management case study/);
  assert.match(products, /caso de estudio de gestión para comercios/);
});
