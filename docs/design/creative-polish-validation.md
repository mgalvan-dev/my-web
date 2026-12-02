# Validación de accesibilidad y rendimiento — prototipo «pulido creativo»

**Fecha:** 2 de diciembre de 2026 · **Alcance:** `docs/design/prototypes/creative-polish/` (home bilingüe ES/EN) · **Método:** Chromium 143 real vía Playwright 1.61.1 (no análisis estático de HTML), servidor local `http://127.0.0.1:8099`, 3 corridas por métrica de laboratorio y mediana.

**Archivos evaluados:** `index.html`, `creative.css`, `creative.js`. **No se modificó el prototipo.** Los scripts de medición fueron temporales (`.qa-tmp-*.mjs`) y se eliminaron al terminar.

**Entorno:** Linux, Chromium headless, viewport 320/390/768/1024/1440 de ancho, DPR 1 (salvo la corrida móvil de laboratorio, 412×823 @1.75). El servidor es `http.server` local: **no representa producción** (sin CDN, sin compresión negociada, sin HTTP/2, sin caché). Las fuentes Geist se sirven desde `node_modules/@fontsource/geist-sans` (2 archivos woff2, 400 y 700).

**Límites de esta validación**

- Nombres accesibles verificados con el árbol de accesibilidad de Chromium (`ariaSnapshot`), **no con un lector de pantalla real** (NVDA/VoiceOver). No se probó modo de alto contraste del SO, zoom 200 % ni el criterio 1.4.12 (text-spacing).
- Contraste calculado por composición de `background-color` de la cadena de ancestros. Dos casos con pseudo-elementos/imágenes de fondo se resolvieron a mano (ver §4). No se muestreó píxel a píxel.
- Safari/iOS y Firefox no se probaron. El capítulo sticky depende de `position:sticky` + `overflow-x:clip` + `clip-path`; verificado solo en Chromium.
- Rendimiento de laboratorio con throttling sintético (red 1.6 Mbps / 150 ms / CPU 4×), no con red móvil real.

---

## 1. Veredicto

El prototipo está **sólido en accesibilidad estructural**: un solo `h1`, jerarquía de encabezados sin saltos, `lang` correcto en ambos idiomas, 0 controles sin nombre accesible, 0 targets táctiles por debajo de 24 px, foco visible en el 100 % de los 40/33 stops de teclado, menú móvil y acordeón de servicios operables con teclado, y `prefers-reduced-motion: reduce` implementado de forma completa (0 animaciones, 0 contenido oculto).

Los defectos encontrados son **acotados y no bloqueantes**: un desborde horizontal de 9 px en 320 px en español, un texto pequeño por debajo de 4.5:1, una colisión de layout solo sin JavaScript, y peso de imágenes/costo de pintado que explican el jank bajo CPU lenta.

| Área | Resultado |
|---|---|
| Overflow horizontal | 9 de 10 combinaciones: 0 px. **320 px ES: +9 px** |
| Errores de consola / `pageerror` / requests fallidos | 0 / 0 / 0 en todas las combinaciones |
| Imágenes rotas tras scroll completo | 0 (4/4 con `naturalWidth > 0`) |
| `h1` únicos / saltos de encabezado | 1 / 0 en todas |
| Controles sin nombre accesible | 0 de 38 (1440) y 0 de 36 (390) |
| `lang` del documento | `es` / `en` según `?lang`, y `hreflang` del switcher correcto |
| Targets interactivos < 24 px | 0 (excluyendo enlaces en texto corrido; no hubo ninguno) |
| Foco visible (teclado) | 40/40 y 33/33 stops con `outline: 3px solid` |
| Contraste AA | 1 fallo real (`.svc__n`, 4.24:1) |
| Reduced motion | Pasa completo |
| Sin JavaScript | Contenido completo visible; 1 defecto de layout móvil |

---

## 2. Anchos, overflow y estructura (ES / EN)

Scroll completo hasta el pie (para disparar `loading="lazy"` y revelados) y vuelta al tope, 1.3 s de asentamiento.

| Ancho | ES `scrollWidth` | EN `scrollWidth` | Overflow | Consola | Imgs rotas | `h1` | Saltos de encabezado | `lang` | Sin nombre | < 24 px |
|---|---|---|---|---|---|---|---|---|---|---|
| 320 | **329** | 320 | **+9 px (ES)** | 0 | 0 | 1 | 0 | `es`/`en` | 0 | 0 |
| 390 | 390 | 390 | 0 | 0 | 0 | 1 | 0 | `es`/`en` | 0 de 36 | 0 |
| 768 | 768 | 768 | 0 | 0 | 0 | 1 | 0 | `es`/`en` | 0 | 0 |
| 1024 | 1024 | 1024 | 0 | 0 | 0 | 1 | 0 | `es`/`en` | 0 | 0 |
| 1440 | 1440 | 1440 | 0 | 0 | 0 | 1 | 0 | `es`/`en` | 0 de 38 | 0 |

**Jerarquía de encabezados (1440 ES):** `h1` hero → `h2` Nuestro trabajo → `h3` Marfen → `h2` Soluciones → `h2` Primero entendemos → `h3` ×4 (Entender/Definir/Construir/Evolucionar) → `h2` Ingeniería con mirada de producto → `h2` Construyamos algo juntos → `h3` Estudio / Conectemos. Sin saltos; los `h3` del pie quedan dentro de `contentinfo`, no compiten con el `h2` de contacto.

**Árbol de accesibilidad real (1440 ES, extracto):** `banner` con `link "mgalvan.dev"`, `navigation "Principal"`, `main`, `list "Capturas de Marfen"` con 3 `button` nombrados, 4 `button` de servicio con `[expanded]` en el activo, `contentinfo "Pie"`. Formulario: `textbox "Nombre"`, `textbox "Correo electrónico"`, `textbox "Empresa(opcional)"`, `combobox "Servicio de interés(opcional)"`, `textbox "¿Qué necesitás resolver?"`, `button "Enviar consulta" [disabled]`. **Ningún rol interactivo sin nombre.**

**Estado `details`:** cerrado por debajo de 760 px (`menuOpen: false`), abierto de 768 px en adelante (`true`), con `summary` oculto por CSS en desktop. Correcto.

**Imágenes:** tras el scroll, `marfen-pos`, `marfen-inventory`, `marfen-report` a 2880×1800/2114 y `founder-400` (seleccionado por `srcset` en móvil) con `naturalWidth > 0`. Sin roturas ni 404.

---

## 3. Teclado

Recorrido con `Tab` desde `document.body`, 450 ms de asentamiento por stop, midiendo `:focus-visible`, `outline`/`box-shadow` computados y posición final.

| | 1440 × 900 | 390 × 844 |
|---|---|---|
| Stops totales | **40** | **33** |
| Primer stop | `a.skip` «Saltar al contenido» | `a.skip` «Saltar al contenido» |
| Con indicador de foco visible | **40/40** (`outline: solid 3px`, verde oscuro sobre claro: 6.65:1; `--mist` sobre las secciones oscuras) | **33/33** |
| Stops fuera del viewport tras asentar | 0 | 0 |
| Recorrido completo sin trampas | Sí (termina en el último link del pie y sale del documento) | Sí |

Nota de método: con `scroll-behavior:smooth`, a los 450 ms un stop (primer `.svc__btn` en 1440) todavía estaba en tránsito; remedido a 1.4 s quedó en `top: 409`, dentro de 900. No es un defecto.

**Menú móvil (`<details class="menu">`, 390 px)**

| Acción | Resultado |
|---|---|
| `Tab` ×3 hasta `summary` | foco en `summary`, outline 3 px visible |
| `Enter` | `details.open = true`; panel 220×260 en `right: 370` (dentro de 390) |
| `Tab` | foco en el primer link («Trabajo»), visible |
| `Escape` (desde el `summary`) | `open = false`, foco vuelve a `summary` |
| `Escape` (desde un link del panel) | `open = false`, foco vuelve a `summary` |
| Reabrir + `Tab` ×2 | foco en «Servicios» |

**Servicios (panel interactivo)**

| Acción | `aria-expanded` | `.is-active` | Panel |
|---|---|---|---|
| Estado inicial | `true,false,false,false` | fila 01 | `display:block`, 460×659, `gap` 40 px respecto del botón (sin solape) |
| `focus` fila 02 | `false,true,false,false` | fila 02 | se abre al enfocar |
| `Enter` fila 02 | se mantiene | fila 02 | — |
| `Espacio` fila 03 | `false,false,true,false` | fila 03 | — |
| `Enter` fila 03 (repetido) | se mantiene | fila 03 | — |
| `hover` fila 04 (1440) | `...,true` | fila 04 | activa al puntero; no se revierte al salir (por diseño) |
| Tap fila 02 (390) | `false,true,false,false` | fila 02 | panel 350 px de ancho a ancho completo |

Los enlaces «Consultar» de paneles cerrados están en `display:none`, por lo que no entran al orden de tabulación: correcto. El botón «Enviar consulta» está `disabled` y por eso no es focusable: esperado.

**Capítulo Marfen (sticky por pasos, 1440):** `stage-on` activo, track de 3060 px, `stickyTop: 0` durante todo el recorrido. Los pasos avanzan en 1/3 y 2/3 del track (`aria-current` 1 → 2 → 3), las capturas se acumulan (`is-on`), el lente cambia de capa y `--wp` sigue al scroll (0.03 → 0.98). A 1024×900 sigue activo; a 1440×520 y a 768 no se activa (modo apilado), como especifica el diseño.

---

## 4. Contraste (WCAG 2.2, 1.4.3)

Texto visible con nodos de texto propios; se excluyó `aria-hidden="true"` (wordmark del pie, flechas decorativas, `.mark`) y el texto en estado `opacity:0` (revelados aún no disparados). 106–109 elementos de texto medidos por viewport. Umbral 4.5:1 (normal) / 3:1 (≥24 px o ≥18.66 px bold).

| Selector | Texto | Color / fondo efectivo | Tamaño · peso | Ratio | Mínimo | Estado |
|---|---|---|---|---|---|---|
| `.svc__row:not(.is-active) .svc__n` | «02» «03» «04» | `#6c776e` sobre `#f6f4ee` | 12 px · 700 | **4.24** | 4.5 | **Falla** |

Resto del texto: mínimo 6.11:1 (párrafos `--muted` sobre `--paper2`), y 6.6–9.4:1 en las secciones oscuras (`#b9c9b8`, `#c9d6c8`, `#d4e2d3` sobre `#15231b`). Sin fallos en 1440 ni en 390.

**Casos que requirieron revisión manual (no son fallos, se documentan para evitar falsos positivos):**

- `.arc b` («01»–«04» del proceso) da 1.19:1 si se compara blanco contra `--paper2`, porque el fondo real es el pseudo-elemento `.arc::before` (`--green #557c60`) que sube al entrar en vista. **Blanco sobre `#557c60` = 4.73:1** → pasa AA para 13 px bold. Depende de que la animación de entrada se complete; con `prefers-reduced-motion` el `.arc::before` no se anima pero tampoco se aplica `transform:translateY(100%)`, así que el arco queda relleno y el texto blanco igualmente sobre verde.
- `.svc__t` inactivo: mismo `#6c776e` a 32 px (390) / 60.5 px (1440) → 4.24:1, pero **es texto grande**: cumple AA (3:1). Queda por debajo de AAA (4.5) y del umbral de `4.5` si en el futuro baja el tamaño.
- Botón «Enviar consulta»: `opacity:.8` + `disabled`; WCAG exime componentes inactivos. Con la composición real mide ≈10.2:1, así que no hay problema aunque se lo evalúe.

---

## 5. `prefers-reduced-motion: reduce`

Emulado con `reducedMotion: "reduce"`, medición a los 1.5 s y otra tras scroll completo.

| Comprobación | 1440 × 900 | 390 × 844 |
|---|---|---|
| `[data-reveal]` ocultos (`opacity != 1` o `transform != none`) | **0 de 15** | 0 |
| Palabras `.w > span` con `transform != none` | **0 de 26** | 0 |
| `document.getAnimations().length` | **0** | **0** |
| Animaciones infinitas decorativas | ninguna (la `pulse` del `.status` está dentro de `@media (prefers-reduced-motion: no-preference)`) | — |
| `.work.stage-on` | **false** | false |
| `.steps` | `display:none` | `display:none` |
| Capturas de Marfen | 3 visibles, apiladas, `clip-path: none`, alto 573/667/573 px, `naturalWidth 2880` | 3 visibles, 262/302/262 px |
| `clip-path: inset(...)` en cualquier elemento | **0** | 0 |
| `scroll-behavior` | `auto` | auto |

El capítulo Marfen queda en modo apilado como se pide. Pasa completo.

---

## 6. Sin JavaScript

Contexto `javaScriptEnabled: false`, scroll por rueda (16×700 px) para cargar `loading="lazy"`, medición al final.

| Contenido | Estado | Evidencia |
|---|---|---|
| `h1` | Presente y visible | «Construimos software para hacer crecer negocios.», 1 solo, 264 px de alto |
| 4 descripciones de servicios | Presentes y visibles | `#d0`–`#d3` en `display:block`, 391/417/391/417 px de alto (regla `html:not(.js) .svc__d`) |
| Sección fundador | Presente | `h2`, párrafo (134 px), retrato 587 px, `alt="Marco Galván"` |
| Contacto | Presente | `h2`, párrafo, formulario 594 px, botón «Enviar consulta» `disabled` |
| Imágenes | Cargadas | 4/4 con `naturalWidth > 0` |
| Texto oculto por `opacity:0` / `clip-path` | Ninguno relevante | solo `SPAN.step__c` (descripciones del acordeón, dentro de `.steps` que está `display:none`) |
| `lang` / título | `es` / «mgalvan.dev — Pulido creativo (prototipo)» | — |
| Overflow horizontal | 0 a 1440 y 390 | — |

**Lo que falta sin JS (esperado y aceptable):**

- No hay traducción: el HTML está en español y el switcher muestra «EN» con `href="?lang=en"`. Sin JS, el contenido en inglés no existe (no es un fallo del prototipo, es su modelo).
- Los arcos del proceso no se rellenan (`color` de `b` = `--ink`, sin `.is-in`); es decoración.
- No hay revelados ni hero animado; todo queda visible de entrada (correcto).
- **Defecto real:** a 390 px, `<details class="menu" open>` arranca abierto y su panel absoluto (220×260, `top:70`) se superpone al `h1` del hero (`top:147`). El `summary` sigue siendo operable (abre/cierra nativo), pero la primera pantalla queda tapada. Ver D3.

---

## 7. Rendimiento de laboratorio (home ES, mediana de 3)

Réplica de `scripts/qa/lab-metrics.mjs`: `Network.setCacheDisabled`, `emulateNetworkConditions` (1.6 Mbps ↓ / 750 kbps ↑ / 150 ms), `Emulation.setCPUThrottlingRate 4`, LCP/CLS/longtask por `PerformanceObserver` con `buffered`, lectura a los 1.5 s del `load`.

| Métrica | Desktop 1440×900 | Móvil 412×823 @1.75 |
|---|---|---|
| FCP | **1412 ms** (856–1724) | **1016 ms** (968–1168) |
| LCP | **1412 ms** (856–3556) | **1016 ms** (968–1168) |
| CLS | **0.001** (0–0.001) | **0** |
| TBT | **225 ms** (204–262) | **108 ms** (107–189) |
| `load` | 3421 ms | 3316 ms |
| Bytes transferidos | **566 KB** | **566 KB** |
| Requests | **11** | **10** |
| Long tasks en la ventana | 4 | 5 |
| Elemento LCP (medido aparte) | `H1` (732 ms en una corrida instrumentada) | `H1` (604 ms) |

**Desglose de bytes (igual en ambos perfiles una vez estabilizado):** 3 WebP de Marfen **451 KB** (115 + 155 + 171 KB), 2 woff2 **69 KB** (400 y 700), CSS 22 KB, JS 16 KB, SVG 1 KB.

**Advertencias de medición:**

- La primera corrida móvil leyó 124 KB / 7 requests porque, a 1.6 Mbps, las 3 capturas (451 KB) todavía estaban en vuelo a los 1.5 s. Con 6 s de ventana el total estabiliza en **566 KB / 10 requests** en ambos perfiles. Se reporta la mediana de la ventana estándar y el total estabilizado por separado.
- Una corrida desktop dio LCP 3556 ms (vs. 856–1412 en las otras dos). La instrumentación por elemento muestra `H1` como LCP en la corrida lenta; la varianza se explica por contención de ancho de banda con las 3 capturas `eager` y las fuentes. La mediana (1412 ms) es la cifra a usar, pero la dispersión es real.
- Servidor local sin compresión ni CDN; fuentes desde `node_modules`. Los números **no** son representativos de producción, sí comparables entre iteraciones del prototipo.

---

## 8. Scroll continuo y jank (1440×900, 6 s)

Scroll programático lineal de 0 a 7784 px en 6000 ms dentro de un `requestAnimationFrame`; `PerformanceObserver('longtask')` + deltas de rAF.

| | Corrida 1 | Corrida 2 | CPU 4× (1) | CPU 4× (2) |
|---|---|---|---|---|
| Frames / FPS medio | 321 / **53** | 346 / **58** | 186 / **31** | 166 / **27** |
| Delta p50 / p95 | 17 / **33 ms** | 17 / **17 ms** | 17 / **67 ms** | 33 / **83 ms** |
| Delta máximo | 167 ms | 67 ms | **250 ms** | 133 ms |
| Frames > 32 ms | 28 | 13 | **90** | **109** |
| Frames > 50 ms | 3 | 1 | 26 | 27 |
| Long tasks (> 50 ms) | 1 (58 ms) | 0 | **19** | **23** |
| TBT del tramo | 58 ms | 0 ms | **1458 ms** | **1534 ms** |
| Tarea más larga | 58 ms | — | **185 ms** | 118 ms |

**Lectura:** en una máquina sin throttling el scroll va a 53–58 fps con p95 ≤ 33 ms: aceptable, con un pico aislado de 167 ms al inicio (primer revelado + decodificación de imágenes). Con CPU 4× el tramo cae a 27–31 fps y acumula ~1.5 s de long tasks en 6 s. El costo se concentra en el capítulo sticky: `frame()` llama a `track.getBoundingClientRect()` en **cada** frame de scroll (lectura que fuerza layout, `creative.js:248-249`), y cada cambio de paso dispara transiciones de `clip-path` en 3 figuras + opacidad del lente (`creative.css:123-128`), propiedades que no se componen en GPU y repintan. No hay `content-visibility` en las secciones bajo el pliegue.

---

## 9. Defectos

### D1 · Media · Overflow horizontal a 320 px en español

- **Selector:** `.svc__btn` (grid `48px 1fr 44px`) · elemento que desborda: `li.svc__row:nth-of-type(3) > button.svc__btn > span.svc__a`
- **Medición:** `documentElement.scrollWidth = 329` con `innerWidth = 320` (+9 px). Solo ES; EN da 320. Reproducible en estado estable (con Geist cargada y sin ella).
- **Causa:** el `1fr` no puede bajar del `min-content` de `.svc__t` («Automatización e integraciones» a 32 px); la grilla crece y empuja la flecha decorativa a `right: 329`.
- **Impacto:** `body { overflow-x: clip }` impide el scroll horizontal, así que **no se pierde texto**; se recorta la flecha (`aria-hidden`) de la fila activa y la grilla queda al límite. Con un label más largo o traducciones futuras, el corte afectaría contenido.
- **Reproducción:** viewport 320×844 → `?lang=es` → `document.documentElement.scrollWidth` (329) vs `innerWidth` (320).
- **Recomendación:** `grid-template-columns: 48px minmax(0,1fr) 44px` y permitir corte del título (`overflow-wrap: anywhere` o bajar el `clamp()` mínimo de `.svc__t` por debajo de 360 px).
- **Observación adicional:** en una corrida durante el intercambio de fuente el documento midió 349 px (+29) con el bloque de contacto a 327 px de ancho; no se pudo reproducir de forma determinista. 320 px es un ancho frágil para este layout: conviene fijar un test de regresión ahí.

### D2 · Media · Contraste insuficiente en la numeración de servicios inactivos

- **Selector:** `.svc__row:not(.is-active) .svc__n` (los «02», «03», «04»)
- **Medición:** `#6c776e` sobre `#f6f4ee` = **4.24:1**; 12 px / 700 → mínimo 4.5:1. Se repite en 1440 y 390.
- **Impacto:** WCAG 2.2 AA 1.4.3. Es el único fallo de contraste del prototipo.
- **Reproducción:** 1440 → sección Servicios, filas 02–04 → inspeccionar `color` computado de `.svc__n`.
- **Recomendación:** llevar el token de `.svc__btn` a `#5f6a61` (5.13:1) o `#5b665d` (5.45:1), o pintar `.svc__n` con `--ink`. Eso además sube `.svc__t` inactivo (hoy 4.24) por encima de 4.5 sin cambiar el diseño.

### D3 · Baja · El menú móvil tapa el hero cuando no hay JavaScript

- **Selector:** `details.menu[open] > .menu__links` (regla `@media(max-width:760px)`)
- **Medición (390×844, `javaScriptEnabled:false`):** panel de 220×260 en `top:70`, `right:370`; el `h1` del hero empieza en `top:147` → solape de ~183 px. `summary` visible y operable.
- **Causa:** el HTML trae `open` fijo y es el JS (`syncMenu()`) el que lo cierra en móvil.
- **Impacto:** solo sin JS (o si `creative.js` falla). La navegación sigue funcionando; se tapa el titular de la primera pantalla.
- **Reproducción:** deshabilitar JS a 390 px, cargar la home, mirar el primer viewport.
- **Recomendación:** quitar `open` del HTML y abrirlo por CSS en desktop (`@media(min-width:761px){ .menu[open] }` no aplica: usar `details.menu` con `display:contents` ya resuelve el desktop) o añadir `@media(max-width:760px){ .menu[open] > .menu__links{ display:none } }` dentro de un `<noscript>`.

### D4 · Baja · 451 KB de capturas se descargan en el primer paint y se sirven sobredimensionadas

- **Selector:** `#shots img` (3 WebP) · `creative.js:274` (`img.loading = "eager"` para las 3)
- **Medición:** 115 + 155 + 171 = **451 KB** solicitados a los ~128 ms, cuando las figuras 2 y 3 están muy por debajo del pliegue; el slot mide 868 px de ancho (desktop) y se sirve un archivo de 2880 px. En la corrida móvil de laboratorio, las imágenes aún estaban en vuelo a los 1.5 s y una corrida desktop registró LCP 3556 ms por contención.
- **Impacto:** compite con las 2 fuentes (69 KB) y el CSS en el camino crítico; en 1.6 Mbps explica la dispersión de LCP.
- **Reproducción:** 1440 → DevTools Network (o `performance.getEntriesByType('resource')`) → ver los 3 `.webp` iniciando antes de 150 ms; comparar `naturalWidth` 2880 vs `clientWidth` 868.
- **Recomendación:** dejar `loading="lazy"` en las figuras 2–3 (solo la primera necesita estar lista para el lente) o `fetchpriority="high"` únicamente en la que alimenta el crop del hero; agregar `srcset`/`sizes` (o exportar 1600 px) para no servir 2880 px a un slot de 868.

### D5 · Baja · Caída a 27–31 fps y 1.5 s de long tasks al scrollear con CPU 4×

- **Selector:** `.work__track` / `.stage` / `.shot` / `.lens` · `creative.js:248-249` (`getBoundingClientRect()` por frame)
- **Medición:** ver §8. Sin throttling 53–58 fps (p95 17–33 ms); con CPU 4× 27–31 fps, p95 67–83 ms, 90–109 frames > 32 ms y 1458–1534 ms de long tasks en 6 s.
- **Impacto:** solo en hardware lento; es el tramo más caro de la página.
- **Reproducción:** 1440 → `Emulation.setCPUThrottlingRate 4` → scroll continuo 6 s con `PerformanceObserver('longtask')`.
- **Recomendación:** cachear los rects del track (leerlos en `resize`/`IntersectionObserver`, no en cada scroll), mover el cálculo de `--wp` a un `requestAnimationFrame` ya existente sin lecturas de layout, y considerar `content-visibility:auto` en las secciones bajo el pliegue. Si se puede, reemplazar el `clip-path` de las capturas por `transform: translateY()` + `overflow:hidden` (componible).

### D6 · Informativa · Nombres accesibles con paréntesis pegados

`textbox "Empresa(opcional)"` y `combobox "Servicio de interés(opcional)"`: el `<em>(opcional)</em>` no tiene espacio antes. No incumple, pero se lee mal en un lector de pantalla. Se resuelve con un espacio en el markup o con `aria-label` explícito.

### D7 · Informativa · `.svc__t` inactivo en el límite

4.24:1 a 32/60.5 px: cumple AA por tamaño grande, pero queda por debajo de 4.5 y de AAA. El ajuste de D2 lo corrige sin costo.

---

## 10. Lo que se verificó y pasa (para no volver a revisarlo)

- Foco visible uniforme (`:focus-visible` 3 px) en todos los stops, incluidos los del capítulo oscuro (color `--mist`) y el skip link, que aparece a `top:12px` al enfocarse.
- Sin trampas de teclado, sin `tabindex` positivos, sin controles duplicados en el orden.
- `Esc` cierra el menú móvil desde el `summary` y desde un link, devolviendo el foco al `summary`.
- Acordeón de servicios: `focus` activa la fila y actualiza `aria-expanded`/`aria-controls`; `Enter` y `Espacio` mantienen el estado; el panel abierto no solapa el botón (40 px de separación en desktop).
- Sticky del capítulo Marfen: avanza 1→2→3 en los tercios del track, acumula capturas y sincroniza el lente; se desactiva a <1000 px de ancho o <560 px de alto, y con `reduce`.
- Reduced motion completo (0 animaciones, 0 contenido oculto, 3 capturas apiladas).
- Sin JS: todo el contenido comercial (h1, 4 servicios, fundador, contacto, formulario) presente y visible; solo falta lo esperable (traducción y arcos).
- 0 errores de consola, 0 `pageerror`, 0 requests fallidos, 0 imágenes rotas en las 10 combinaciones ancho × idioma.
