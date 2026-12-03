import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "docs/reports/social-sharing-proposal");
const bridge = await readFile(resolve(root, "public/studio/bridge.svg"), "utf8");
const product = await readFile(resolve(root, "public/studio/marfen-pos-1440.webp"));
const font = await readFile(resolve(root, "node_modules/.pnpm/@fontsource+geist-sans@5.2.5/node_modules/@fontsource/geist-sans/files/geist-sans-latin-700-normal.woff2"));
const fontRegular = await readFile(resolve(root, "node_modules/.pnpm/@fontsource+geist-sans@5.2.5/node_modules/@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff2"));
const bridgePath = bridge.match(/<path[^>]*d="([^"]+)"/)?.[1];
const imageData = `data:image/webp;base64,${product.toString("base64")}`;
const fontData = `data:font/woff2;base64,${font.toString("base64")}`;
const fontRegularData = `data:font/woff2;base64,${fontRegular.toString("base64")}`;

await mkdir(output, { recursive: true });

const page = await chromium.launch({ headless: true });
const browserPage = await page.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });

const institutional = `
<style>
@font-face{font-family:Geist;src:url("${fontRegularData}") format("woff2");font-weight:400}
@font-face{font-family:Geist;src:url("${fontData}") format("woff2");font-weight:700}
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#15231b;color:#f2f5ee;font-family:Geist,sans-serif}
.grain{position:absolute;inset:0;opacity:.09;background-image:radial-gradient(#d9e7d9 0.65px,transparent .65px);background-size:9px 9px;mask-image:linear-gradient(90deg,black,transparent 68%)}
.brand{position:absolute;left:82px;top:80px;display:flex;align-items:center;gap:22px}
.mark{width:62px;height:62px;fill:#a9c6a6}
.name{font-size:27px;letter-spacing:-1px;font-weight:700}
.word{position:absolute;left:82px;top:257px;font-size:82px;line-height:1;letter-spacing:-6px;font-weight:700}
.word span{color:#a9c6a6}
.descriptor{position:absolute;left:88px;top:360px;font-size:20px;letter-spacing:5px;font-weight:700;color:#d4e2d3}
.place{position:absolute;left:88px;top:409px;font-size:15px;letter-spacing:1.4px;color:#b9c9b8}
.arc{position:absolute;right:-130px;bottom:-138px;width:680px;height:680px}
.arc path{fill:none;stroke:#a9c6a6;stroke-width:2}
.arc path:nth-child(2){stroke:#557c60;stroke-width:24}
.arc path:nth-child(3){stroke:#223b2c;stroke-width:24}
.arc path:nth-child(4){stroke:#d9e7d9;stroke-width:2}
</style>
<div class="card">
<div class="grain"></div>
<div class="brand"><svg class="mark" viewBox="0 0 64 64"><path d="${bridgePath}"/></svg><div class="name">mgalvan.dev</div></div>
<div class="word">Software<span>.</span></div>
<div class="descriptor">SOFTWARE STUDIO</div>
<div class="place">SANTIAGO DEL ESTERO · ARGENTINA</div>
<svg class="arc" viewBox="0 0 680 680"><path d="M50 680V410a290 290 0 0 1 580 0v270"/><path d="M120 680V430a220 220 0 0 1 440 0v250"/><path d="M195 680V450a145 145 0 0 1 290 0v230"/><path d="M260 680V470a80 80 0 0 1 160 0v210"/></svg>
</div>`;

const marfen = (language) => {
  const spanish = language === "es";
  const label = spanish ? "Producto propio · Caso de estudio" : "Own product · Case study";
  const subtitle = spanish ? "Gestión para comercios." : "Retail management.";
  const features = spanish ? "Ventas · Stock · Caja · Reportes" : "Sales · Inventory · Cash · Reports";
  const screenshotNote = spanish ? "Interfaz real · datos de demostración" : "Real interface · demo data";
  const descriptor = "Software Studio";
  return `
<style>
@font-face{font-family:Geist;src:url("${fontRegularData}") format("woff2");font-weight:400}
@font-face{font-family:Geist;src:url("${fontData}") format("woff2");font-weight:700}
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#f6f4ee;color:#191e1b;font-family:Geist,sans-serif}
.wash{position:absolute;inset:0;background:linear-gradient(105deg,#f6f4ee 0%,#f6f4ee 53%,#ebece4 100%)}
.mark{position:absolute;left:78px;top:64px;width:42px;height:42px;fill:#365f42}
.site{position:absolute;left:134px;top:72px;font-size:19px;font-weight:700;letter-spacing:-.5px}
.rule{position:absolute;left:82px;top:136px;width:402px;height:1px;background:#c9d0c7}
.label{position:absolute;left:82px;top:178px;text-transform:uppercase;font-size:13px;letter-spacing:3px;color:#557c60;font-weight:700}
.title{position:absolute;left:78px;top:220px;font-size:93px;letter-spacing:-7px;line-height:.95;font-weight:700}
.subtitle{position:absolute;left:84px;top:340px;font-size:25px;color:#505951}
.meta{position:absolute;left:84px;top:424px;font-size:13px;letter-spacing:2.3px;text-transform:uppercase;color:#505951}
.arch{position:absolute;right:30px;top:0;width:660px;height:630px}
.arch path{fill:none;stroke:#a9c6a6;stroke-width:2}
.shot{position:absolute;right:55px;top:85px;width:620px;height:398px;overflow:hidden;border:1px solid #c9d0c7;border-radius:300px 300px 8px 8px;box-shadow:0 22px 60px #15231b24;background:white}
.shot img{width:100%;height:100%;object-fit:cover;object-position:52% 43%}
.caption{position:absolute;right:81px;top:486px;width:568px;display:flex;justify-content:space-between;font-size:12px;letter-spacing:1.1px;text-transform:uppercase;color:#505951}
.caption strong{color:#365f42}
</style>
<div class="card"><div class="wash"></div>
<svg class="mark" viewBox="0 0 64 64"><path d="${bridgePath}"/></svg><div class="site">mgalvan.dev</div><div class="rule"></div>
<div class="label">${label}</div><div class="title">Marfen</div><div class="subtitle">${subtitle}</div>
<div class="meta">${features}</div>
<svg class="arch" viewBox="0 0 660 630"><path d="M20 630V310a300 300 0 0 1 600 0v320"/><path d="M70 630V330a250 250 0 0 1 500 0v300"/><path d="M120 630V350a200 200 0 0 1 400 0v280"/></svg>
<div class="shot"><img src="${imageData}"></div>
<div class="caption"><span>${screenshotNote}</span><strong>${descriptor}</strong></div>
</div>`;
};

async function render(markup, filename) {
  await browserPage.setContent(markup, { waitUntil: "networkidle" });
  await browserPage.evaluate(() => document.fonts.ready);
  await browserPage.locator(".card").screenshot({ path: resolve(output, filename), animations: "disabled" });
}

const institutionalFinal = institutional
  .replace('<div class="brand"><svg class="mark" viewBox="0 0 64 64"><path d="' + bridgePath + '"/></svg><div class="name">mgalvan.dev</div></div>', "");
const institutionalFinalMarkup = institutionalFinal.replace(
  '.word{position:absolute;left:82px;top:257px;font-size:82px;line-height:1;letter-spacing:-6px;font-weight:700}',
  '.word{position:absolute;left:82px;top:218px;font-size:86px;line-height:1;letter-spacing:-6px;font-weight:700}',
).replace(
  '.descriptor{position:absolute;left:88px;top:360px;font-size:20px;letter-spacing:5px;font-weight:700;color:#d4e2d3}',
  '.descriptor{position:absolute;left:88px;top:335px;font-size:20px;letter-spacing:5px;font-weight:700;color:#d4e2d3}',
).replace(
  '.place{position:absolute;left:88px;top:409px;font-size:15px;letter-spacing:1.4px;color:#b9c9b8}',
  '.place{position:absolute;left:88px;top:385px;font-size:15px;letter-spacing:1.4px;color:#b9c9b8}',
).replace('<div class="word">Software<span>.</span></div>', '<div class="word">mgalvan.dev</div>');

await render(institutionalFinalMarkup, "og-software-studio-v2.png");
await render(marfen("es"), "og-marfen-es-v1.png");
await render(marfen("en"), "og-marfen-en-v1.png");

const simulation = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Propuesta de previsualización social · mgalvan.dev</title>
<style>@font-face{font-family:Geist;src:url("${fontRegularData}") format("woff2");font-weight:400}@font-face{font-family:Geist;src:url("${fontData}") format("woff2");font-weight:700}*{box-sizing:border-box}body{margin:0;background:#ebece4;color:#191e1b;font-family:Geist,sans-serif;padding:42px}.wrap{max-width:1120px;margin:auto}h1{font-size:30px;margin:0 0 8px;letter-spacing:-1px}p{color:#505951;margin:0 0 28px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.preview{overflow:hidden;background:#fff;border:1px solid #c9d0c7;border-radius:10px;box-shadow:0 8px 30px #15231b12}.preview img{display:block;width:100%;aspect-ratio:1200/630;object-fit:cover}.copy{padding:14px 16px 16px}.domain{font-size:11px;text-transform:uppercase;letter-spacing:1.4px;color:#657067}.copy h2{font-size:18px;margin:5px 0}.copy p{font-size:13px;line-height:1.45;margin:0;color:#505951}.tag{display:inline-block;margin-bottom:12px;padding:5px 8px;background:#d9e7d9;color:#365f42;font-size:11px;font-weight:700;letter-spacing:.8px;text-transform:uppercase}@media(max-width:760px){body{padding:20px}.grid{grid-template-columns:1fr}}</style>
<main class="wrap"><span class="tag">Propuesta · no publicada</span><h1>Previsualización social</h1><p>Simulación editorial de una tarjeta de enlace. LinkedIn y X pueden recortar o recolocar elementos según cliente y dispositivo.</p><div class="grid">
<article class="preview"><img src="og-software-studio-v2.png"><div class="copy"><div class="domain">mgalvan.dev</div><h2>Estudio de software a medida en Argentina | mgalvan.dev</h2><p>Estudio de software en Santiago del Estero, Argentina. Sitios web, software a medida, automatización e integraciones e IA aplicada para empresas.</p></div></article>
<article class="preview"><img src="og-marfen-es-v1.png"><div class="copy"><div class="domain">mgalvan.dev</div><h2>Marfen: caso de estudio de software para comercios | mgalvan.dev</h2><p>Marfen reúne ventas, stock, caja y reportes para comercios. Caso de estudio de un producto propio: capacidades, experiencia y arquitectura documentada.</p></div></article>
<article class="preview"><img src="og-marfen-en-v1.png"><div class="copy"><div class="domain">mgalvan.dev</div><h2>Marfen case study: retail management software | mgalvan.dev</h2><p>Marfen brings sales, inventory, cash management and reporting together for retail businesses. A case study of an own product.</p></div></article>
</div></main></html>`;

await writeFile(resolve(output, "preview.html"), simulation);
await page.close();
