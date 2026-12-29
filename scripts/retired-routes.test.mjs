import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const retired = [
  "/services/custom-software-development/",
  "/es/servicios/software-a-medida/",
  "/services/web-development/",
  "/es/servicios/desarrollo-web/",
  "/services/automation-and-integrations/",
  "/es/servicios/automatizacion-e-integraciones/",
  "/services/applied-ai/",
  "/es/servicios/inteligencia-artificial-aplicada/",
  "/partnerships/",
  "/es/colaboraciones/",
  "/cv/en/",
  "/cv/es/",
  "/Marco-Galvan-CV-EN.pdf",
  "/Marco-Galvan-CV-ES.pdf",
];
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const nginx = await readFile(new URL("../nginx.conf", import.meta.url), "utf8");
const route410s = config.routes.filter(({ status }) => status === 410);

test("exactly the fourteen approved commercial and CV URLs return HTTP 410 without redirects", () => {
  assert.equal(route410s.length, retired.length);
  for (const { src } of route410s) {
    assert.equal(typeof src, "string");
    assert.ok(src.startsWith("^") && src.endsWith("$"), `${src} must be exact`);
  }
  for (const path of retired) {
    assert.ok(route410s.some(({ src }) => new RegExp(src).test(path)), path);
    assert.equal(config.redirects.some(({ source }) => source === path || source === path.slice(0, -1)), false, `${path} must not redirect`);
  }
  assert.ok(config.routes.every(({ status }) => status === 410), "no other response override may change unknown paths");
});

test("unknown route handling remains owned by Astro/Vercel fallback", () => {
  assert.equal(config.routes.length, retired.length);
  assert.equal(config.redirects.some(({ source }) => source.includes(":path*")), true, "only existing URL normalization wildcard remains");
});

test("Docker/Nginx also retires the approved URLs and returns a real 404 for unknown paths", () => {
  for (const path of retired) {
    assert.match(nginx, new RegExp(`location = ${path.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&")} \\{ return 410; \\}`), path);
  }
  assert.match(nginx, /try_files \$uri \$uri\/ \$uri\/index\.html =404;/);
});
