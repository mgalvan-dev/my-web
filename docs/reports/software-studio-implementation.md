# Implementación de mgalvan.dev — Software Studio

**Estado:** implementación integrada y comprobada localmente. Preparación para producción condicionada a verificar la entrega real de correo, las cabeceras PDF del futuro despliegue y los controles antiabuso. No se desplegó ni se hizo push.

## Implementación

- Home bilingüe institucional en `src/components/studio/` y rutas existentes; caso Marfen en `src/components/studio-case/`, `/work/marfen/` y `/es/trabajos/marfen/`.
- Copy del caso en `src/data/marfen-case.ts`; contenido localizado de contacto y metadatos en `src/dictionaries/`. El portfolio no presenta trabajos de empleadores ni productos no lanzados.
- Recursos en `public/studio/`: Puente, retrato optimizado y capturas demo. Reporte como imagen principal; POS e inventario v2 como secundarias. Las cifras son sintéticas y están identificadas como tales. Procedencia, dimensiones y autorización en `docs/plans/software-studio-execution/A1.md`.
- SEO en `src/layouts/Layout.astro` y `astro.config.mjs`: canonicals, equivalencias, Organization, Person, WebSite, SoftwareApplication y sitemap sin CV. CV HTML con `noindex`; `vercel.json` conserva las cabeceras previstas para los PDF.
- Se preserva la Action de contacto y sus protecciones. El principal agregó fallback visible y método POST para evitar exposición en URL con JavaScript desactivado.

## Verificación y riesgos

| Comprobación | Resultado |
|---|---|
| `pnpm test` | 89/89 aprobados tras C2. |
| `pnpm test:e2e` | 38/38 aprobados tras C2; envío simulado. |
| `pnpm check` | 0 errores, 0 advertencias, una sugerencia preexistente en `scripts/export-cv.mjs`. |
| `pnpm build` y `pnpm verify:seo` | Completados correctamente; salida Vercel y sitemap inspeccionados. |
| Lint | No hay script de lint definido en `package.json`. |
| Chromium | QA comprobó cuatro rutas × cinco anchos, 20/20 sin desbordamiento ni imágenes rotas; capturas en `docs/reports/software-studio-captures/`. |
| Accesibilidad | Contraste, foco, etiquetas, teclado, zoom y movimiento reducido comprobados en escenarios automatizados; no implica certificación WCAG completa. |

- Vista preliminar Chromium: cuatro rutas accesibles, imágenes cargadas tras desplazamiento y sin desbordamiento en móvil; CTA de cuatro servicios preseleccionaron correctamente en ES/EN. El formulario se muestra con JavaScript activo y se oculta con aviso de canales alternativos sin JavaScript. No se enviaron consultas.
- Canonical y `hreflang` EN/ES/`x-default` de las cuatro rutas coinciden con sus equivalentes en el servidor local. Sitemap y JSON-LD se verificaron en el build.
- Cálculo de contraste de colores: borde de formulario `#5f7063` sobre `#f6f4ee` 4,79:1; foco claro `#d9e7d9` sobre `#15231b` 12,72:1. No sustituye una auditoría completa de accesibilidad.
- Búsqueda de similitud preliminar del isotipo: herramienta de búsqueda falló con HTTP 402; intentos de búsqueda textual alternativa no arrojaron resultados útiles. No constituye una búsqueda registral ni acredita ausencia de conflictos.
- Las reglas de `X-Robots-Tag` de PDF constan en `vercel.json`. Una consulta HTTP HEAD de solo lectura al sitio actualmente publicado devolvió `noindex, nofollow, noarchive` en ambos PDF. El Build Output local no contiene estas reglas; verificar que el futuro despliegue conserve las cabeceras, sin extrapolar el resultado actual.
- El repositorio no muestra limitación de frecuencia para la Action, más allá de las protecciones existentes; no se han verificado controles externos. Evaluar abuso y operación antes del lanzamiento.
- Algunos CTA y enlaces sociales aislados son inferiores a 24 px de alto; QA los clasifica como hallazgo bajo sujeto a revisión de espaciado.

### Rendimiento de laboratorio

Chromium móvil emulado, red limitada a 1,6 Mbps, latencia 150 ms, CPU 4× y una muestra por ruta, servido localmente desde `.vercel/output/static`: EN FCP/LCP 568 ms, CLS 0,034, TBT 0 ms, 598 KB; ES FCP/LCP 540 ms, CLS 0,000, TBT 0 ms, 598 KB. Son mediciones locales de una sola muestra, no datos de campo ni INP real; el servidor estático local no reproduce la Action ni toda la infraestructura Vercel.

### Capturas

[Home ES desktop](software-studio-captures/home-es-1440.png) · [Home ES móvil](software-studio-captures/home-es-390.png) · [Caso ES desktop](software-studio-captures/case-es-1440.png) · [Caso ES móvil](software-studio-captures/case-es-390.png). Las versiones EN y los anchos restantes están en el mismo directorio; informe completo en `docs/plans/software-studio-execution/Q1.md`.

La revisión independiente `docs/plans/software-studio-execution/R1.md` identificó una exposición preexistente de datos en la URL sin JavaScript (corregida con POST y fallback), foco insuficiente sobre fondos oscuros (ajustado), y ausencia de un límite de frecuencia verificable en el código (pendiente operativo). La revisión posterior confirmó estáticamente las correcciones; Chromium verificó los dos modos de JavaScript y el foco oscuro. El HTML generado mantiene el estilo del fallback dentro de `noscript` y el método POST.

## Ejecución multiagente

Se usaron los subagentes disponibles `general`, sin configurar agentes globales ni worktrees. A1: MiMo V2.6 Flash Free; C1/C2 y QA: DeepSeek V4.1 Flash Free high; F1/F2 y SEO: GPT-6.1 Terra medium; revisión: GPT-6.1 Terra high. Los identificadores se obtuvieron del catálogo del entorno. A1 y C1 se ejecutaron en paralelo; los lotes posteriores tuvieron propiedad de archivos separada. El agente principal coordinó arquitectura, integración, cambios del formulario, revisión de activos y corrección de hallazgos. No hay métricas de tokens o costos disponibles para este informe.

Plan y estados: `docs/plans/software-studio-implementation.md`. La publicación requiere aprobación independiente.
