# Plan de implementación — Pulido creativo «Arcos»

**Rama:** `develop` · **Autorización:** dirección «Arcos» aprobada como identidad visual y sistema de motion definitivos · **Restricciones:** sin despliegue, sin merge a `main`, sin push hasta revisar los resultados locales, sin tocar Marfen, sin nuevas exploraciones.

Fuentes de verdad: `docs/design/creative-polish-{audit,direction,validation}.md` y el prototipo `docs/design/prototypes/creative-polish/`.

## Tareas

| ID | Tarea | Responsable | Depende de | Criterio de aceptación | Estado |
|---|---|---|---|---|---|
| T1 | Variantes de imagen `720/1440` (POS, inventario, reporte) y `390` (móvil) | Principal | — | Archivos en `public/studio/`; originales intactos | Completado |
| T2 | Tokens de motion centralizados (`src/styles/motion.css`) y sistema Arcos (`src/styles/arcos.css`) | Principal | T1 | Tokens definidos una sola vez; sin `--ease-*` duplicados | Completado |
| T3 | Home: header con `<details>`, hero con tres arcos, capítulo Marfen sticky, servicios, enfoque, fundador, FAQ, contacto y pie | Principal | T2 | Anclas históricas, copy aprobado, preselección de servicio, analítica sin cambios | Completado |
| T4 | Hero: más presencia de arcos, entrada por CSS (sin esperar a JS), móvil con arcos bajo el CTA | Principal | T3 | CTA visible en la primera pantalla a 390×844; sin loader | Completado |
| T5 | Marfen: track sticky 250 vh, enlace «Continuar a servicios», teléfono solo en el paso 1, imagen de apoyo atenuada, lupa por CSS (sin lecturas de layout) | Principal | T3 | 230–260 vh; scroll nativo; enlaces al caso y al producto; aviso de datos sintéticos | Completado |
| T6 | Servicios: SVG específicos por servicio (ventana con cursor, dovelas, nodos con pulso, árbol de decisión) | Principal | T3 | Movimiento propio por servicio; contenido sin JS; teclado y táctil | Completado |
| T7 | Enfoque como puente continuo de cuatro tramos | Principal | T3 | Deck continuo, pasos Entender/Definir/Construir/Evolucionar | Completado |
| T8 | Fundador con copy aprobado ES/EN; FAQ discreta recuperada | Principal | T3 | Texto exacto; `<details>` nativos; sin preguntas nuevas | Completado |
| T9 | Contacto y pie con wordmark monumental sobre el componente productivo | Principal | T3 | Formulario, validaciones, protecciones, idempotencia y `method="post"` intactos | Completado |
| T10 | Caso Marfen ES/EN con la gramática Arcos y `view-transition` nativa | Principal | T2 | Nombres de transición solo si el elemento es visible; navegación independiente de la transición; `prefers-reduced-motion` respetado | Completado |
| T11 | Motion en JS nativo (`src/scripts/motion.ts`): un `scroll` pasivo con `rAF`, `IntersectionObserver`, escrituras solo de `transform`, limpieza con `AbortController` | Principal | T3 | Sin GSAP; sin scroll hijacking; sin lecturas de layout por frame | Completado |
| T12 | Staging: `X-Robots-Tag` por host en `vercel.json` y `noindex` en builds `preview` | Principal | — | Producción sigue indexable; PDFs de CV conservan su cabecera | Completado (verificación HTTP real pendiente del despliegue) |
| T13 | Pruebas actualizadas y nuevas | Principal | T3–T12 | Sin eliminar cobertura; contraste AA en 4 rutas × 5 anchos | Completado |
| T14 | Medición de rendimiento con CPU 4× frente a la línea base | Subagente PERF (falló por límite de uso); ejecutado por el principal | T11 | Resultados en el informe final, sección 4 | Completado |
| T15 | Validación responsive, accesibilidad y multinavegador (Chromium, Firefox, WebKit) | Principal con `scripts/qa/cross-browser.mjs` (el subagente QA no se lanzó por el límite de uso) | T14 | Informe final, secciones 5 y 6 | Completado |
| T16 | Capturas finales de la app Astro y grabación representativa | Principal | T15 | Capturas ES/EN desktop, ES móvil, caso desktop/móvil, hero, Marfen, servicios, contacto | Completado |
| T17 | Informe final `docs/reports/creative-polish-implementation.md` | Principal | T14–T16 | Todas las secciones solicitadas | Completado |

## Contratos de archivos (sin modificaciones concurrentes)

| Actor | Puede escribir |
|---|---|
| Principal | `src/**`, `public/studio/**`, `scripts/**`, `vercel.json`, `.gitignore`, `docs/plans/creative-polish-implementation.md`, `docs/reports/creative-polish-*` |
| Subagente PERF | Solo `docs/plans/creative-polish-execution/PERF.md` y temporales en el scratchpad (no llegó a escribirlo) |
| Subagente QA | No lanzado |

Concurrencia máxima: dos subagentes. Las mediciones de rendimiento se ejecutan sin otro trabajo que consuma CPU.

## Checkpoints

| # | Momento | Resultado |
|---|---|---|
| C1 | Port completo (T1–T12) | `pnpm check` 0 errores; `pnpm build` correcto; 92 pruebas unitarias aprobadas |
| C2 | E2E tras la migración | 38/38 aprobadas (incluye contraste AA a 320, 390, 768, 1024 y 1440 px en las cuatro rutas) |
| C3 | Revisión visual de la app real (ES/EN, desktop y móvil) | Corregido: botón de envío sin estilo (reset global), imagen de apoyo visible en el apilado móvil, jerarquía de títulos de servicios |
| C4 | Descargas de imágenes tras la carga inicial | Corregido: las variantes 2880 ya no se piden al cargar; precarga del capítulo solo al acercarse al track |
| C5 | Mediciones | Scroll con CPU 4×: 59 FPS (implementado) frente a 22 (prototipo), 0 long tasks frente a 32; con carga ajena el implementado bajó a ~43 FPS |
| C6 | Multinavegador | Chromium 149, Firefox 151 y WebKit 26.5 (Playwright): 20/20 páginas sin overflow ni errores; WebKit de Playwright no equivale a Safari real |
| C7 | Cierre | `check` 0 errores; 92 unitarias; 38 E2E; `build`; `verify:seo`; capturas y grabación generadas |
