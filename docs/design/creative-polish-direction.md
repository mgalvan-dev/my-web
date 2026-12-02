# Pulido creativo — dirección de arte y motion

**Estado:** propuesta única para aprobación del fundador. No modifica la home implementada, no despliega y no toca Marfen. Diagnóstico y referencias en [creative-polish-audit.md](creative-polish-audit.md); validación técnica en [creative-polish-validation.md](creative-polish-validation.md).

**Prototipo navegable:** `docs/design/prototypes/creative-polish/` (HTML + CSS + JS sin dependencias). Ver [cómo verlo](#cómo-ver-el-prototipo).

## 1. Concepto: «Arcos» — la web como un puente

El isotipo Puente es una *m* de dos arcos. La implementación actual lo usa solo como logo; el concepto es **convertirlo en el lenguaje de toda la página**:

| Idea | Cómo se expresa |
|---|---|
| Un arco es un tramo (span) que une dos orillas: *de la necesidad al producto*. | El arco es la única forma decorativa permitida. Aparece como silueta, como máscara de imagen, como transición de sección y como gráfico de proceso. |
| Cada sección «se eleva» sobre la anterior como un nuevo tramo. | Los límites entre secciones son cúpulas (`border-radius` elíptico) que se superponen: marfil → bosque → marfil → verde pálido → bosque. No hay líneas rectas entre capítulos. |
| El producto es la prueba. | Capturas reales de Marfen a gran tamaño desde el primer scroll, con una «lupa» en arco que muestra el detalle legible de los píxeles reales. |

**Lo que se conserva:** marca mgalvan.dev, isotipo Puente, wordmark, Geist Sans, base verde/marfil/tinta, posicionamiento, Marfen como producto propio, fotografía del fundador, bilingüismo, formulario y su preselección.

**Lo que se descarta de la implementación actual:** cuadrícula de cuatro tarjetas iguales, etiquetas numeradas tipo `01 / WORK` repetidas, cabeceras «título enorme izquierda + párrafo pequeño derecha» idénticas en cada sección, órbita decorativa del hero, capturas diminutas en cajas de borde fino, filetes horizontales como único separador, ausencia total de movimiento.

## 2. Paleta, tipografía y espacio

Sin cambios de identidad; cambia el *reparto* del color:

| Token | Valor | Uso nuevo |
|---|---|---|
| `--paper` | `#f6f4ee` | Base editorial |
| `--paper2` | `#ebece4` | Enfoque |
| `--forest` | `#15231b` | Capítulo Marfen y pie (ahora con cúpula) |
| `--mist` | `#d9e7d9` | Arco del hero, panel de servicios, contacto |
| `--green` / `--green-d` | `#557c60` / `#365f42` | Isotipo, acento, hover de botones, foco |
| `--sage` | `#a9c6a6` | Acento sobre fondo oscuro |

**Tipografía:** Geist 400/600/700 (ya cargada). La personalidad viene de la **escala** y del **tracking** (`-.075em` en titulares), no de una segunda familia: titulares hasta 128 px, cuerpo 16–19 px, micro-etiquetas 12 px. Cada sección usa una *composición* distinta de titular (hero a tres líneas; «Marfen.» a 156 px como pieza gráfica; servicios como lista de 66 px; contacto a 108 px) en lugar de repetir el mismo bloque.

**Espacio:** gutter fluido `max(clamp(20px,5vw,56px), (100vw − 1320px)/2)`; el contenido de Marfen *sangra* hasta el borde derecho del viewport, y la lupa invade la columna de texto.

## 3. Composición por sección

### Header
Isotipo + wordmark, navegación de 4 ítems con subrayado que se dibuja al hover, CTA con flecha que se desplaza, selector de idioma. En móvil, menú `<details>` nativo (teclado + Escape). Hilo de progreso verde de 3 px fijo arriba (escala `scaleX` con el scroll).

### Hero
- **Titular** de tres líneas a 6,5 vw (hasta 112 px). Entrada palabra por palabra con máscara (cada palabra sube desde su línea, 60 ms de *stagger*).
- **Tres tramos de arco** alineados a la base, a la derecha: uno `mist` con el isotipo, uno `forest` con un **recorte real del reporte de Marfen** (cifras de demostración), uno de contorno doble. Se elevan en escalonado (clip-path, 250/420/590 ms).
- **Profundidad:** cada tramo tiene un coeficiente distinto de parallax de scroll (se «hunden» en el capítulo siguiente) y de puntero (±10 px, solo puntero fino).
- **Transición:** el capítulo oscuro entra con una cúpula que corta la parte inferior del hero.
- La propuesta de valor y los dos CTA siguen visibles en la primera pantalla; el contenido es texto real desde el primer fotograma (solo se traslada, nunca está en `opacity:0`).

### Marfen (capítulo oscuro)
- Encabezado «Nuestro trabajo.» + estado «Producto propio · En producción» con punto que late.
- **Composición con profundidad (actualizada con POS v2):** el punto de venta v2 es el protagonista al frente; en el paso 1 el **reporte** asoma detrás (desplazado y atenuado) y el **POS móvil real** se superpone abajo a la derecha con parallax inverso a la lupa. Las capturas conservan su proporción; inventario v2 entra en el paso 2 y en el caso de estudio.
- **Escenario *sticky*** de 100 vh dentro de un recorrido de 340 vh: el scroll nativo (sin secuestro) avanza tres pasos —Venta, Inventario, Reportes—. Cada captura **se revela con un *wipe* vertical** sobre la anterior (clip-path 1 s) y entra con un leve `scale(1.035 → 1)`.
- **Lupa en arco** (esquina inferior izquierda de la imagen, con parallax): muestra un detalle del mismo recurso al 2,5× de legibilidad —total de la venta, filas de existencias, cifras del reporte— calculado desde los píxeles originales (no hay interfaz inventada). Etiqueta fija «Detalle · datos de demostración».
- Lista de pasos navegable (botones con `aria-current`) que desplaza hasta cada paso; subtítulo de cada paso solo en el activo.
- Enlaces diferenciados: **caso de estudio** vs. **visitar marfen.com.ar**; aviso permanente de datos sintéticos.
- **Móvil / reduced-motion / sin JS:** las tres capturas se apilan con su descripción, sin *sticky*.

**Escalabilidad (futuros proyectos):** el capítulo es *una escena por proyecto*. Marfen conserva la escena completa; cuando exista un segundo caso publicable se añade debajo un **índice tipográfico** (patrón observado en Locomotive): nombre en display, filete, metadatos y vista previa al hover/foco, cada nombre un `<a>` real. Sirve para 2 o 40 proyectos sin rediseñar la home. Hasta entonces no se muestra ninguna fila vacía ni ficticia.

### Servicios
Lista editorial de cuatro titulares de hasta 66 px (no tarjetas). Hover, foco o clic activan la fila; **el contenido aparece en un panel en arco a la derecha** (no dentro de la fila: la lista no se mueve bajo el cursor). Cada servicio tiene su propio gráfico SVG que se *dibuja*:

| Servicio | Gráfico | Idea |
|---|---|---|
| Desarrollo web | Ventana de navegador que se traza | Presencia y contacto |
| Software a medida | Cuatro módulos que se ensamblan | Piezas a medida |
| Automatización e integraciones | Tres nodos con un pulso que recorre la conexión | Menos trabajo manual |
| IA aplicada | Árbol de decisión: camino convencional marcado, camino IA punteado | Refleja el principio «no recomendamos IA si una solución convencional es más adecuada» |

Los CTA «Consultar» preseleccionan el servicio en el formulario (ya funciona en el prototipo). En móvil, acordeón con el panel debajo del título. La continuidad (mantenimiento, infraestructura, evolución) y el principio de IA permanecen como nota transversal.

### Enfoque
Cuatro **tramos de puente**: semicírculos que se rellenan de verde en cascada (140 ms) sobre una cubierta continua; debajo, título y una línea por paso. Sustituye la línea segmentada con números.

### Fundador
Retrato a color en **marco de arco** (proporción original 1122 × 1402, sin recorte relevante) con un segundo arco de contorno que se dibuja detrás. Texto más humano y sin cronología: *«Detrás de mgalvan.dev hay una persona con nombre y apellido. Marco Galván dirige el estudio y combina ingeniería de software, arquitectura y desarrollo de producto para que cada solución tenga sentido para el negocio que la usa.»* (EN equivalente). **Propuesta editorial pendiente de aprobación;** solo usa afirmaciones ya aprobadas (dirige el estudio; ingeniería, arquitectura, producto). El texto aprobado anterior sigue disponible.

### Contacto y cierre
Titular a 108 px sobre verde pálido con cúpula superior; formulario completo en tarjeta marfil (campos, opcionales, selector de servicio con los seis valores, texto de privacidad simplificado). **En el prototipo no envía datos**; en producción se conserva el componente existente, su validación y protecciones. El **pie** es el cierre memorable: cúpula oscura y el wordmark `mgalvan.dev` monumental recortado en la base de la página, que sube al entrar.

## 4. Sistema de motion

### Principios
1. **El movimiento explica la forma:** todo lo que se mueve es un arco, una máscara o una imagen real; nada flota sin función.
2. **Contenido primero:** ningún texto crítico depende de JavaScript ni del movimiento para ser legible; el desplazamiento nativo nunca se modifica.
3. **Una entrada coordinada, el resto es feedback:** una coreografía en el hero y escenas con *scroll* en dos lugares (Marfen, enfoque). El resto son microinteracciones.
4. **Solo `transform`, `opacity` y `clip-path`.** Sin animar `width/height/top/left`.
5. **Reduced-motion = estado final inmediato**, no «menos animación»: se muestran todos los contenidos, sin parallax ni *sticky*.

### Tokens
| Token | Valor | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(.23,1,.32,1)` | Microinteracciones, hover, paneles |
| `--ease-expo` | `cubic-bezier(.16,1,.3,1)` | Revelado de texto y bloques |
| `--ease-io` | `cubic-bezier(.77,0,.175,1)` | Movimiento en pantalla: *wipes*, arcos |
| `--t-micro` | 160 ms | Flechas, subrayados |
| `--t-ui` | 320 ms | Paneles, estados activos |
| `--t-reveal` | 900 ms | Bloques de contenido |
| `--t-hero` | 1100 ms | Titular de hero |
| `--stagger` | 60 ms | Entre palabras; 140 ms entre arcos del enfoque |

### Catálogo
| Patrón | Técnica | Dónde |
|---|---|---|
| Revelado de palabras con máscara | `overflow:hidden` + `translateY(112%)→0`, `--i` por palabra | Titulares |
| Elevación de arco | `clip-path: inset(100% 0 0 0)→inset(0)` | Tramos del hero |
| *Wipe* de imagen | `clip-path` + `scale(1.035→1)` | Capturas de Marfen |
| Relleno de arco | `translateY(100%)→0` en `::before` | Enfoque |
| Dibujo de trazo | `stroke-dasharray` con `pathLength=1` | Gráficos de servicios |
| Pulso en conexión | `offset-path` + `offset-distance` | Automatización |
| Barrido de botón | `::before` con forma de cúpula que sube | CTA |
| Parallax | Variables CSS `--hp`, `--wp`, `--mx/--my` escritas por un único `requestAnimationFrame` | Hero, lupa |
| Progreso | `scaleX(var(--sp))` | Hilo superior |
| Transición entre páginas | `@view-transition { navigation: auto }` (CSS, sin JS) con el arco como morph compartido | **Propuesta para la implementación** (home → caso Marfen); no demostrada en el prototipo de una sola página |

### Comportamiento
- **Escritorio** (≥ 1000 px, puntero fino): todo lo anterior; hover activa filas de servicios y barrido de botones.
- **Táctil / móvil:** sin hover ni parallax de puntero; Marfen apilado; servicios en acordeón; entradas por `IntersectionObserver`.
- **Reduced-motion:** estado final inmediato; sin parallax, *sticky* ni pulsos; transiciones de 0,01 ms.
- **Sin JavaScript:** todo el contenido y las descripciones de servicios visibles; sin traducción dinámica (en producción el texto proviene del servidor).
- **Seguridad de renderizado:** a los 6 s sin que el script termine, la clase `rev-all` fuerza todo visible.

## 5. Justificación técnica

| Opción | Evaluación | Decisión |
|---|---|---|
| CSS transitions/animations | Compositor, cero JS, trivial en Astro | **Base** de todo |
| `IntersectionObserver` | Nativo, sin coste de scroll | **Revelados** |
| Un `scroll` listener con `rAF` | ~25 líneas, escribe 3 variables CSS | **Parallax y escena de Marfen** |
| Web Animations API | No necesaria: CSS cubre los casos | No usada |
| View Transitions (CSS) | Soportada en navegadores actuales; degrada sin efecto | **Recomendada** para home ↔ caso |
| GSAP + ScrollTrigger | Potente, pero ~30–70 KB gz y una dependencia nueva para efectos que ya funcionan con CSS + 1 rAF | **No** justificado ahora; reevaluar solo si se añaden escenas con *scrub* complejo (p. ej. línea de tiempo larga) |
| Lenis / scroll suave por JS | Reemplaza el scroll nativo | **Descartado** (scroll hijacking) |

En Astro se implementaría como componentes `.astro` con CSS Modules + un único script `motion.ts` (≈ 200 líneas) cargado solo en home/caso. Sin nuevas dependencias.

## 6. Cambios respecto de la implementación actual

| Área | Actual (staging) | Propuesta |
|---|---|---|
| Hero | Titular + órbita decorativa + botones | Titular con máscara + tres arcos con prueba de producto + entrada coordinada |
| Marfen | Tres capturas pequeñas en caja | Escenario *sticky* de 3 pasos, captura a sangre, lupa legible, wipes |
| Servicios | 4 tarjetas iguales con glifos pequeños | Lista editorial + panel en arco + gráfico específico animado |
| Enfoque | 4 columnas con números y línea | Puente de 4 tramos que se rellena |
| Fundador | Foto rectangular + texto | Marco de arco + arco de contorno + copy más humano |
| Contacto | Formulario sobre fondo verde | Titular monumental + formulario + pie con wordmark gigante |
| Transiciones de sección | Cortes rectos | Cúpulas que se superponen |
| Animaciones | 0 (`document.getAnimations()` = 0) | Sistema con tokens y fallback |

## 7. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Escena *sticky* de 340 vh alarga la home en escritorio | Es scroll nativo y saltable con el índice de pasos; en móvil se apila. Medir tasa de abandono tras el lanzamiento. |
| Capturas ilegibles a tamaño pequeño | La lupa lee píxeles originales (2880 px); el caso de estudio sigue con galería completa. |
| Cúpulas con `border-radius` elíptico y `overflow` | `overflow-x: clip` (no crea contenedor de scroll, no rompe *sticky*). Verificado sin overflow horizontal a 320–1440 px. |
| Copy del fundador nuevo | Solo afirmaciones aprobadas; versión anterior de reserva. Requiere aprobación editorial. |
| Aspecto «efectista» | Una coreografía de entrada y dos escenas con scroll; el resto es feedback. Sin cursor personalizado, sin loader, sin intro bloqueante. |
| Rendimiento (LCP/CLS) | Texto del hero sin `opacity:0`; imágenes con dimensiones; solo propiedades de compositor; ver validación. |
| Contraste del texto inactivo de servicios | `#6c776e` sobre `#f6f4ee` (≥ 4,3:1; tamaño ≥ 32 px). Verificado en la validación. |
| Prueba de similitud del isotipo | Sigue pendiente (búsqueda web no disponible); no relacionada con esta fase. |

## 8. Accesibilidad y rendimiento (resumen)

- HTML semántico; un `h1`; secciones con `aria-labelledby`; botones nativos con `aria-expanded` / `aria-current`; menú móvil con `<details>`; `lang` actualizado al cambiar de idioma.
- Foco visible 3 px (verde sobre claro, `#d9e7d9` sobre oscuro: 12,7:1).
- Imágenes con `alt` descriptivo y dimensiones; decorativos `aria-hidden`.
- Objetivos táctiles ≥ 44 px en navegación; nada depende del hover para el contenido (el foco activa igual).
- Sin cambios de layout por animación (solo compositor). Medidas de laboratorio y resultados de teclado, contraste, *reduced-motion* y sin JS: [creative-polish-validation.md](creative-polish-validation.md).

## 9. Qué falta para llevarlo a producción (tras aprobación)

1. Aprobar concepto, copy del fundador y alcance de movimiento.
2. Portar a componentes Astro (`studio/*`), conservando `contact-cta`, acciones, SEO y pruebas existentes; añadir `motion.ts`.
3. Actualizar pruebas de contrato (copy y estructura) y añadir E2E de *reduced-motion*, sin JS y *sticky*.
4. Caso de estudio `/work/marfen/` con la misma gramática de arcos y `view-transition`.
5. Optimizar capturas con `srcset` (versiones 1440/2880) para reducir peso móvil.
6. Verificar con Lighthouse/CrUX en staging; no desplegar sin aprobación independiente.

## Cómo ver el prototipo

```bash
cd /home/marco/dev/my-web
python3 -m http.server 8099 --bind 127.0.0.1
# ES: http://127.0.0.1:8099/docs/design/prototypes/creative-polish/index.html
# EN: http://127.0.0.1:8099/docs/design/prototypes/creative-polish/index.html?lang=en
```

Requiere `pnpm install` previo (usa las fuentes de `node_modules/@fontsource/geist-sans`) y los recursos de `public/studio/`. El formulario no envía datos. Capturas en `docs/design/creative-polish-captures/` y grabaciones en `docs/design/creative-polish-videos/`.

## Anexo — correcciones posteriores a la validación

Tras el informe [creative-polish-validation.md](creative-polish-validation.md) se aplicaron: contraste de numeración/filas inactivas de servicios (`#5c675e`, antes 4,24:1), fuente de servicios a 26 px bajo 480 px (overflow de 320 px en ES), menú sin JS sin tapar el hero, y medición de la escena sticky una sola vez por *resize* (en vez de `getBoundingClientRect` por frame) para reducir el jank bajo CPU 4×. Quedan abiertos, y son parte del trabajo de implementación: pesos de capturas (usar `srcset` 1440/2880), re-medición del scroll bajo CPU 4× y las pruebas no cubiertas (lector de pantalla real, zoom 200 %, Safari/Firefox). Las grabaciones (`prototipo-creativo.webm` ≈ 23 MB, `implementacion-actual.webm` ≈ 8 MB) se hicieron en Chromium headless a 1440 × 900 con el mismo guion de scroll; no se versionan en producción y pueden excluirse del repositorio si pesan demasiado.
