# Auditoría SEO técnica — mgalvan.dev

> Registro histórico: las decisiones vigentes de Organic Growth V1 están en [organic-growth-v1.md](organic-growth-v1.md).

**Fecha:** 2 de diciembre de 2026 · **Rama:** `develop` · **Alcance:** las cuatro páginas institucionales (`/`, `/es/`, `/work/marfen/`, `/es/trabajos/marfen/`), CV, PDF, `robots.txt`, sitemap y redirecciones.

## 1. Método y límites

| Qué | Cómo |
|---|---|
| Staging (`https://dev.mgalvan.dev/`) | `curl` (estado, cabeceras, redirecciones) y Chromium con Playwright (HTML renderizado, metadatos, JSON-LD, encabezados, enlaces, imágenes). Script reproducible: el de este informe se resume en la sección 3. |
| Producción (`https://mgalvan.dev/`) | Solo lectura con `curl` para saber qué sirve hoy. |
| Build local | `pnpm build` y `pnpm verify:seo` (comprueba el HTML generado: metadatos, canonical, hreflang, JSON-LD, sitemap, `robots.txt`, imagen social). |
| Rendimiento | Métricas de laboratorio con `scripts/qa/lab-metrics.mjs` (móvil 412×823, red 1,6 Mbps, 150 ms, CPU 4×, mediana de 3). **No son datos de usuarios reales.** |
| Referencia normativa | Documentación de Google Search Central: *Block Search indexing with noindex*, *Influencing your title links* y *Tell Google about localized versions of your page* (consultadas hoy). |

**Staging frente a producción.** Producción todavía sirve la versión anterior al rediseño (ver F7). Todo lo que se marca «verificado en staging» corresponde al despliegue de `develop`; lo marcado «requiere producción» solo puede comprobarse después de publicar `main`.

## 2. Línea base de Search Console

Exportación de los últimos 12 meses (1/12/2025–30/11/2026), aportada por el responsable del sitio:

| Indicador | Valor |
|---|---|
| Clics orgánicos / impresiones / CTR / posición media | 9 / 1.365 / 0,66 % / ≈ 20,8 |
| Noviembre de 2026 | 16 impresiones y 2 clics |
| CV en PDF | 1.037 impresiones y 0 clics (76 % de las impresiones) |
| Consultas comerciales visibles | Ninguna |
| Argentina | 41 impresiones y 3 clics |
| Páginas indexadas / excluidas por redirección / excluidas por `noindex` | 2 / 7 / 1 |
| Sitemap enviado | Ninguno |
| Enlaces externos | 10, desde 4 dominios (7 apuntan a Marfen) |
| Core Web Vitals de usuarios reales | Datos insuficientes |

**Lectura.** La visibilidad histórica corresponde al sitio como portfolio personal y a un PDF; no mide el desempeño del estudio. Es esperable que las impresiones del PDF desaparezcan cuando Google vuelva a rastrearlo con `noindex`: eso no es una pérdida comercial. Las 7 URLs «excluidas por redirección» son coherentes con las redirecciones legítimas existentes (`http`→`https`, `www`→raíz, `/en`, `/en/`, rutas sin barra final) y no requieren acción.

## 3. Resultados de la auditoría

### 3.1 Estado, redirecciones y duplicados

| Comprobación | Staging | Resultado |
|---|---|---|
| Las cuatro rutas | HTTP 200 | Correcto |
| `http://dev…/` → `https://` | 308 | Correcto |
| `/en`, `/en/` → `/` | 308 | Correcto (redirección intencional) |
| `/es`, `/work/marfen`, `/es/trabajos/marfen` (sin barra final) → con barra | 308 | Correcto |
| `https://www.mgalvan.dev/`, `http://mgalvan.dev/` → `https://mgalvan.dev/` | 308 (producción) | Correcto |
| `/index.html` | **200 (duplicado de la home)** | **Corregido en código (F3)**; pendiente verificar tras desplegar |
| URL inexistente (`/nope/`) | 404 | Correcto |
| Enlaces internos (4 destinos distintos desde las cuatro páginas) | 200 | Sin enlaces rotos |

### 3.2 Indexabilidad

| Elemento | Staging | Producción (hoy) | Estado esperado tras el lanzamiento |
|---|---|---|---|
| `X-Robots-Tag` en HTML | `noindex, nofollow, noarchive` en todo el host | No existe | Sin cabecera en las páginas comerciales (la regla solo aplica al host `dev.mgalvan.dev`) |
| `<meta name="robots">` | `noindex, nofollow, noarchive` (build `preview`) | `index, follow` (versión anterior) | `index, follow, max-image-preview:large` en las cuatro páginas |
| CV (`/cv/en/`, `/cv/es/`) | `noindex, follow` en la meta | **Sin meta robots** (versión anterior) e incluidos en el sitemap | `noindex, follow` y fuera del sitemap |
| PDF de CV | `noindex, nofollow, noarchive` | `noindex, nofollow, noarchive` (cabecera ya vigente) | Igual |
| `robots.txt` | `Allow: /`, nuevo `Disallow: /_actions/`, `Sitemap` a producción | `Allow: /` con `Sitemap` | Igual al de staging |

Reglas aplicadas según Google: el `noindex` solo funciona si la URL **no** está bloqueada en `robots.txt`; por eso los CV y los PDF no se bloquean allí, y solo se oculta el endpoint técnico `/_actions/`. `noindex` no se declara en `robots.txt` (no es compatible con Google).

### 3.3 Sitemap

- `sitemap-index.xml` → `sitemap-0.xml` con cuatro URLs de producción y 12 anotaciones `xhtml:link` (tres por URL: `en`, `es`, `x-default`).
- Los CV **no** aparecen en el sitemap de este build. En producción hoy sí aparecen (versión anterior).
- Las URLs del sitemap de staging usan el dominio productivo, como corresponde (el sitemap no se envía desde staging).

### 3.4 Canonical, hreflang e idioma

| Página | `lang` | canonical | hreflang |
|---|---|---|---|
| `/` | `en` | `https://mgalvan.dev/` | `en`, `es`, `x-default` → `/`, `/es/`, `/` |
| `/es/` | `es` | `https://mgalvan.dev/es/` | idénticos |
| `/work/marfen/` | `en` | `https://mgalvan.dev/work/marfen/` | `en`→`/work/marfen/`, `es`→`/es/trabajos/marfen/`, `x-default`→`/work/marfen/` |
| `/es/trabajos/marfen/` | `es` | `https://mgalvan.dev/es/trabajos/marfen/` | idénticos |

Todos los canonical usan el dominio productivo, son autorreferenciales y las alternativas son recíprocas (requisito de Google: sin retorno, las anotaciones se ignoran). La ruta asimétrica del caso (`/work/…` frente a `/es/trabajos/…`) está bien resuelta porque los `href` son absolutos.

### 3.5 Metadatos, encabezados, imágenes

| Elemento | Antes | Después (código actual) |
|---|---|---|
| Title ES home | `mgalvan.dev \| Estudio de software` (33) | `Estudio de software a medida en Argentina \| mgalvan.dev` (55) |
| Title EN home | `mgalvan.dev \| Software Studio` (29) | `Custom software studio in Argentina \| mgalvan.dev` (49) |
| Description ES / EN home | Sin mercado ni ubicación (112 / 98) | Con Santiago del Estero y los cuatro servicios (145 / 143) |
| Title caso ES / EN | `Marfen — caso de estudio \| mgalvan.dev` / `Marfen — case study \| mgalvan.dev` | `Marfen: caso de estudio de software para comercios \| mgalvan.dev` (64) / `Marfen case study: retail management software \| mgalvan.dev` (59) |
| Open Graph / Twitter | Completos; imagen única 1200×630 con `alt` localizado | Sin cambios |
| `h1` | Uno por página; jerarquía sin saltos | Sin cambios |
| Imágenes | 9 en la home y 4 en el caso; todas con `alt`, `width` y `height` | Sin cambios |

### 3.6 Datos estructurados

Antes: `Organization`, `WebSite`, `Person` y `SoftwareApplication` (sin ubicación, sin tipo de página y sin migas).
Ahora: además, `PostalAddress` (Santiago del Estero, AR), `areaServed` (Argentina), `contactPoint`, `logo`, `WebPage` por URL (con `inLanguage`, `isPartOf`, `about`, imagen principal) y `BreadcrumbList` en los casos. `SoftwareApplication` incorpora `applicationCategory`.

Decisiones deliberadas: no se añade `Service` ni `Offer` (el verificador del repositorio los prohíbe y no hay precios públicos); no se añade `FAQPage` (Google restringió ese resultado enriquecido; la FAQ visible se mantiene sin marcado); no se añade `aggregateRating` ni reseñas (no existen). Search Console puede avisar de que `SoftwareApplication` carece de `offers`: es una condición para el resultado enriquecido, no un error de la página.

### 3.7 Rendimiento y móvil (laboratorio, staging)

| Ruta | FCP / LCP | CLS | TBT | Peso | Peticiones |
|---|---|---|---|---|---|
| `/` | 660 ms | 0,004 | 0 ms | 242 KB | 17 |
| `/es/` | 672 ms | 0,005 | 9 ms | 243 KB | 17 |

Sin desbordamiento horizontal a 320, 390, 768, 1024 y 1440 px (pruebas E2E y comprobación en staging). Datos de campo: no disponibles todavía.

### 3.8 Accesibilidad

Cubierta por las pruebas E2E (38): contraste AA en 4 rutas × 5 anchos, foco visible, estructura de encabezados, nombres de controles, reduced-motion y funcionamiento sin JavaScript. No se repitió la auditoría completa de la fase anterior.

## 4. Hallazgos

| ID | Severidad | Hallazgo | Estado |
|---|---|---|---|
| F1 | Alta | Los `title` solo contenían la marca y el descriptor; sin mercado ni tipo de servicio, y sin patrón favorable al CTR en la SERP observada (`X en Argentina \| Marca`). | **Corregido** (pendiente de publicación) |
| F2 | Media | Las descripciones no mencionaban la ubicación ni los cuatro servicios. | **Corregido** |
| F3 | Media | `/index.html` y `/<ruta>/index.html` respondían 200: URLs duplicadas (mitigadas por canonical, pero rastreables). | **Corregido** con redirecciones 308; verificar en staging tras el despliegue |
| F4 | Media | JSON-LD sin tipo de página, ubicación, área de servicio ni migas. | **Corregido** |
| F5 | Baja | Las páginas de caso no enlazaban a «Servicios» y el enlace de la home usaba el texto genérico «Ver caso de estudio». | **Corregido** («Ver caso de estudio de Marfen»; enlace «Servicios» en la cabecera del caso) |
| F6 | Baja | El endpoint técnico `/_actions/` era rastreable. | **Corregido** (`Disallow: /_actions/`) |
| F7 | Informativa | Producción sirve la versión anterior: título «Marco Galván \| Independent Software Consulting», CV en el sitemap y sin `noindex` en las páginas CV. | Se resuelve al publicar; ver sección 6 |
| F8 | Media | `x-default` apunta a la versión inglesa (`/`) mientras el mercado principal es Argentina. Google diseñó `x-default` para selectores de idioma. | **Abierto**; recomendación en la sección 5 |
| F9 | Media | Una sola imagen social para todas las páginas. | **Abierto** (requiere un activo propio por caso) |
| F10 | Baja | No existe página 404 propia (Vercel responde 404 correctamente). | **Abierto**, opcional |
| F11 | Media | Solo hay cuatro páginas indexables; las páginas de servicio no existen y la home tiene unas 460 palabras frente a 640–2.133 en la mayoría de los competidores observados. | **Abierto** (arquitectura propuesta en `information-architecture.md`) |
| F12 | Informativa | Se verificó que el CV en PDF concentra el 76 % de las impresiones históricas. | Se espera su desaparición por `noindex` |

## 5. Recomendaciones sobre F8 (no implementadas)

Mantener `x-default` en la home inglesa hasta tener datos de Search Console: el sitio tiene dos versiones completas y recíprocas, y Google resuelve el idioma por consulta. Reevaluar si, tras 60–90 días, las consultas en español de Argentina muestran la versión inglesa. Opciones, de menor a mayor esfuerzo: (a) dejar como está; (b) apuntar `x-default` a `/es/`; (c) crear un selector de idioma como página neutra.

## 6. Comprobaciones que requieren producción

1. El sitemap de producción debe listar solo las cuatro URLs institucionales (hoy incluye los CV).
2. `/cv/en/` y `/cv/es/` deben mostrar `noindex, follow` en la meta.
3. Las cuatro páginas deben responder sin `X-Robots-Tag` ni `noindex`.
4. `/index.html` debe redirigir con 308.
5. Inspección de URL en Search Console de las cuatro páginas («Se puede indexar») y de los PDF («Excluida por etiqueta noindex»).
6. Envío del sitemap (procedimiento en `measurement-plan.md`).
7. Verificación de que no existen en el índice ni el prototipo, ni los documentos, ni los recursos de QA: no hay ninguna ruta pública para ellos (`docs/` y `.qa/` no forman parte de `public/` ni del build).

## 7. Correcciones implementadas

`src/dictionaries/{en,es}.json`, `src/data/marfen-case.ts` (metadatos), `src/layouts/Layout.astro` (grafo JSON-LD), `src/components/studio/studio.astro` y `src/components/studio-case/studio-case.astro` (enlaces y eventos), `src/pages/**` (tipo de página), `vercel.json` (redirecciones), `public/robots.txt`, pruebas (`scripts/seo-regression.test.mjs` y ajustes a las existentes) y `scripts/verify-services-v1-seo-output.mjs`.

## Decisiones estratégicas registradas (2 de diciembre de 2026)

Aprobadas por el responsable del sitio; sustituyen a las recomendaciones anteriores que las contradigan.

1. **Prioridad de servicios:** 1) software a medida, 2) desarrollo web, 3) automatización e integraciones, 4) inteligencia artificial aplicada.
2. **Calendario:** las dos primeras páginas comerciales (software a medida y desarrollo web) se desarrollan **después del lanzamiento institucional**, sin esperar 4–6 semanas de datos previos.
3. **Ritmo editorial:** **dos artículos mensuales**, priorizando calidad y experiencia propia.
4. **Mercado:** Argentina principal; Santiago del Estero como foco local; se mantienen las versiones bilingües.
5. **`x-default`:** se conserva el actual (home inglesa) hasta disponer de datos suficientes.
6. **Evidencia:** no se exige un caso comercial para publicar una página de servicio; se admite evidencia propia (Marfen, este sitio), metodología y criterio verificable. Sigue prohibido inventar clientes, resultados o métricas.
7. No se implementan nuevas páginas ni se realiza otra investigación SEO en esta etapa.
