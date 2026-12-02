# Informe — Fundamentos SEO y crecimiento orgánico

**Fecha:** 2 de diciembre de 2026 · **Rama:** `develop` · **Estado:** implementado y verificado localmente; **sin commit, sin push, sin despliegue**. Documentación en `docs/seo/`.

## 1. Resumen ejecutivo

El sitio estaba técnicamente sano (HTTP 200, canonical y hreflang recíprocos, sitemap, datos estructurados básicos, LCP de laboratorio de ≈ 0,7 s) pero **comercialmente invisible**: los títulos solo contenían la marca, no existían señales de mercado ni de ubicación, y el 76 % de las impresiones del último año correspondía a un PDF del CV sin ningún clic. Se aplicaron las mejoras acotadas a las cuatro páginas existentes, se diseñó (sin implementar) la arquitectura de servicios y el plan editorial, y se dejó documentado el lanzamiento en Search Console.

**Lo más importante antes de publicar `main`:**
1. Producción todavía sirve la versión anterior (título «Marco Galván | Independent Software Consulting», CV dentro del sitemap y sin `noindex` en las páginas CV). Al publicar, el sitemap queda con 4 URLs y los CV con `noindex, follow`.
2. Enviar `sitemap-index.xml` a Search Console (hoy no hay ninguno) y solicitar indexación de las cuatro páginas.
3. No interpretar la caída de impresiones del PDF como pérdida: es el efecto esperado del `noindex`.

## 2. Línea base incorporada

9 clics, 1.365 impresiones, CTR 0,66 %, posición ≈ 20,8; CV en PDF: 1.037 impresiones y 0 clics; sin consultas comerciales; Argentina: 41 impresiones y 3 clics; 2 páginas indexadas, 7 excluidas por redirección y 1 por `noindex`; 10 enlaces externos desde 4 dominios (7 a Marfen); sin sitemap enviado. Esta línea base corresponde al portfolio personal, no al estudio (detalle en `docs/seo/measurement-plan.md`).

## 3. Cambios implementados

| Área | Cambio | Archivos |
|---|---|---|
| Títulos y descripciones | ES: «Estudio de software a medida en Argentina \| mgalvan.dev»; EN: «Custom software studio in Argentina \| mgalvan.dev»; descripciones con Santiago del Estero y los cuatro servicios; títulos del caso con el tipo de producto. | `src/dictionaries/{en,es}.json`, `src/data/marfen-case.ts` |
| Datos estructurados | `WebPage` por URL, `BreadcrumbList` en los casos, `PostalAddress` (Santiago del Estero, AR), `areaServed` (Argentina), `contactPoint`, `logo`, `applicationCategory` de Marfen. Sin `Service`, `Offer`, reseñas ni `FAQPage`. | `src/layouts/Layout.astro`, páginas |
| Enlaces internos y semántica | «Ver caso de estudio de Marfen» / «View the Marfen case study»; enlace «Servicios» en la cabecera del caso. | `studio.astro`, `studio-case.astro` |
| Medición de intención | `product_click` para el caso y Marfen (`case_study`, `marfen_site`, `marfen_site_case`); `contact_cta_click` para el caso (`case_nav`, `case_cta`). Mismos eventos, mismas propiedades, sin datos personales. | `studio.astro`, `studio-case.astro` |
| Duplicados | Redirecciones 308 de `/index.html` y de `/<ruta>/index.html` a su forma canónica. | `vercel.json` |
| Rastreo | `Disallow: /_actions/`; CV y PDF **no** se bloquean (para que Google vea el `noindex`). | `public/robots.txt` |
| Regresiones | Nueva suite `seo-regression.test.mjs` (10 pruebas) y comprobaciones nuevas en `verify:seo` (WebPage, breadcrumb, dirección, área de servicio, categoría). | `scripts/` |

No se tocó la composición visual, el hero, el motion, la presentación de Marfen, la fotografía ni el formulario. El único texto visible que cambió es el enlace «Ver caso de estudio de Marfen» (más descriptivo) y el enlace «Servicios» en la cabecera del caso.

## 4. Verificaciones

| Comprobación | Resultado |
|---|---|
| `pnpm check` | 0 errores |
| `pnpm test` | 102/102 (10 nuevas de SEO) |
| `pnpm test:e2e` | 38/38 |
| `pnpm build` | Correcto |
| `pnpm verify:seo` | Correcto, con las comprobaciones nuevas |
| `git diff --check` | Limpio |
| Separación Preview/Producción | Con `VERCEL_ENV=preview` las cuatro páginas emiten `noindex, nofollow, noarchive`; sin esa variable emiten `index, follow, max-image-preview:large`; los CV, `noindex, follow`; sitemap con 4 URLs y sin CV. |
| Staging actual (despliegue previo de `develop`) | 200 en las cuatro rutas, cabecera y meta `noindex`, PDF con `noindex`, canonical al dominio productivo, hreflang recíproco, sin enlaces rotos, LCP 0,66–0,67 s. |

Lo que **no** se pudo comprobar: el comportamiento de las redirecciones de `index.html` y del nuevo `robots.txt` en el despliegue (requieren publicar), cualquier dato de Search Console más allá de la exportación aportada, y los volúmenes de búsqueda.

## 5. Diferencias entre staging y producción

| Elemento | Staging (hoy) | Producción (hoy) | Tras publicar `main` |
|---|---|---|---|
| Indexabilidad | Bloqueada por cabecera y meta | Abierta, versión anterior | Abierta, versión nueva |
| Sitemap | 4 URLs (sin CV) | 4 URLs + 2 CV | 4 URLs |
| CV HTML | `noindex, follow` | Sin `noindex` | `noindex, follow` |
| PDF | `noindex` | `noindex` (ya vigente) | Igual |
| Títulos | Versión previa a esta fase hasta desplegar `develop` | «Marco Galván \| Independent Software Consulting» | Nuevos títulos |

## 6. Investigación y estrategia (no implementada)

- **Palabras clave** (`keyword-strategy.md`): 27 consultas observadas en una captura de Bing (es-AR) y 13 sitios competidores leídos, 8 perfilados. Hallazgo central: las consultas transaccionales («desarrollo de software a medida», «sistema de gestión a medida») las ocupan sitios de empresas con una página por servicio y títulos «X en Argentina | Marca»; las informativas las ocupan IBM, SAP y HubSpot; la competencia local de Santiago del Estero tiene páginas delgadas. Sin volúmenes, CPC ni posiciones: son hipótesis.
- **Arquitectura** (`information-architecture.md`): cuatro páginas de servicio por idioma con sus equivalentes recíprocos; una página local condicionada a contar con contenido genuinamente diferenciado; matriz de canibalización; evidencia mínima exigida (hoy solo Marfen y este sitio).
- **Plan editorial** (`content-roadmap.md`): 12 artículos orientados a decisiones de compra, con ángulo propio y sin precios; calendario de 90 días con ritmo máximo de una pieza semanal.
- **Medición** (`measurement-plan.md`): procedimiento para enviar el sitemap y verificar la desindexación, cuadro de mando, distinción entre intención y conversión, y proceso manual para atribuir consultas.

## 7. Riesgos y decisiones pendientes

| Riesgo | Gravedad | Mitigación / decisión |
|---|---|---|
| Un solo activo comercial indexable (cuatro páginas) frente a competidores con páginas de servicio de 600–2.100 palabras | Alta a mediano plazo | Aprobar la primera página de servicio (software a medida) tras los primeros datos de Search Console. |
| Sin evidencia pública de automatización, IA ni desarrollo web para clientes | Media | No publicar esas páginas sin un caso o prototipo real; mientras tanto, criterio y proceso sin afirmar resultados. |
| `x-default` apunta al inglés mientras el mercado principal es Argentina | Media | Mantener y revisar a los 60–90 días con datos (ver auditoría, F8). |
| Eventos personalizados de Vercel solo en planes Pro/Enterprise | Media | Confirmar el plan; sin él se pierden los eventos (no las vistas ni Search Console). |
| Eventos de staging mezclados con los de producción | Baja | Filtrar el panel por entorno de producción. |
| Atribución de WhatsApp y correo | Media | Preguntar «¿cómo nos encontraste?» y registrarlo; evaluar un campo opcional en el formulario (requiere revisión). |
| Una sola imagen social para todas las páginas | Baja | Imagen propia para el caso, con una captura sintética ya autorizada. |
| Search Console puede mostrar avisos de `SoftwareApplication` sin `offers` | Baja | Es una condición del resultado enriquecido, no un error de página; no se inventan precios. |
| Ranking local sin perfil de empresa en Google | Media | Decisión del fundador sobre un perfil de «área de servicio» (acción externa). |

## 8. Recomendaciones para el lanzamiento

1. Revisar y aprobar los títulos y descripciones nuevos (son lo único con efecto visible en la SERP).
2. Publicar `develop` en `main` y comprobar en producción: sitemap con 4 URLs, `/index.html` con 308, CV con `noindex, follow`, ausencia de `noindex` en las cuatro páginas comerciales.
3. Enviar el sitemap, inspeccionar y solicitar indexación de las cuatro URLs (procedimiento en `measurement-plan.md`).
4. Confirmar el plan de Vercel Analytics y el filtro de entorno.
5. Decidir sobre el perfil de empresa de Google y sobre la primera página de servicio a la luz de las impresiones de las primeras 4–6 semanas.
6. No iniciar el blog ni las páginas de servicio antes de esa revisión.

## 9. Documentos entregados

- `docs/seo/technical-audit.md`
- `docs/seo/keyword-strategy.md`
- `docs/seo/information-architecture.md`
- `docs/seo/content-roadmap.md`
- `docs/seo/measurement-plan.md`
- Este informe: `docs/reports/seo-foundation.md`

**Subagentes:** no se utilizaron. La investigación se hizo directamente: los modelos gratuitos habían alcanzado su límite y el trabajo de SERP exigía control del ritmo de consultas. **Fuentes oficiales consultadas:** Google Search Central (`noindex`, títulos, versiones localizadas) y documentación de Vercel Analytics (eventos personalizados y privacidad).

## Decisiones estratégicas registradas (2 de diciembre de 2026)

Aprobadas por el responsable del sitio; sustituyen a las recomendaciones anteriores que las contradigan.

1. **Prioridad de servicios:** 1) software a medida, 2) desarrollo web, 3) automatización e integraciones, 4) inteligencia artificial aplicada.
2. **Calendario:** las dos primeras páginas comerciales (software a medida y desarrollo web) se desarrollan **después del lanzamiento institucional**, sin esperar 4–6 semanas de datos previos.
3. **Ritmo editorial:** **dos artículos mensuales**, priorizando calidad y experiencia propia.
4. **Mercado:** Argentina principal; Santiago del Estero como foco local; se mantienen las versiones bilingües.
5. **`x-default`:** se conserva el actual (home inglesa) hasta disponer de datos suficientes.
6. **Evidencia:** no se exige un caso comercial para publicar una página de servicio; se admite evidencia propia (Marfen, este sitio), metodología y criterio verificable. Sigue prohibido inventar clientes, resultados o métricas.
7. No se implementan nuevas páginas ni se realiza otra investigación SEO en esta etapa.
