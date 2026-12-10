import assert from "node:assert/strict";
import test from "node:test";
import { routes, getRoute, getAlternates, getTranslation } from "../src/data/routes.mjs";
import { inventoryFailures } from "./verify-services-v1-seo-output.mjs";

test("published routes are unique and translations are reciprocal", () => {
  assert.equal(new Set(routes.map((route) => route.path)).size, routes.length);
  for (const route of routes) {
    const other = getTranslation(route, route.lang === "en" ? "es" : "en");
    assert.ok(other);
    assert.equal(getTranslation(other, route.lang).path, route.path);
    assert.deepEqual(getAlternates(route), getAlternates(other));
  }
});

test("a page without a published translation has no alternates", () => {
  const route = { id: "service", lang: "es", path: "/es/servicios/example/", type: "service", published: true, indexable: true };
  assert.deepEqual(getAlternates(route, [route, { ...route, lang: "en", path: "/services/example/", published: false }]), []);
});

test("inventory verifier rejects missing pages, metadata, robots, broken links and fragments", () => {
  const route = getRoute("home", "en");
  const html = '<html lang="en"><head><title>Home</title><meta name="description" content="Description"><meta name="robots" content="index, follow"><link rel="canonical" href="https://mgalvan.dev/"></head><body id="main"></body></html>';
  assert.deepEqual(inventoryFailures({ "/": html }, [route]), []);
  for (const broken of [
    html.replace("<title>Home</title>", ""),
    html.replace("index, follow", "noindex, follow"),
    html.replace("</body>", '<a href="/missing/">Missing</a></body>'),
    html.replace("</body>", '<a href="#missing">Missing</a></body>'),
    html.replace("</head>", '<script type="application/ld+json">{</script></head>'),
  ]) assert.ok(inventoryFailures({ "/": broken }, [route]).length > 0);
  assert.ok(inventoryFailures({}, [route]).length > 0);
});
