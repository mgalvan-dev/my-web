# Informe — Implementación creativa «Arcos»

**Rama:** `develop` · **Estado:** implementado y verificado localmente; **sin commit, sin push, sin despliegue** (a la espera de tu revisión) · **Plan:** [creative-polish-implementation.md](../plans/creative-polish-implementation.md)

## 1. Cambios implementados

| Área | Archivos principales |
|---|---|
| Sistema visual y motion | `src/styles/arcos.css`, `src/styles/motion.css` (tokens en un solo lugar) |
| Home ES/EN | `src/components/studio/studio.astro`, `split.astro` (titulares por palabra renderizados en el servidor), `service-graphics.astro` (SVG por servicio) |
| Motion en JS nativo | `src/scripts/motion.ts` (≈ 250 líneas; sin dependencias) |
| Caso Marfen ES/EN | `src/components/studio-case/studio-case.astro` |
| Contacto | `contact-cta.module.css` (solo estilo: arco, escala del título); el componente, las validaciones y la Action no cambiaron |
| Layout | `Layout.astro`: clase `js`, `noindex` de staging, `motion.css` |
| Staging | `vercel.json` (regla `X-Robots-Tag` por host) |
| Imágenes | `public/studio/marfen-{pos,inventory,report}-{720,1440}.webp`, `marfen-mobile-390.webp`; los originales siguen intactos |
| Pruebas y QA | `scripts/home-*.test.mjs`, `scripts/e2e/*`, `scripts/qa/creative-polish-capture.mjs`, `scripts/qa/cross-browser.mjs` |

Se eliminaron `studio.module.css` y `studio-case.module.css` (reemplazados por `arcos.css`). La home anterior queda en el historial de Git.

## 2. Refinamientos creativos pedidos

- **Hero:** tres arcos más grandes (hasta 440/600/320 px de alto), con una composición propia derivada del isotipo (ver sección 12). La entrada es una animación CSS que arranca sin esperar a JavaScript. En móvil los arcos aparecen debajo del CTA, que sigue visible en la primera pantalla a 390×844.
- **Marfen:** recorrido *sticky* de **250 vh** (antes 340); scroll nativo; botones de paso; enlace **«Continuar a servicios»** (con foco y teclado); el teléfono superpuesto solo se ve en el paso 1 y se desvanece al cambiar de estado; la imagen de apoyo (reporte) quedó atenuada al 40 % para no competir con el POS. La lupa se calcula en CSS (porcentajes), sin lecturas de layout. Enlaces al caso y a `marfen.com.ar` y aviso de datos sintéticos conservados.
- **Servicios:** cuatro gráficos propios y coherentes con el arco: ventana en arco con cursor que pulsa un botón; cinco dovelas con piedra clave que se ensamblan; arco con nodos y pulsos sobre la conexión (la ruta manual punteada se atenúa); árbol de decisión con camino convencional marcado y camino de IA punteado. Hover, foco, clic y toque activan la fila; el CTA preselecciona el servicio.
- **Enfoque:** un puente continuo de cuatro tramos (cubierta continua, cuatro arcos) que se dibuja de izquierda a derecha, con los pasos Entender, Definir, Construir y Evolucionar.
- **Fundador:** retrato en marco de arco con el texto que indicaste (ES y EN literal).
- **FAQ:** recuperada como lista discreta de `<details>` nativos (las mismas cuatro preguntas aprobadas).
- **Contacto y pie:** contacto sobre el componente productivo, sin etiquetas de prototipo; pie con wordmark monumental.
- **Caso Marfen:** título de 17 vw, POS v2 como imagen principal, domos, galería con reporte, inventario v2 y móvil, listas editoriales en vez de tarjetas.
- **Transición home → caso:** `@view-transition` nativa (solo con `prefers-reduced-motion: no-preference`). Los nombres `marfen-title` y `marfen-shot` se anulan en `pageswap` si el elemento no está en el viewport. La navegación no depende de la transición.

## 3. Resultados de pruebas

| Comprobación | Resultado |
|---|---|
| `pnpm check` | 0 errores, 0 advertencias (3 *hints*: dos en el JS del prototipo en `docs/` y uno preexistente en `scripts/export-cv.mjs`) |
| `pnpm test` (unitarias y de contrato) | **92/92** |
| `pnpm test:e2e` | **38/38** (incluye contraste AA en 4 rutas × 5 anchos y el flujo del formulario sin enviar correos reales) |
| `pnpm build` | Correcto |
| `pnpm verify:seo` | Correcto |
| `git diff --check` | Limpio |
| Lint | **No existe script de lint** en `package.json` (igual que antes) |

Pruebas actualizadas, no eliminadas: se reescribieron las de estructura y movimiento (ahora verifican tokens, `rAF`, listeners pasivos, `AbortController`, ausencia de `wheel`/`preventDefault`, track de 230–260 vh, enlace a servicios, copy del fundador y noindex de staging); la de servicios activa primero la fila antes de pulsar su CTA; la de zoom abre el menú colapsado.

## 4. Rendimiento antes y después

Máquina compartida con carga ajena (*load average* de 14 a 19 por otro proyecto), Chromium 149, CPU 4×, scroll programático continuo de 6 s a 1440×900, corridas intercaladas. **Hay mucho ruido**; los números son medianas, no cifras exactas.

| Métrica (CPU 4×) | Prototipo (misma sesión, mediana de 5) | Implementado (mediana de 5) |
|---|---|---|
| FPS | **22** (rango 9,8–32,2) | **59,2** (rango 25,1–60) |
| p95 del intervalo entre frames | 116,6 ms | 16,8 ms |
| Frames > 32 ms | 86 de 132 | 5 de 355 |
| Long tasks | 32 (2,16 s en total) | **0** |
| Tiempo de *recalculate style* | 4.258 ms | 721 ms |

- Línea base documentada del prototipo: 27–31 FPS, 90–109 frames > 32 ms. La medición de hoy la reproduce en orden de magnitud (22 FPS, 86 frames > 32 ms).
- Una segunda tanda solo del implementado, con más carga externa, dio medianas de ~43 FPS y 75 frames > 32 ms (rango 27–52). La mejora existe, pero **no es tan nítida bajo contención de CPU**.
- Sin throttling (3 corridas): implementado 55,8 FPS y 20 frames > 32 ms; prototipo 37,2 FPS y 93 frames > 32 ms.
- El implementado hace ~280 *layouts* durante el scroll, contra 64 del prototipo (rinde más frames; la causa probable es el cálculo de offsets de `position: sticky`). Duran 0,66 ms en promedio y no hay escrituras de layout en nuestro código.
- Qué cambió y explica la mejora: la lupa ya no se calcula por frame en JS (CSS en porcentajes), el cambio de captura usa `transform` en vez de `clip-path`, la geometría se mide una sola vez por *resize* (`ResizeObserver`), el parallax escribe `transform` directo (sin variables CSS que invaliden estilos), y las animaciones del hero son CSS.

Métricas de laboratorio de la home (red 1,6 Mbps, 150 ms, CPU 4×, mediana de 3, servidor local): **LCP 1.188 ms (ES) / 1.208 ms (EN)**, FCP 1,1–1,2 s, CLS 0,005 / 0,003, TBT 148 / 266 ms, **349 KB y 18 requests** (el prototipo: 566 KB y 10–11 requests, con fuentes desde `node_modules`). No es producción.

Imágenes de Marfen descargadas (ES):

| Contexto | Tras cargar | Tras recorrer la página |
|---|---|---|
| Desktop DPR 1 | 175 KB (variantes 1440) | 222 KB (incluye el retrato) |
| Desktop DPR 2 | 518 KB (variantes 2880 de alta densidad) | 565 KB |
| Móvil 390 px, DPR 3 | 201 KB | 248 KB |

Antes de la corrección (variantes 2880 para todo y precarga inmediata), el prototipo bajaba ≈ 451 KB de capturas con carga eager. La precarga del capítulo ahora se activa solo al acercarse al track (30 % de margen). El *srcset* de la lupa pide 1440 en pantallas de 1x y 2880 en alta densidad.

## 5. Accesibilidad

Verificado: contraste AA (E2E, 4 rutas × 5 anchos, texto y bordes de controles); un único `h1` y encabezados sin saltos; todos los controles con nombre; orden de foco con el *skip link* primero y foco visible en todas las paradas (E2E); menú móvil con `<details>` (se abre/cierra con teclado y Escape); estados `aria-expanded` y `aria-current`; zoom 200 % (E2E en 640×330, 683×384 y 320×480, abriendo el menú colapsado); objetivos táctiles ≥ 44 px en navegación, pie, pasos, FAQ y servicios; *reduced motion* (sin transiciones ni animaciones con duración, scroll `auto`, capítulo apilado, 0 elementos ocultos); sin JavaScript (titular, 4 descripciones de servicios, fundador, FAQ y contacto visibles; el formulario sigue oculto con la alternativa de correo y WhatsApp; `method="post"`, así que no vuelve la exposición de datos en la URL).

*Text spacing* (interlineado 1,5, espaciado de letras 0,12 em y de palabras 0,16 em, WCAG 1.4.12): sin overflow horizontal en 20 páginas × 3 motores. La heurística de recorte marcó siempre `hero`, `btn` y `foot`; son falsos positivos probables de elementos decorativos (arcos con parallax, relleno animado del botón y wordmark), **no revisados visualmente** con ese espaciado.

## 6. Compatibilidad

Script reproducible: `node scripts/qa/cross-browser.mjs <url>` (4 rutas × 5 anchos, reduced motion, sin JS, capítulo sticky, teclado y preselección).

| Motor | Versión | Resultado |
|---|---|---|
| Chromium | 149.0 | 20/20 páginas sin overflow, sin imágenes rotas, sin errores; capítulo en pasos 0/1/2; foco activa servicios; preselección `ai` |
| Firefox | 151.0 | Igual; `offset-path` y `view-transition-name` soportados |
| **WebKit (Playwright)** | 26.5 | Igual que los anteriores |

**WebKit de Playwright no es Safari real**: no se probó en Safari de macOS ni de iOS, ni en dispositivos táctiles reales. Las *View Transitions* entre documentos se comprobaron solo como soporte de la propiedad CSS, no navegando entre la home y el caso en Firefox ni WebKit.

## 7. SEO y noindex de staging

- Rutas, canonical, hreflang, metadata, Open Graph, datos estructurados y sitemap sin cambios (`pnpm verify:seo` correcto).
- **Staging:** `vercel.json` agrega `X-Robots-Tag: noindex, nofollow, noarchive` solo para `dev.mgalvan.dev` (regla `has: host`). Además, `Layout.astro` emite `<meta name="robots" content="noindex, nofollow, noarchive">` cuando el build tiene `VERCEL_ENV=preview`. Producción (y el build local) siguen con `index, follow`.
- Se conserva la cabecera `noindex` de los dos PDF y las páginas de CV siguen con `noindex` y fuera del sitemap.
- **No verificado:** la cabecera real en `dev.mgalvan.dev` y el valor de `VERCEL_ENV` en esa rama solo se pueden comprobar tras desplegar. Si el dominio de staging estuviera asociado a un entorno de producción de Vercel, la meta no se activaría (la cabecera por host seguiría funcionando).
- No se bloquea con `robots.txt` a propósito: un `Disallow` impediría que los buscadores vean el `noindex`.

## 8. Limitaciones

- La prueba real del formulario no se ejecutó (por consigna, sin enviar correos). Las pruebas E2E usan respuestas simuladas.
- Rendimiento medido en una máquina con carga ajena; faltan Lighthouse/CrUX sobre staging.
- No se probó con lector de pantalla real, ni en Safari real, ni en dispositivos móviles físicos, ni en modo de alto contraste.
- El subagente de rendimiento falló por límite de uso del modelo gratuito: las mediciones las hice yo directamente. El subagente de QA no llegó a lanzarse por el mismo motivo; la validación multinavegador y de responsive/accesibilidad la hicieron los scripts anteriores.
- Los vídeos pesan unos 15 MB y se excluyeron de Git (`.gitignore`); las capturas se versionan (≈ 6 MB).
- Una captura puntual a 320 px quedó en 321 px de `scrollWidth` en el prototipo; en la app implementada el overflow medido fue 0 a 320, 390, 768, 1024 y 1440.

## 9. Subagentes utilizados

| Subagente | Modelo | Tarea | Resultado |
|---|---|---|---|
| PERF | `opencode/deepseek-v4.1-flash-free#high` | Medir scroll con CPU 4×, métricas de laboratorio e imágenes | Terminó sin entregar informe (límite de uso gratuito); lo hice yo con `scroll.mjs` y `lab-metrics.mjs` |
| QA | No lanzado | Validación responsive/accesibilidad/multinavegador | Cubierto por `cross-browser.mjs`, las E2E y mis capturas |

En la fase de prototipo previa se usaron el mismo modelo para referencias y validación, y se registraron en `creative-polish-audit.md` y `creative-polish-validation.md`.

## 10. Riesgos pendientes

1. **Verificar el despliegue de staging:** cabecera `X-Robots-Tag`, `VERCEL_ENV`, *view transitions* entre documentos y cabeceras de los PDF.
2. **Rate limiting externo de la Action** (heredado): no hay protección verificada fuera de la aplicación.
3. **Scroll con CPU limitada:** la mediana de FPS varió de 43 a 59 según la carga de la máquina; conviene repetir en un equipo sin ruido y en un móvil de gama media real.
4. **Peso en pantallas de alta densidad:** 518–565 KB de capturas en DPR 2 (aceptable, pero mayor en redes lentas).
5. **Tamaños táctiles de enlaces sueltos** de 24–44 px en textos corridos (heredado de la fase anterior).
6. **Similitud del isotipo:** sigue sin una búsqueda concluyente (heredado).

## 11. Rutas de capturas y grabación

- Capturas de la app Astro: `docs/reports/creative-polish-captures/` (home ES/EN completa en desktop, home ES móvil completa, hero ES/EN/móvil, tres pasos de Marfen, cuatro servicios, enfoque, fundador, contacto, pie, caso ES desktop/móvil y caso EN).
- Grabación de la experiencia real (≈ 2 min 40 s, 1440×900, Chromium; el guion recorre toda la página, más largo que el rango de 30–60 s que se pidió para el prototipo): `docs/reports/creative-polish-videos/home-implementada-es.webm` (ignorada por Git).
- Regenerar: `node scripts/qa/creative-polish-capture.mjs http://127.0.0.1:4330` sobre el build estático servido localmente.
- Prototipo, capturas previas y vídeos de la fase anterior: sin cambios en `docs/design/`.

## 12. Ajuste final del hero (arco principal)

- **Cambio:** se retiró la captura ampliada del reporte de Marfen (y su etiqueta) del arco principal, en desktop y móvil. En su lugar, `src/components/studio/hero-arches.astro` dibuja en SVG, sobre el verde bosque, cuatro arcos concéntricos con sus nodos de conexión, cables diagonales entre los arranques, un travesaño y un hilo vertical que une los vértices, con el arco interior macizo en verde. Representa construir, integrar y evolucionar un sistema, sin capturas, código, terminales, partículas ni gradientes. Sin dependencias nuevas.
- **Movimiento:** los trazados se dibujan en escalonado (`stroke-dashoffset`, 900 ms de retraso más 140 ms por trazo), los nodos aparecen con un pequeño *pop* y dos puntos recorren los arcos de forma continua. Se conservaron la profundidad (parallax) y la entrada coordinada de los tres arcos. Con *reduced motion* el dibujo queda estático y completo y los puntos móviles se ocultan; sin JavaScript el dibujo se anima igual (es solo CSS y decorativo).
- **Solicitudes:** el hero ya no tiene ninguna imagen (`.hero img` = 0). `marfen-report-1440.webp` se sigue pidiendo después, solo para la sección de Marfen. Se eliminó el CSS del recorte (`.crop`, `ar-zoom`).
- **Verificación (hero ES y EN, 320/390/768/1440 px, Chromium, Firefox y WebKit de Playwright):** sin overflow horizontal; con *text spacing* (WCAG 1.4.12) **ningún texto queda fuera de `hero`, de los botones ni del pie** (medido con rangos de texto reales; los avisos anteriores eran falsos positivos de elementos decorativos); *reduced motion*: 0 animaciones en el hero y dibujo visible; sin JS: titular y dibujo presentes.
- **Rendimiento de la entrada** (CPU 4×, 4 corridas con y sin la animación SVG): sin diferencia sistemática; el ruido de carga y los long tasks de arranque dominan, así que la animación de trazos no es el cuello de botella. Medición ruidosa (máquina compartida).
- **Pruebas:** `pnpm check` 0 errores; 92 unitarias; 38 E2E; `build` y `verify:seo` correctos.
- **Entregables:** `docs/reports/creative-polish-captures/hero-final/` (`hero-es-desktop.png`, `hero-en-desktop.png`, `hero-es-movil.png`, `hero-en-movil.png`; el resto del juego de capturas se regeneró con el hero nuevo) y la grabación `docs/reports/creative-polish-videos/hero-entrada-es.webm` (ignorada por Git).
