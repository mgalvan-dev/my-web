# Auditoría visual — por qué la web actual se siente genérica

**Fecha:** 2 de diciembre de 2026 · **Método:** Chromium real vía Playwright (1440 × 900 y 390 × 844), scroll por pasos y capturas; no se evaluó solo HTML. Medición programática con `document.getAnimations()`. **Sitios:** [dev.mgalvan.dev](https://dev.mgalvan.dev/) (home EN/ES y caso Marfen) y [Axus](https://axusanalytics.com/). **Capturas:** `docs/design/audit-captures/` (nombres `dev-*` y `axus-*`, `d` = desktop, `m` = móvil, `sN` = posición de scroll N). Referencias adicionales en `docs/design/audit-captures/refs/`.

Límites: Axus carga con una intro de ~10 s (se esperó antes de capturar); se capturaron fotogramas, no se analizó la coreografía frame a frame. Para las tres referencias adicionales, los vídeos no decodifican en Chromium headless: se juzgan tipografía, grilla y composición, no su movimiento.

## 1. Veredicto

La implementación cumple lo comercial y lo técnico, pero **no tiene una idea visual**: es una página limpia con la estructura estándar de «sitio de servicios para empresas» y **cero movimiento medible**.

| Medida (escritorio, tras carga) | mgalvan.dev (staging) | Axus |
|---|---|---|
| Animaciones activas (`document.getAnimations()`) | **0** (home EN/ES y caso) | 18 (desktop) / 45 (móvil) |
| Scripts en página | 8 (analytics, nav, formulario) | 13–21 |
| Longitud de la home | ~6.000 px | ~11.700 px |
| Tipografía | Geist (única) | Manrope (única) |

La longitud no es el problema; lo es que cada pantalla repite el mismo patrón.

## 2. Qué lo hace parecer generado por IA (con evidencia)

Cada punto cita una captura.

1. **Todas las secciones usan el mismo molde de cabecera:** etiqueta pequeña numerada arriba (`01 / WORK`, `02 / SERVICES`, `PRODUCT / 01`, `01 — 04`), titular enorme a la izquierda en 2 líneas y un párrafo pequeño alineado abajo a la derecha, separado por un filete. Se ve idéntico en [`dev-en-d-s1`](audit-captures/dev-en-d-s1.png) (trabajo) y [`dev-en-d-s2`](audit-captures/dev-en-d-s2.png) (servicios). Es el patrón más reconocible de plantilla editorial generada.
2. **Numeración y micro-etiquetas decorativas sin función:** `01 — 04`, `IDEA 01—04 PRODUCT`, `ESTRATEGIA / PRODUCTO / INGENIERÍA` en el hero ([`dev-en-d-s0`](audit-captures/dev-en-d-s0.png)). No aportan información; sirven para «parecer diseño».
3. **Hero = titular + órbita decorativa + dos botones.** La órbita con la *m* ([`dev-en-d-s0`](audit-captures/dev-en-d-s0.png)) es un adorno estático; no demuestra capacidad. La primera pantalla no contiene ninguna prueba de producto.
4. **Capturas de Marfen minúsculas en cajas de borde fino** ([`dev-en-d-s1`](audit-captures/dev-en-d-s1.png), [`dev-en-m-s2`](audit-captures/dev-en-m-s2.png)): el producto, la mejor evidencia que tiene el estudio, se ve como una miniatura ilegible, al mismo peso visual que una imagen de relleno. En móvil, el texto de la interfaz es indescifrable.
5. **Servicios como cuatro tarjetas iguales con un glifo de línea** ([`dev-en-d-s2`](audit-captures/dev-en-d-s2.png)): rejilla simétrica, mismo tamaño, mismo icono genérico (ventana, bloques, nodos, anillo). Nada diferencia a «software a medida» de «IA».
6. **Filetes horizontales como único separador.** Las transiciones entre capítulos son cortes rectos (marfil → verde oscuro → marfil): no hay ritmo ni sorpresa.
7. **Simetría y espacio plano:** hay mucho aire pero sin intención (columnas vacías a la derecha del titular de servicios, [`dev-en-d-s2`](audit-captures/dev-en-d-s2.png)); no hay solapamientos, cambios de escala dentro de una sección ni elementos que sangren fuera de la grilla.
8. **Un único tono tipográfico por sección:** todo titular enorme + párrafo pequeño; no hay un titular tratado como pieza gráfica (p. ej. el nombre «Marfen» como elemento visual).
9. **Cero microinteracciones perceptibles:** solo el hover con `translateY(-2px)` y subrayados estáticos; no hay estados activos, revelados, ni respuesta al scroll.
10. **El fundador como bloque rectangular estándar** (foto cuadrada + párrafo) ([`dev-en-d-s4`](audit-captures/dev-en-d-s4.png)): cumple, pero es intercambiable con cualquier web de consultora.

**Resumen:** la personalidad de marca (isotipo con arcos, verde/marfil) existe, pero la página no la usa: el isotipo aparece solo como logo y como adorno del hero.

## 3. Comparativa con Axus (referencia aspiracional)

| Dimensión | Axus (observado) | mgalvan.dev (staging) | Lección (sin copiar) |
|---|---|---|---|
| **Hero** | Objeto 3D protagonista al centro (logo en piedra con musgo), textos laterales pequeños, globo, logos de clientes, colinas de hierba que cierran la pantalla ([`axus-d-s0`](audit-captures/axus-d-s0.png)). Tras una intro oscura de ~10 s. | Titular + órbita 2D + botones. | **Un objeto o forma propia como protagonista.** Sin intro bloqueante. |
| **Trabajos** | Imágenes grandes, a sangre, con fotografías contextuales (portátil en oficina, móvil en la mano), etiqueta de rubro + nombre grande ([`axus-d-s1`](audit-captures/axus-d-s1.png), [`axus-d-s3`](audit-captures/axus-d-s3.png)). | Capturas pequeñas encuadradas. | **El trabajo ocupa la pantalla.** Sin fotografías de stock: usar solo capturas reales a gran escala. |
| **Servicios** | **Tarjetas apiladas con `position: sticky`**: cada servicio es una escena oscura de pantalla casi completa con foto, titular, texto y CTA ([`axus-d-s5`](audit-captures/axus-d-s5.png)); suben una sobre otra. | Cuatro columnas planas. | **Cada servicio merece su propia escena y gráfico.** Sin fotografías de stock. |
| **Navegación** | Índice lateral con punto activo (Intro, Work, Servicios, ERP+SaaS, Reseñas, Detrás de Axus, Contacto), píldoras «Hablemos» / «Menú», cursor personalizado ([`axus-d-s1`](audit-captures/axus-d-s1.png)). | Nav estándar. | **La navegación también comunica estado.** Se propone un hilo de progreso (más sobrio que cursor y píldoras). |
| **Fundador** | Foto circular fija en la esquina inferior derecha con texto circular «contacto •» como acceso permanente, sección «Detrás de Axus». | Bloque estático. | **Presencia humana persistente.** No copiamos el avatar flotante (en móvil compite con el contenido, [`axus-m-s2`](audit-captures/axus-m-s2.png)). |
| **Producto propio** | AxusDesk con bloque propio, mockup y funciones. | Marfen como caso. | Marfen debe ser el protagonista visual. |
| **Prueba social** | 16 reseñas de Google, logos de clientes. | **No existen y no se inventan.** | No se puede replicar: la prueba es el producto real. |
| **Motion** | Intro, scroll con elementos sticky, cursor, rotaciones. | Ninguno. | Movimiento con propósito, sin intro. |
| **Móvil** | Hero reducido con texto pequeño; el título de un proyecto se solapa con el logo ([`axus-m-s2`](audit-captures/axus-m-s2.png)); avatar flotante tapa contenido. | Correcto pero plano. | Cuidar solapamientos y legibilidad. |
| **Peso comercial** | CTA constante («Hablemos»), WhatsApp. | CTA presentes. | Mantener CTA visible; añadir uno contextual por servicio. |

**Conclusión:** Axus gana por *escala de las imágenes*, *una forma central memorable* y *escenas que se suceden*. Su debilidad (intro lenta, texto minúsculo en móvil, estética de plantilla de agencia con fotos de stock) no debe copiarse. El estudio no tiene fotografía de proyectos ni clientes para publicar: la sustitución legítima es **el producto real y una gramática gráfica propia**.

## 4. Referencias adicionales (estudios pequeños)

Capturadas con Chromium real; análisis detallado de cada una en la fuente de investigación (resumen aquí).

| Estudio | Qué hace bien | Principio aplicable a mgalvan.dev | No copiar |
|---|---|---|---|
| [**Darkroom Engineering**](https://darkroom.engineering) (estudio independiente, autor de Lenis) — [hero](audit-captures/refs/darkroom-desk-00-hero.png), [producto propio](audit-captures/refs/darkroom-desk-y4100.png), [log](audit-captures/refs/darkroom-desk-y6000.png) | Sistema tipográfico cerrado (display condensado / mono para metadata / sans para cuerpo) con **un solo acento**. Producto propio como sección de primera clase con índice y captura. Log fechado en vez de blog. Movimiento concentrado en transiciones de sección. | Escala extrema y **un acento**; producto propio con el mismo peso que el trabajo; tablas con filetes para el ritmo. | Negro + rojo total; mono de 10–11 px como cuerpo; depender de vídeo/IO sin fallback (en headless la sección quedó vacía). |
| [**Anton & Irene**](https://antonandirene.com) (estudio de dos personas) — [hero](audit-captures/refs/antonirene-desk-01-hero.png), [cifras](audit-captures/refs/antonirene-desk-02-sec1.png), [defecto](audit-captures/refs/antonirene-desk-04-sec3.png) | **Marco humano persistente** que reencuadra con el scroll; identidad construida sobre un elemento propio, no un logo. Presentación de trabajo vertical: imagen grande → título → bajada. | Un elemento propio persistente (en nuestro caso, el arco) como hilo de continuidad. | Wordmark fijo que se superpone a títulos; identidad que depende de fotografía producida. **Cifras:** su rejilla de seis métricas no es trasladable (no inventamos métricas). |
| [**Locomotive**](https://locomotive.ca) (≈ 20 personas; sirve como patrón) — [hero](audit-captures/refs/locomotive-desk-00-hero.png), [índice](audit-captures/refs/locomotive-desk-y1700.png), [hover](audit-captures/refs/locomotive-desk-y950.png), [statement](audit-captures/refs/locomotive-desk-y2500.png) | **Índice tipográfico de trabajo** entre filetes (sin miniaturas) con preview al hover; paleta marfil/tinta + acento; micro-etiqueta en caja superpuesta al statement. | Lista editorial de nombres grandes (usada en servicios); patrón escalable para proyectos futuros sin rediseño. | Hero que depende de vídeo comisionado; nombres largos rompen su simetría; estructura de agencia (Store, Careers). |

**Transversal (se repite en las tres):** escala tipográfica violenta con pocos tamaños, metadata separada del contenido, filetes en vez de tarjetas, un solo acento cromático y **un elemento propio persistente**. Es exactamente lo que falta en la implementación actual.

## 5. Oportunidades concretas

1. Convertir el **arco del isotipo en el sistema gráfico** (silueta, máscara, transición, gráfico de proceso) para que la identidad sea la página.
2. **Hero con prueba de producto** desde la primera pantalla (recorte real de Marfen en un arco).
3. **Capítulo Marfen a gran escala**, con captura a sangre y detalle legible, en una escena de scroll nativo.
4. **Servicios como lista editorial con panel y gráfico propio**, no tarjetas.
5. **Transiciones de sección con forma** (cúpulas superpuestas) y un cierre memorable (wordmark monumental).
6. **Sistema de motion con tokens y fallback**, reducido a lo esencial.
7. **Escalabilidad:** para futuros proyectos, un índice tipográfico (patrón Locomotive) bajo Marfen, sin rediseñar la home.

La propuesta resultante está en [creative-polish-direction.md](creative-polish-direction.md) y el prototipo en `docs/design/prototypes/creative-polish/`.
