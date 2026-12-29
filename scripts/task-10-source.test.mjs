import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const readSource = (relativePath) =>
    readFile(join(root, relativePath), "utf8");

test("navigation summary and links expose 44px touch targets", async () => {
    const source = await readSource("src/styles/arcos.css");

    assert.match(source, /\.menu__links a \{[^}]*min-height: 44px/);
    assert.match(source, /\.menu summary \{[^}]*min-height: 44px/);
});

test("shared header and animated footer keep accessible touch targets", async () => {
    const source = await readSource("src/styles/arcos.css");
    assert.match(source, /\.brand \{[^}]*display: inline-flex/);
    assert.match(source, /\.menu__links a \{[^}]*min-height: 44px/);
    assert.match(source, /\.foot a:not\(\.brand\) \{[^}]*min-width: 44px; min-height: 44px/);
});

test("Home section grids retain narrow one-column fallbacks", async () => {
    const files = [
        "src/components/problem/problem.module.css",
        "src/components/professional-work/professional-work.module.css",
        "src/components/marfen-case/marfen-case.module.css",
        "src/components/faq/faq.module.css",
        "src/components/contact-cta/contact-cta.module.css",
    ];

    for (const file of files) {
        const source = await readSource(file);
        assert.match(
            source,
            /@media\s*\(width\s*<=\s*(?:700|800)px\)[\s\S]*?grid-template-columns:\s*1fr/,
            `${file} should collapse its main grid at a narrow breakpoint`,
        );
    }
});
