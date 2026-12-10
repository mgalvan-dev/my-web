# mgalvan.dev — Plan de implementación V1 comercial

**Versión:** 1.1 · 30 de noviembre de 2026
**Estado:** publicado en producción el 30/11/2026 (`a0b2662`, §17.9). Pendientes posteriores en §17.9.
**Fuente de verdad:** `docs/product/WEBSITE_SPEC.md` v1.1 (prevalece sobre el copy anterior) y los documentos de negocio internos `BUSINESS_STRATEGY.md`, `SERVICES.md` y `POSITIONING.md`, que se mantienen fuera de este repositorio público (`docs/business/` está en `.gitignore`).
**Baseline:** commit `6952e974070dd477bfae6bd13442261072bc10bc` (`main` = `origin/main`).

---

## 0. Cómo usar y reanudar este plan

1. Verificar `git status --porcelain=v1 -uall` y `git branch --show-current`. `docs/business/` y el plan del 10/11 están ignorados a propósito (contenido interno): no borrarlos, no ejecutar `git clean -x` y no forzar su versionado.
2. Leer la tabla de progreso (§0.1) y tomar la primera tarea `pendiente` cuyas dependencias estén `hecha`.
3. Antes de empezar una tarea, correr los gates estáticos (§11, G1) para confirmar que el punto de partida está verde.
4. Cada tarea es un corte vertical: deja `pnpm test`, `pnpm check`, `pnpm build` y `pnpm verify:seo` en verde al terminar.
5. Al cerrar una tarea, actualizar su estado en §0.1 con la fecha y el resultado de los gates. Si una tarea queda a medias, anotarlo en la columna “Notas”.
6. Las decisiones pendientes (§13) que bloquean una tarea están indicadas en la columna “Bloqueada por”. Si siguen sin respuesta, aplicar el fallback indicado en §13 y dejarlo registrado.

### 0.1 Progreso

| ID | Tarea | Depende de | Bloqueada por | Estado | Notas |
|---|---|---|---|---|---|
| T0.1 | Rama de trabajo y resguardo de documentos | — | D10 | hecha | D10: se trabaja en `main` local, sin rama. Documentos sin seguimiento intactos |
| T0.2 | Paridad de Node | — | — | parcial | Gates corridos con Node 24.14.0; 22.15.1 no instalada. Verificar la versión de Vercel |
| T0.3 | Baseline de tests en verde | T0.1 | — | hecha | `616db44`; 83/83 |
| T0.4 | Herramienta de capturas y baseline visual | T0.1 | — | hecha | `e043263`, `29f7e6a`; baseline en `.qa/baseline-6952e97/` |
| T0.5 | Baseline Lighthouse | T0.4 | D09 | sustituida | Cuota anónima de PSI agotada; baseline de laboratorio propio (`pnpm qa:lab`), ver §16 |
| T0.6 | Verificación del contacto en producción | — | D02 | hecha | 30/11 15:51 UTC: Action 200, estado de éxito y recepción confirmada por Marco |
| CP0 | Checkpoint: decisiones y baseline | T0.1–T0.6 | — | hecho | Respuestas de Marco y fallbacks en §13.1 |
| T1.1 | Fixtures de la spec y paridad de diccionarios | CP0 | — | hecha | `0ef0f80` |
| T1.2 | Orden de secciones e IDs | T1.1 | — | hecha | `0ef0f80` |
| T1.3 | Navegación de header y footer | T1.2 | D11 | hecha | `0ef0f80`; rol actual oculto por debajo de 1100 px |
| T1.4 | Selector de idioma con contexto | T1.3 | — | hecha | `0ef0f80`; sin atributo `lang` en el enlace (ver §16) |
| CP1 | Checkpoint: estructura navegable | T1.1–T1.4 | — | hecho | |
| T2.1 | Hero | CP1 | — | hecha | `0ef0f80` |
| T2.2 | Problemas que resuelvo | CP1 | — | hecha | `0ef0f80` |
| T2.3 | Servicios | CP1 | D13 | hecha | `0ef0f80`, `3520999` (aria-label) |
| T2.4 | Proyectos y experiencia | CP1 | D03, D04 | hecha | `0ef0f80` con fallback de D03 y D04 |
| T2.5 | Productos propios | CP1 | — | hecha | `0ef0f80` |
| T2.6 | Cómo trabajo | CP1 | — | hecha | `0ef0f80` |
| T2.7 | Sobre mí | CP1 | — | hecha | `0ef0f80` |
| T2.8 | Preguntas frecuentes | CP1 | — | hecha | `0ef0f80` |
| T2.9 | Limpieza de secciones fuera de la IA | T2.1–T2.8 | — | hecha | `0ef0f80` |
| CP2 | Checkpoint: contenido completo ES/EN | T2.1–T2.9 | — | listo para revisión | Capturas en `.qa/candidate-*/screens/` |
| T3.1 | Contrato de entrada y Action de contacto | CP1 | — | hecha | `0ef0f80`; idempotencia por hash de contenido (R13) |
| T3.2 | Formulario de contacto | T3.1, T2.3 | D01, D07, D12 | hecha | `0ef0f80` |
| T3.3 | Pruebas de navegador del contacto | T3.2 | — | hecha | `3520999`; `pnpm test:e2e` |
| CP3 | Checkpoint: contacto seguro | T3.1–T3.3 | — | hecho | Revisión de seguridad en T6.5 |
| T4.1 | Metadata y datos estructurados | CP2 | D03 | hecha | `0ef0f80` |
| T4.2 | Imagen social (opcional) | T4.1 | D14 | descartada en V1 | Fallback D14 |
| T4.3 | Sitemap, robots, hreflang y redirecciones | T4.1 | — | hecha | Sin cambios; `verify:seo` en verde. Falta `curl -I` tras publicar |
| CP4 | Checkpoint: SEO | T4.1–T4.3 | — | hecho | |
| T5.1 | Taxonomía de eventos | CP2, CP3 | — | hecha | `bbd5ad2` |
| T5.2 | Pruebas de medición | T5.1 | — | hecha | `bbd5ad2`, `3520999` |
| T5.3 | Disponibilidad de eventos en Vercel | — | D06 | hecha | Plan Hobby: eventos no registrados; brecha documentada en README y §13.1 |
| CP5 | Checkpoint: medición | T5.1–T5.3 | — | hecho | |
| T6.1 | Accesibilidad | CP4, CP5 | — | hecha, salvo lector de pantalla | `f0605c9`, `77bc70f`; zoom 200 % y teclado verificados (§17.5). Lector de pantalla no disponible en el entorno |
| T6.2 | Validación visual responsive | CP4, CP5 | — | hecha | Sin hallazgos automáticos; header corregido entre 881 y 1100 px |
| T6.3 | Performance | CP4, CP5 | D09 | hecha (laboratorio) | Sin regresión; Lighthouse pendiente tras publicar (§16) |
| T6.4 | Documentación | T6.1–T6.3 | — | hecha | `4339609` |
| T6.5 | Revisión de código y seguridad | T6.4 | — | hecha | Hallazgos y resoluciones en §16.6 |
| CP6 | Checkpoint: release candidate | T6.1–T6.5 | — | pendiente | |
| T7.1 | Validación con 3–5 personas del ICP | CP6 | — | pendiente | |
| T7.2 | Preview y prueba real de contacto | CP6 | D10, D02 | hecha | Preview desplegado (protegido con Vercel Authentication); la prueba real se hizo en producción (§17.9) |
| T7.3 | Aprobación y publicación | T7.1, T7.2 | D10 | hecha | Marco ordenó publicar el 30/11; `origin/main` 6952e97 → a0b2662. T7.1 queda como validación posterior |
| T7.4 | Verificación posterior a la publicación | T7.3 | — | hecha | §17.9; recepción del email de prueba validada por el propietario del estudio el 10/12/2026 |

---

## 1. Resumen del estado actual

### 1.1 Git, convenciones y entorno

- Rama `main` en `6952e97` (`refactor title`), sincronizada con `origin/main`. Las ramas remotas `preview`, `chore/auditoria-fixes` y `feat/mgalvan-dev-commercial-positioning` no tienen commits fuera de `main` (0 adelante); no hay trabajo sin integrar.
- Sin cambios rastreados al iniciar. Archivos sin seguimiento del usuario, preservados: los documentos de negocio, `docs/product/WEBSITE_SPEC.md` y el plan anterior “productos primero” del 10/11 (implementado en `6c123dc`/`5099549` y superado por la spec 1.1). Su versionado se resolvió en §17.6.
- **No existe `AGENTS.md`** en el repositorio. Las convenciones aplicables surgen del `CLAUDE.md` global del usuario (sin comentarios en código, commits en inglés con prefijo convencional, sin atribución a Claude), del README y de los planes previos en `docs/superpowers/` (parcialmente ignorados por `.gitignore`, algunos forzados al índice).
- Node: `.nvmrc` fija `22.15.1`, que no está instalada localmente. La auditoría corrió con Node `24.14.0` y pnpm `11.24.0`. Astro y Resend requieren Node `>=22.12.0`.

### 1.2 Stack y arquitectura

| Aspecto | Estado verificado |
|---|---|
| Framework | Astro `7.2.4` (`^7.2.4`), `output: "static"`, `trailingSlash: "always"`, `site: https://mgalvan.dev` |
| Adaptador | `@astrojs/vercel` `11.0.10`: páginas prerenderizadas + una función interna `_render.func` para Actions |
| Lenguaje y estilos | TypeScript estricto (`astro/tsconfigs/strict`), CSS Modules por componente, tokens globales en `src/layouts/Layout.astro` |
| Dependencias de runtime | `@astrojs/sitemap`, `@astrojs/vercel`, `@fontsource/geist-sans`, `@vercel/analytics` 2.0.1, `@vercel/speed-insights` 2.0.0, `resend` 6.27.0 |
| Dependencias de desarrollo | `@astrojs/check`, `typescript` 6.0.3, `playwright` 1.61.1 (usado por el exportador de CV) |
| Contenido | Home: `src/dictionaries/{en,es}.json` con contrato `src/models/dictionary.model.ts`. CV: `src/data/cv/{en,es}.ts` |
| Hidratación | Ninguna. Solo scripts pequeños: menú (`is:inline`), contacto (Action) y listener de analytics |
| Deploy | Vercel (los headers y redirecciones de `vercel.json` se aplican en producción). `Dockerfile` + `nginx.conf` existen, pero copian `dist/` y las páginas están en `dist/client/`: ese camino de deploy está roto y fuera de uso |

### 1.3 Rutas (verificadas en build y en producción)

| URL | Resultado |
|---|---|
| `/` | Home en inglés, 200 |
| `/es/` | Home en español, 200 |
| `/en`, `/en/` | 308 → `/` (`vercel.json` + `astro.config.mjs`) |
| `/es` | 308 → `/es/` (trailing slash) |
| `/cv/en/`, `/cv/es/` | CV, 200; no enlazados desde la Home por decisión previa |
| `/Marco-Galvan-CV-{EN,ES}.pdf` | 200 con `X-Robots-Tag: noindex, nofollow, noarchive` |
| `https://www.mgalvan.dev/` | 308 → apex |
| 404 | Página genérica de Vercel (no hay `404.astro`) |

Producción coincide con `HEAD`: mismo `<title>`, H1, CSS (`_index.BHfUObFo.css`) y scripts propios.

### 1.4 Home actual

Orden renderizado (ES y EN, `src/pages/index.astro` y `src/pages/es/index.astro`, duplicados salvo idioma):

`Hero → Featured (#work, “Productos propios”) → ExperienceSummary (#about) → ProfessionalWork → ProblemSection → Capabilities (#services) → Process (#process) → Fit (#fit) → ContactCta (#contact)`

- Posicionamiento vigente: “desarrollador y creador de productos”, productos primero; los servicios aparecen como actividad complementaria.
- Hero: CTA principal “Ver mis productos” → `#work`; secundario “Hablemos” → `#contact`.
- Tres servicios (`custom-software`, `website`, `automation-ai`).
- `ProfessionalCase` (caso anónimo “de días a horas”) existe como componente y en los diccionarios, pero **no se renderiza**. Su resultado cuantitativo no tiene evidencia publicable.
- Navegación: Productos · Sobre mí · Servicios · Contacto + selector ES/EN + botón “Hablemos” (duplica Contacto). Menú móvil con `<details>` desde 880 px.
- Jerarquía de headings: un H1; en “Productos propios” conviven dos H2 (sección y `MarfenCase`).

### 1.5 Sistema de diseño

Tokens en `Layout.astro` (`:root`): fondo `#0a0a0a`; superficies `#111111`/`#171717`; texto `#fafafa`/`#a3a3a3`; bordes `#262626`/`#404040`; acento `#4ade80`; contenedor de 1120 px; radios de 0.65/1/1.5 rem; escala de espacios 1–7. Tipografía Geist Sans 400/600/700. Títulos grandes con tracking negativo, tarjetas con borde fino, botón primario blanco y secundario con contorno. Motion: entrada sutil del Hero y elevación al hover, ambas condicionadas a `prefers-reduced-motion: no-preference`, más un reset global para `reduce`.

Patrones repetidos en varios módulos (`.title`, `.heading`, `.primary_button`, `.secondary_button`, `.kicker` sin uso) duplicados por componente. No se propone consolidarlos en V1 (ver decisión A6).

### 1.6 Internacionalización

- Dos diccionarios JSON con la misma forma, tipados con un `as Dictionary` (sin validación en runtime). No hay prueba genérica de paridad ES/EN.
- Algunos textos están fuera de los diccionarios: “Saltar al contenido”/“Skip to content” en las páginas, “Sin especificar”/“Not specified” en `contact-cta.astro`, rótulos de `ProfessionalCase` y mensajes de validación del servidor.
- El selector de idioma lleva siempre al inicio de la otra Home (pierde la sección). Su `aria-label` (“Cambiar a inglés”) no contiene el texto visible “EN” (WCAG 2.5.3).
- `/` es inglés. El mercado prioritario es hispanohablante (D05).

### 1.7 Contacto

| Aspecto | Estado |
|---|---|
| UI | `ContactCta`: botones de email (`mailto:` a una cuenta personal de Gmail) y WhatsApp (`5493855205726`, aprobado en Services V1) + formulario prerenderizado |
| Envío | `actions.contact(FormData)` → `src/actions/index.ts` → Resend (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`), destinatario `CONTACT_EMAIL_ADDRESS` |
| Esquema | `src/actions/contact-project-type.mjs`: `name` 1–120, `email` ≤254, `message` 1–4000, `projectType` opcional (3 tipos + `unsure`), `locale`, honeypot `website`; `.strict()` |
| Estados | `idle`/`sending`/`success`/`error` con `aria-live`, foco en el estado, botón deshabilitado durante el envío; el éxito solo se muestra con respuesta sin error de la Action; los valores se preservan ante error |
| Seguridad | Secretos solo en el servidor; honeypot; tamaños limitados por Zod; `security.checkOrigin` (default `true`); `actionBodySizeLimit` en el default de 1 MB; sin rate limiting ni idempotencia del lado del servidor; email escapado en HTML |
| Brechas | Sin campo `company`; límites distintos a la spec; IDs de servicio distintos; mensajes de validación del servidor en inglés aun en ES (verificado: “Too small: expected string to have >=1 characters”); sin `replyTo` (responder al lead requiere copiar la dirección); errores de campo pintados con el color de acento verde; sin aviso de privacidad; bordes de inputs `#404040` sobre `#111` ≈ 1.8:1 (WCAG 1.4.11 pide 3:1) |
| Producción | No verificado si el envío real funciona hoy (T0.6) |

### 1.8 SEO y metadata

- `Layout.astro`: title, description, canonical absoluto, hreflang recíproco `en`/`es` + `x-default` → `/`, Open Graph y Twitter con `og-image.png` 1200×630, `og:locale` `en_US`/`es_AR`, JSON-LD `ProfilePage` + `Person` (con `worksFor: Dam Squad`, `email`, `jobTitle` = rol del footer).
- `scripts/verify-services-v1-seo-output.mjs` valida el HTML generado contra títulos y descripciones exactos del posicionamiento anterior. Hay que actualizarlo.
- Sitemap con `/`, `/es/` (con alternates), `/cv/en/` y `/cv/es/`. `robots.txt` permite todo y declara el sitemap.
- La imagen social dice “Marco Galván · SOFTWARE DEVELOPER · SOFTWARE · WEB · AUTOMATION”: neutral, compatible con el nuevo posicionamiento.

### 1.9 Analytics

- `@vercel/analytics` y `@vercel/speed-insights` en `Layout.astro`. Ambos son cookieless.
- Listener delegado (`analytics-events.astro`) que envía `track(nombre)` **sin parámetros** según `data-analytics-event`. Eventos actuales: `contact_cta_clicked`, `services_cta_clicked`, `case_clicked` (componente sin renderizar), `marfen_clicked`, `email_clicked`, `whatsapp_clicked`, `linkedin_clicked`, `github_clicked`, `x_clicked`, `language_changed`, `form_started`, `form_submitted`.
- `form_submitted` se dispara al **pulsar** enviar, no al confirmar la recepción: contradice la spec (§7, “no confundir clic con consulta”).
- **Los eventos personalizados de Vercel solo existen en los planes Pro y Enterprise** (documentación oficial, verificada el 30/11/2026). El plan de la cuenta es desconocido (D06): en Hobby, los `track()` no se registran.

### 1.10 Accesibilidad

Correcto: skip link, `:focus-visible` global con acento, objetivos táctiles ≥44 px en navegación y footer (sin objetivos <24 px en ningún ancho), labels asociados, `aria-invalid` + `aria-describedby` en errores, reset de reduced motion, un H1 por página.
A corregir: label-in-name del selector de idioma; `aria-label` del `<nav>` del footer igual al nombre de la persona; dos H2 en Productos; contraste de los límites de inputs (1.4.11); errores de campo en verde (color con significado contradictorio); faltan marcas de campo opcional u obligatorio.

### 1.11 Performance (build local)

HTML EN 23.7 KB (6.9 KB gzip), HTML ES 24.2 KB; CSS compartido 21.4 KB (4.4 KB gzip); JS empaquetado que carga la Home: 13.2 KB sin comprimir (contacto 8.9 KB, 3.6 KB gzip; chunk compartido de `@vercel/analytics` 3.2 KB; listener de analytics 0.6 KB; componente de Vercel Analytics 0.5 KB), más los scripts `/_vercel/*` en producción; fuentes 3 pesos woff2 de ~33–35 KB; `profile.jpg` 18 KB con lazy loading. El LCP es texto (H1). No hay medición Lighthouse ni datos de campo registrados (T0.5).

### 1.12 Tests y scripts

| Script | Resultado en baseline |
|---|---|
| `pnpm test` (`node --test scripts/*.test.mjs`) | **82/83**. Falla `home-source.test.mjs:190`: espera `headline: "Marco Galván — " + role` y `6952e97` lo cambió a `"Marco Galván - "`. Es un fallo previo, no introducido por esta auditoría |
| `pnpm check` | 0 errores, 0 warnings, 1 hint (`scripts/export-cv.mjs:42`, ts80006) |
| `pnpm build` | OK (3.2 s) |
| `pnpm verify:seo` | OK |
| `git diff --check` | OK |
| Lint | No hay script de lint (ver I10) |

Las pruebas son mayormente **contratos de código fuente**: leen archivos y comparan strings con el copy y el orden aprobados en iteraciones anteriores. Con la spec 1.1 dejan de ser válidas `home-source`, `content-motion` (orden), `services-v1-source`, `commercial-positioning*`, `task-6-source` y partes de `contact-*`. Siguen vigentes los tests del CV, de la imagen social, de los helpers de `verify-seo` y de los objetivos táctiles (`task-10`). No hay pruebas de navegador.

### 1.13 Baseline técnico y visual reproducible

- **Referencia:** commit `6952e97`. Reproducible con `git worktree add .worktrees/baseline 6952e97` (`.worktrees/` ya está en `.gitignore`).
- **Capturas** de página completa de `/` y `/es/` a 320, 375, 768, 1024 y 1440 px con `reducedMotion: reduce`, servidas desde `.vercel/output/static`. En esta auditoría se tomaron en un directorio temporal de la sesión; T0.4 las persiste de forma reproducible.
- **Resultados del baseline:** sin scroll horizontal en ningún ancho; sin anclas internas rotas; sin objetivos <24 px; únicos errores de consola: dos 404 de `/_vercel/*`, esperables fuera de Vercel. Altura de página EN: 8459 px (320) · 7868 (375) · 6672 (768) · 6278 (1024) · 6746 (1440). ES: 8857 · 8106 · 6787 · 6410 · 6838.
- **Producción:** HSTS presente; sin CSP (fuera de alcance); `https://marfen.com.ar/` responde 200.

---

## 2. Diferencias entre la implementación y la spec 1.1

| Área | Hoy | Spec 1.1 | Tarea |
|---|---|---|---|
| Posicionamiento | Desarrollador y creador de productos; productos primero | Socio tecnológico independiente; servicios primero | T2.1 |
| Orden de la Home | Hero, Productos, Sobre mí, Experiencia, Problema, Servicios, Proceso, Fit, Contacto | Hero, Problemas, Servicios, Proyectos, Productos, Cómo trabajo, Sobre mí, FAQ, Contacto | T1.2 |
| Navegación | Productos · Sobre mí · Servicios · Contacto + “Hablemos” | Servicios · Proyectos · Productos · Sobre mí · Contacto | T1.3 |
| Hero CTA | Principal → productos; secundario → contacto | Principal → contacto; secundario → servicios | T2.1 |
| Problemas | Lista de dolores técnicos | Tres resultados con título y descripción | T2.2 |
| Servicios | 3, sin señales ni ejemplos | 5 en orden fijo, con señal, ejemplo, CTA de sección y CTA contextual opcional con preselección | T2.3, T3.2 |
| Proyectos | “Experiencia profesional” (DamSquad, Helmcode) | Evidencia verificable o fallback honesto; Marfen como enlace contextual | T2.4 |
| Productos | Marfen + consultorio en desarrollo | Marfen; otros solo si están listos y autorizados | T2.5 |
| Proceso | 4 pasos genéricos | 4 pasos con evaluación de alternativas, alcance, inversión y criterios de aceptación | T2.6 |
| Sobre mí | Foco en productos SaaS propios | Trato directo con empresas; trayectoria subordinada al CTA | T2.7 |
| FAQ | No existe | 5 preguntas en ES/EN | T2.8 |
| Fit / caso anónimo | Fit renderizado; caso anónimo sin renderizar | Fuera de la IA | T2.9 |
| Formulario | name/email/projectType/message | name, email, company, service, message con nuevas reglas | T3.1, T3.2 |
| Mensajes del formulario | “Gracias por escribirme…” | Éxito y error de la spec + alternativa verificada | T3.2 |
| Privacidad | Sin aviso | Aviso junto al envío con el tratamiento real | T3.2 (D07) |
| Metadata | Títulos “Product Builder” | Títulos y descripciones de §6 | T4.1 |
| JSON-LD | `worksFor: Dam Squad`; `knowsAbout` orientado a producto | Sin datos no verificables; coherente con la oferta | T4.1 (D03) |
| Medición | 12 eventos sin parámetros; envío contado al hacer clic | 6 eventos lógicos con `locale`/`service_id`/`placement`/`channel`; éxito solo con confirmación, deduplicado | T5.1 |
| Accesibilidad | Brechas listadas en §1.10 | AC06 | T1.4, T2.5, T3.2, T6.1 |
| Pruebas | Contratos del copy anterior; sin navegador | Pruebas dirigidas a navegación, locales, contacto y medición | T1.1, T3.3, T5.2 |

---

## 3. Inconsistencias detectadas y resolución propuesta

| ID | Inconsistencia | Resolución |
|---|---|---|
| I1 | H1: “Tecnología para hacer crecer tu negocio.” (strategy y positioning) vs “Más oportunidades de negocio. Menos trabajo manual.” (spec) | Prevalece la spec (§0 de la spec) |
| I2 | Etiqueta: “Consultoría tecnológica independiente” (positioning) vs “Socio tecnológico independiente” (spec) | Spec. La categoría pública se usa en el title SEO y en el descriptor del header (D11) |
| I3 | CTA: “Hablemos de tu negocio” (strategy, services, positioning) vs “Hablemos de tu proyecto” (spec, Hero) | Hero usa la spec; el título de Contacto usa “Hablemos de tu negocio” (también de la spec). Ambos conviven sin contradicción |
| I4 | La IA de la strategy no incluye FAQ | Spec: se agrega FAQ |
| I5 | Positioning describe 5 etapas de proceso; la spec define 4 pasos | Spec: 4 pasos que cubren las mismas etapas |
| I6 | “cinco IDs del catálogo + other/unsure” es ambiguo (¿una o dos opciones?) | Una sola opción `unsure` con rótulo “Otro / todavía no lo sé”: menos fricción y mantiene el valor actual |
| I7 | Titles SEO no paralelos (ES “Consultoría tecnológica y desarrollo de software”, EN “Independent Software Consulting”) | Se respetan tal cual: es una decisión editorial explícita de la spec |
| I8 | Marfen: spec `https://marfen.com.ar/` vs código `https://marfen.com.ar` | Usar la URL de la spec; ambas responden 200 |
| I9 | Señales de servicio “ilustrativas” sin rótulo definido | Rótulos breves propuestos en el Anexo A (D13) |
| I10 | AC10 pide lint; el repo no tiene linter | No agregar ESLint (dependencias nuevas sin necesidad). `astro check` + `git diff --check` cumplen el rol de análisis estático; queda documentado |
| I11 | Services pide “CTA de diagnóstico”; la spec define “Consultar por un proyecto” | Spec |
| I12 | Test previo en rojo (`—` vs `-` en el `headline` del JSON-LD) | T0.3 alinea el test con el código actual; T4.1 redefine el `headline` |
| I13 | La spec nombra a “Codex” como ejecutor | Irrelevante para la implementación |
| I14 | La spec ubica el consultorio en Proyectos y limita Productos a lo “listo” | Consultorio en Proyectos como producto propio en desarrollo, sujeto a D04 |

---

## 4. Decisiones arquitectónicas y de diseño

Decisiones tomadas en este plan; no requieren aprobación salvo objeción. Las que sí la requieren están en §13.

| ID | Decisión | Justificación |
|---|---|---|
| A1 | Mantener Astro estático + adaptador Vercel + Resend; ninguna dependencia de runtime nueva | El stack cubre todo el alcance; la spec prohíbe dependencias sin justificación |
| A2 | Home de una sola página por idioma con anclas; sin páginas nuevas | Rutas actuales preservadas; la spec descarta páginas por industria y no exige rutas por sección. Evita duplicar contenido |
| A3 | IDs de ancla iguales a los IDs lógicos de la spec: `outcomes`, `services`, `projects`, `products`, `process`, `about`, `faq`, `contact` | Trazabilidad directa e idénticos en ambos idiomas (permite conservar la sección al cambiar de idioma). `#work` deja de existir: los fragmentos no son rutas indexadas y un fragmento desconocido deja al usuario al inicio de la misma página |
| A4 | Conservar los componentes y sus carpetas; renombrar solo las claves de diccionario y los tipos a los IDs de la spec (§6) | Minimiza el diff visual y el riesgo; la trazabilidad vive en el contrato de datos |
| A5 | Un solo componente nuevo: `faq/faq.astro` | Ningún componente existente expresa pregunta/respuesta |
| A6 | No consolidar los estilos duplicados entre módulos en V1 | Refactor sin valor comercial; aumenta el riesgo de regresión visual |
| A7 | FAQ como lista estática (`h3` + `p`), sin acordeón y sin JSON-LD `FAQPage` | Cinco respuestas breves; el contenido estático es accesible por defecto, no necesita JS y no agrega datos estructurados innecesarios |
| A8 | Preselección de servicio con `data-service` en los CTA contextuales y mejora progresiva (sin query string) | Sin JS, el enlace igual lleva a `#contact`. No genera variantes de URL |
| A9 | Fuente única de IDs de servicio en `src/data/service-ids.mjs`, importada por modelo, Action y pruebas | Evita divergencias entre UI, servidor y medición. `.mjs` es legible por Node sin transpilar |
| A10 | Renombrar `src/actions/contact-project-type.mjs` → `src/actions/contact-input.mjs`; el campo `projectType` pasa a `service` | El nombre actual describe un campo que deja de existir |
| A11 | Idempotencia con `submissionId` (UUID generado en el cliente) + `idempotencyKey` de Resend (soportado por `resend` 6.27.0) | Evita duplicados por reintentos sin agregar almacenamiento |
| A12 | `replyTo` con el email del lead | Gestión manual más rápida; el email ya está validado por el esquema |
| A13 | Bajar `security.actionBodySizeLimit` a 32 KB | El payload máximo legítimo es <12 KB; reduce la superficie de abuso |
| A14 | Medición: el listener delegado lee `data-analytics-event` y una lista blanca de parámetros; `locale` sale de `<html lang>`; éxito y error del formulario se emiten desde el script de contacto mediante un `CustomEvent` y se deduplican por `submissionId` | Reutiliza el patrón existente, separa responsabilidades y hace imposible enviar PII por accidente |
| A15 | Sin animaciones, colores ni fuentes nuevos, salvo dos tokens semánticos propuestos en D12 | Mandato de la spec §5 |
| A16 | Pruebas: mantener `node:test` para contratos y sumar pruebas de navegador con el Playwright ya instalado (`pnpm test:e2e`) | Sin dependencias nuevas; cubre lo que los contratos de código no pueden verificar |
| A17 | Los CV siguen fuera del recorrido de la Home | Decisión previa vigente; no forman parte de la conversión |

### 4.1 Diseño por sección (dentro de la identidad actual)

| Sección | Composición |
|---|---|
| Hero | Sin cambios estructurales. Etiqueta en acento, H1, subtítulo, CTA blanco “Hablemos de tu proyecto” y CTA con contorno “Explorar servicios”, línea de confianza en texto atenuado |
| Problemas | Título + 3 bloques en grilla de 3 columnas (1 columna ≤700 px). Cada bloque: título en `--site-text` y descripción en `--site-text-muted`, con el borde superior de los pasos de Proceso |
| Servicios | Grilla de 3 columnas (2 en ≤1000 px, 1 en ≤800 px) en orden web, automation, software, ai, maintenance. Tarjeta con el estilo de las actuales: título, descripción, señal (rótulo pequeño + texto atenuado), ejemplo (pill igual a los tags de `ProductCard`), CTA contextual en acento. CTA de sección en botón con contorno debajo de la grilla |
| Proyectos | Título + intro. Fila compacta de Marfen con enlace interno a `#products`. Tarjetas `ProductCard` de experiencia en 2 columnas con contexto y estado visibles |
| Productos | `MarfenCase` actual (panel de 2 columnas) con H3, descripción de la spec, lista de rol y CTA externo |
| Cómo trabajo | `Process` sin cambios visuales |
| Sobre mí | `ExperienceSummary` sin cambios visuales; CTA primario blanco al contacto y LinkedIn como secundario |
| FAQ | Grilla de 2 columnas (1 en ≤700 px); cada ítem con borde superior `--site-border-strong`, pregunta en H3 de 1.2 rem y respuesta atenuada |
| Contacto | Panel actual. Campos en grilla de 2 columnas: nombre/email, empresa/servicio y mensaje a todo el ancho. Aviso de privacidad sobre el botón; estados debajo |

---

## 5. Inventario reutilizable

| ID lógico | Componente que se conserva | Clave de diccionario nueva | Clave actual | Cambio |
|---|---|---|---|---|
| home | `hero/hero.astro` | `hero` | `hero` | Copy, destinos de CTA, analytics |
| outcomes | `problem/problem.astro` | `outcomes` | `problem` | Ítems con título y descripción, `id="outcomes"` |
| services | `capabilities/capabilities.astro` | `services` | `capabilities` | 5 tarjetas, señal, ejemplo, CTAs |
| projects | `professional-work/professional-work.astro` + `product-card` | `projects` | `professionalWork` | Intro, enlace interno a Marfen, `id="projects"` |
| products | `featured/featured.astro` + `marfen-case` | `products` | `selectedWork` + `marfenCase` | Solo Marfen, H3, `id="products"` |
| process | `process/process.astro` | `process` | `process` | Copy |
| about | `experience-summary/experience-summary.astro` | `about` | `experienceSummary` | Copy, CTA |
| faq | `faq/faq.astro` (nuevo) | `faq` | — | Nuevo |
| contact | `contact-cta/contact-cta.astro` | `contact` | `contact` | Campos, estados, privacidad |
| — | `header`, `navbar`, `footer` | `navigation`, `footer` | igual | Enlaces, orden, idioma |
| — | `fit/`, `professional-case/` | — | `fit`, `professionalCase` | Eliminar (T2.9) |

También se reutilizan: tokens y estilos globales de `Layout.astro`, la estructura de SEO de `Layout.astro`, la Action y el transporte Resend, el honeypot, la gestión accesible de estados del formulario, el listener de analytics, `verify-services-v1-seo-output.mjs`, el patrón de servidor del exportador de CV para las pruebas de navegador, la imagen social y los favicons.

---

## 6. Contrato de datos objetivo

`src/data/service-ids.mjs`:

```js
export const SERVICE_IDS = Object.freeze(["web", "automation", "software", "ai", "maintenance"]);
export const CONTACT_SERVICE_IDS = Object.freeze([...SERVICE_IDS, "unsure"]);
```

`src/models/dictionary.model.ts` (forma objetivo):

```ts
import type { CONTACT_SERVICE_IDS, SERVICE_IDS } from "../data/service-ids.mjs";

export type ServiceId = (typeof SERVICE_IDS)[number];
export type ContactServiceId = (typeof CONTACT_SERVICE_IDS)[number];

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  signal: string;
  example: string;
  cta: string;
}

export interface Dictionary {
  metadata: { title: string; description: string; ogImageAlt: string };
  navigation: {
    services: string;
    projects: string;
    products: string;
    about: string;
    contact: string;
    brandDescriptor: string;
    languageLabel: string;
    menuLabel: string;
    skipLink: string;
  };
  hero: { eyebrow: string; title: string; description: string; primaryCta: string; secondaryCta: string; trust: string };
  outcomes: { title: string; items: { title: string; description: string }[] };
  services: { title: string; labels: { signal: string; example: string }; items: ServiceItem[]; cta: string };
  projects: { title: string; intro: string; productLink: string; labels: SelectedWorkLabels; items: SelectedWorkItem[] };
  products: { title: string; marfen: MarfenCaseContent };
  process: { title: string; steps: ProcessStep[] };
  about: { title: string; paragraphs: string[]; primaryCta: string; linkedinLabel: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: {
    title: string;
    text: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappMessage: string;
    emailSubject: string;
    form: ContactFormContent;
  };
  footer: { title: string; role: string; emailLabel: string; copyright: string; navigationLabel: string };
}
```

`ContactFormContent` suma `companyLabel`, `serviceLabel`, `serviceEmptyOption`, `serviceOptions: { value: ContactServiceId; label: string }[]`, `optionalSuffix`, `privacyNotice`, `errorAlternative` y `validation` (mensajes por campo). `MarfenCaseContent` suma `url`. Los mensajes de validación del servidor viven en `contact-input.mjs` porque la Action no lee diccionarios; la prueba de paridad verifica que coincidan con los del diccionario.

---

## 7. Plan por fases

Convenciones de todas las tareas:

- Disciplina `tdd`: primero se actualiza o escribe la prueba de contrato de la tarea (rojo) y después el código (verde).
- Sin comentarios en el código. Commits en inglés con prefijo convencional (`feat:`, `fix:`, `test:`, `docs:`, `chore:`), uno por tarea, solo con autorización (D10).
- Al cerrar cada tarea: gates G1 (§11).
- “Archivos” enumera los archivos que se tocan; `M` modifica, `A` agrega, `D` elimina, `R` renombra.

### Fase 0 — Preparación y baseline

**T0.1 Rama de trabajo y resguardo de documentos**
- Objetivo: aislar el trabajo sin tocar los documentos del usuario.
- Pasos: `git switch -c feat/commercial-consulting-v1` desde `6952e97`. Confirmar que los 5 documentos siguen sin seguimiento. No usar `git stash -u` ni `git clean`.
- Archivos: ninguno.
- Aceptación: rama creada; `git status` muestra los mismos archivos sin seguimiento que en §1.1 más este plan.

**T0.2 Paridad de Node**
- Pasos: `nvm install 22.15.1 && nvm use` en el repo; repetir G1 con esa versión. Si Vercel usa otra versión (verificar en Project Settings → Node.js Version), registrarla aquí.
- Archivos: ninguno (opcionalmente `README.md` en T6.4).
- Aceptación: G1 con resultados idénticos en 22.15.1 y en la versión de Vercel.

**T0.3 Baseline de tests en verde**
- Pasos: alinear la aserción de `scripts/home-source.test.mjs:190` con el separador actual (`-`). No tocar código de producción.
- Archivos: `M scripts/home-source.test.mjs`.
- Aceptación: `pnpm test` 83/83.

**T0.4 Herramienta de capturas y baseline visual**
- Pasos:
  1. Agregar `scripts/qa/capture-screens.mjs`: recibe URL base y directorio de salida; recorre `/` y `/es/` en 320, 375, 768, 1024 y 1440 px (y 900, 1100 para el rango del menú) con `reducedMotion: "reduce"`; guarda PNG de página completa y un `report.json` con overflow horizontal, headings, secciones, anclas rotas, objetivos <24 px y errores de consola.
  2. Agregar `.qa/` a `.gitignore` y el script `"qa:screens"` a `package.json`.
  3. Generar el baseline: `git worktree add .worktrees/baseline 6952e97`, instalar y compilar ahí, servir `.vercel/output/static` en `127.0.0.1:4322` y capturar a `.qa/baseline-6952e97/`.
- Archivos: `A scripts/qa/capture-screens.mjs`, `M .gitignore`, `M package.json`.
- Aceptación: el reporte reproduce los valores de §1.13.

**T0.5 Baseline Lighthouse** (bloqueada por D09)
- Pasos: con el build de la worktree baseline servido localmente, ejecutar Lighthouse con perfil móvil, 3 corridas por ruta (`/`, `/es/`), y guardar los JSON y la mediana en `.qa/baseline-6952e97/lighthouse/`. Registrar la máquina, la versión de Chrome y la de Lighthouse.
- Aceptación: mediana de Performance, Accessibility, Best Practices y SEO + LCP, CLS y TBT registrados en §0.1 (Notas).

**T0.6 Verificación del contacto en producción** (bloqueada por D02)
- Objetivo: saber hoy si el envío real funciona; la spec bloquea el lanzamiento si el contacto no funciona.
- Pasos: verificar en Vercel que `RESEND_API_KEY` y `RESEND_FROM_EMAIL` existan en Production y Preview. Con autorización, enviar un único mensaje sintético (“TEST mgalvan.dev — no responder”) desde producción y confirmar la recepción.
- Aceptación: resultado registrado. Si falla, se abre un bloqueo previo a T7.2.

**CP0 — Checkpoint de decisiones y baseline.** Presentar: baseline (tests, capturas, Lighthouse), estado del contacto en producción y respuestas a D01–D15. Sin respuesta, se aplica el fallback de §13.

### Fase 1 — Estructura, navegación e internacionalización

**T1.1 Fixtures de la spec y paridad de diccionarios**
- Pasos:
  1. `scripts/fixtures/website-spec.mjs`: exporta el copy exacto ES/EN de la spec §3, §4 y §6 (Hero, Problemas, Servicios con señales y ejemplos, Proyectos, Productos, Proceso, Sobre mí, FAQ, Contacto, mensajes de éxito y error, titles y descriptions) más la microcopy aprobada del Anexo A.
  2. `scripts/dictionary-parity.test.mjs`: recorre `en.json` y `es.json` y exige las mismas claves, los mismos largos de arrays, los mismos `id`/`value` y que no haya strings vacíos.
  3. `src/data/service-ids.mjs` (A9).
- Archivos: `A scripts/fixtures/website-spec.mjs`, `A scripts/dictionary-parity.test.mjs`, `A src/data/service-ids.mjs`.
- Aceptación: la prueba de paridad pasa sobre los diccionarios actuales; los fixtures se usan a partir de T1.3. Trazabilidad: AC10.

**T1.2 Orden de secciones e IDs**
- Pasos: reordenar ambas páginas: `Hero → ProblemSection → Capabilities → ProfessionalWork → Featured → Process → ExperienceSummary → ContactCta`. Dejar de renderizar `Fit` (se elimina en T2.9) y reservar el lugar de FAQ para T2.8. Asignar los `id` de A3 (`outcomes`, `projects`, `products`) y mantener `services`, `process`, `about` y `contact`. Mover el texto del skip link a `navigation.skipLink`.
- Archivos: `M src/pages/index.astro`, `M src/pages/es/index.astro`, `M src/components/problem/problem.astro`, `M src/components/professional-work/professional-work.astro`, `M src/components/featured/featured.astro`, `M src/models/dictionary.model.ts`, `M src/dictionaries/{en,es}.json`. Pruebas: `A scripts/home-structure.test.mjs` (orden, IDs, un solo H1); quitar las aserciones de orden de `home-source`, `content-motion` y `services-v1-source`.
- Aceptación: el orden coincide con la spec §2 (sin FAQ todavía); no hay anclas rotas (`pnpm qa:screens`).

**T1.3 Navegación de header y footer** (D11)
- Pasos: claves `navigation.{services, projects, products, about, contact, brandDescriptor}`. Orden: Servicios · Proyectos · Productos · Sobre mí · Contacto. “Contacto” usa el estilo `cta_link`; se elimina el botón duplicado “Hablemos” y la clave `navigation.cta`. Header: el descriptor reemplaza al rol; si satura entre 881 y 1100 px, se oculta por CSS en ese rango. Footer: mismos enlaces y orden, `aria-label` desde `footer.navigationLabel`. Los atributos de analytics se definen en T5.1.
- Archivos: `M src/components/navbar/navbar.astro`, `M src/components/navbar/navbar.module.css`, `M src/components/header/header.astro`, `M src/components/header/header.module.css`, `M src/components/footer/footer.astro`, `M src/models/dictionary.model.ts`, `M src/dictionaries/{en,es}.json`, `M scripts/home-source.test.mjs` (navegación), `M scripts/task-10-source.test.mjs` (objetivos táctiles).
- Aceptación: AC01 (navegación); los enlaces resuelven a IDs existentes; sin desbordes entre 320 y 1440 px.

**T1.4 Selector de idioma con contexto**
- Pasos: el `href` sigue siendo `/es/` o `/` (funciona sin JS). Un script mínimo, ya existente en el navbar o en el footer, agrega `location.hash` al hacer clic si el ID existe. `aria-label` comienza con el texto visible (“EN, cambiar a inglés”) y se agrega `lang` al enlace.
- Archivos: `M src/components/navbar/navbar.astro`, `M src/components/footer/footer.astro`, `M src/dictionaries/{en,es}.json`.
- Aceptación: AC04 (el idioma conserva la sección), WCAG 2.5.3. Prueba de navegador en T3.3/T5.2.

**CP1 — Estructura navegable.** G1 + `pnpm qa:screens` revisado. La Home tiene el orden y la navegación finales con el copy anterior.

### Fase 2 — Contenido por sección (cortes verticales)

Cada tarea modifica el modelo, `es.json`, `en.json`, el componente, su CSS si hace falta y su prueba de contrato contra `scripts/fixtures/website-spec.mjs`. Las pruebas se agregan en `scripts/home-copy.test.mjs` (una por sección).

**T2.1 Hero**
- Pasos: copy de la spec; CTA principal → `#contact`; CTA secundario → `#services`; `proof` → `trust`.
- Archivos: `M src/components/hero/hero.astro`, modelo, diccionarios, `A scripts/home-copy.test.mjs`, `M scripts/content-motion.test.mjs` (destinos del Hero).
- Aceptación: AC01. Sin promesas de disponibilidad ni de resultados.

**T2.2 Problemas que resuelvo**
- Pasos: `outcomes.items` con `{ title, description }`; el componente renderiza 3 bloques (§4.1); se eliminan `body` y `closing`.
- Archivos: `M src/components/problem/problem.astro`, `M src/components/problem/problem.module.css`, modelo, diccionarios, `M scripts/home-copy.test.mjs`.
- Aceptación: tres resultados en ES/EN idénticos a la spec.

**T2.3 Servicios** (D13 para los rótulos)
- Pasos: 5 ítems en orden `SERVICE_IDS` con `signal`, `example` y `cta` contextual (“Consultar por este servicio”), con `href="#contact"` y `data-service={id}`. CTA de sección “Consultar por un proyecto” → `#contact`. Se elimina `iaNote`. Grilla de 3/2/1 columnas.
- Archivos: `M src/components/capabilities/capabilities.astro`, `M src/components/capabilities/capabilities.module.css`, modelo, diccionarios, `M scripts/home-copy.test.mjs`, `M scripts/task-10-source.test.mjs` (fallback a una columna).
- Aceptación: AC02 (cinco servicios, orden, sin precios ni promesas). La preselección se completa en T3.2.

**T2.4 Proyectos y experiencia** (D03, D04)
- Pasos: título e intro de la spec; fila compacta de Marfen con `projects.productLink` → `#products` (enlace interno, sin `target`). `ProductCard` acepta enlaces internos (sin `target="_blank"` cuando el `href` empieza con `#`). Ítems: experiencia según D03 (fallback: el contenido publicado hoy, con el trabajo atribuido al equipo) y consultorio según D04 (fallback: “Producto propio · En desarrollo”, sin enlace). Sin capturas, métricas ni problema/solución inventados: modo “resumen breve de experiencia verificable” de la spec.
- Archivos: `M src/components/professional-work/professional-work.astro`, `M src/components/product-card/product-card.astro`, modelo, diccionarios, `M scripts/home-copy.test.mjs`.
- Aceptación: AC03 y AC14 (evidencia verificable o fallback honesto); se distinguen producto propio y colaboración profesional.

**T2.5 Productos propios**
- Pasos: `products.title` de la spec; `MarfenCase` con descripción de la spec, eyebrow “Producto propio · En producción”, lista de rol actual, CTA “Conocer Marfen” → `https://marfen.com.ar/`; el título del caso pasa a H3. `Featured` deja de renderizar tarjetas secundarias.
- Archivos: `M src/components/featured/featured.astro`, `M src/components/marfen-case/marfen-case.astro`, modelo, diccionarios, `M scripts/home-copy.test.mjs`, `M scripts/home-source.test.mjs` (verdad de Marfen).
- Aceptación: AC03; un solo H2 en la sección; enlace verificado (200).

**T2.6 Cómo trabajo**
- Pasos: 4 pasos de la spec (título y descripción por separado, numeración `01`–`04`).
- Archivos: diccionarios, `M scripts/home-copy.test.mjs`, `D` del test de proceso en `scripts/task-6-source.test.mjs` (reemplazado).
- Aceptación: AC14 (la metodología explica alternativas a construir desde cero); no insinúa discovery gratuito ni mantenimiento incluido.

**T2.7 Sobre mí**
- Pasos: párrafo de la spec; CTA primario `about.primaryCta` → `#contact`; LinkedIn como secundario. Se conserva la foto.
- Archivos: `M src/components/experience-summary/experience-summary.astro`, modelo, diccionarios, `M scripts/home-copy.test.mjs`, `M scripts/task-6-source.test.mjs`.
- Aceptación: AC03; sin años, cargos ni clientes no comprobados.

**T2.8 Preguntas frecuentes**
- Pasos: `src/components/faq/faq.astro` + `faq.module.css` (A7, §4.1) con `section#faq[aria-labelledby]`, H2 y cada pregunta en H3. Insertar entre Sobre mí y Contacto.
- Archivos: `A src/components/faq/faq.astro`, `A src/components/faq/faq.module.css`, `M src/pages/index.astro`, `M src/pages/es/index.astro`, modelo, diccionarios, `M scripts/home-structure.test.mjs`, `M scripts/home-copy.test.mjs`.
- Aceptación: AC14 (FAQ completa en ambos idiomas y accesible) y el orden completo de la spec §2.

**T2.9 Limpieza de secciones fuera de la IA**
- Pasos: eliminar los componentes `fit` y `professional-case`, las claves `fit` y `professionalCase`, sus tipos y las pruebas obsoletas (`commercial-positioning.test.mjs`, `commercial-positioning-source.test.mjs`, caso profesional y Fit en `services-v1-source`/`task-6-source`). Mover a `home-structure.test.mjs` las aserciones que siguen vigentes (salida estática, sin rutas `/api`).
- Archivos: `D src/components/fit/*`, `D src/components/professional-case/*`, `D scripts/commercial-positioning*.test.mjs`, `M scripts/services-v1-source.test.mjs` (o `D`, si no queda nada vigente), `M scripts/task-6-source.test.mjs`, modelo, diccionarios.
- Aceptación: `rg -n "professionalCase|ProfessionalCase|\bFit\b"` sin resultados en `src/` y `scripts/`; G1 en verde.

**CP2 — Contenido completo ES/EN.** Revisión con capturas de ambos idiomas:
- Copy idéntico a los fixtures.
- Auditoría de afirmaciones: sin precios, plazos genéricos, garantías, soporte ilimitado, métricas, clientes ni testimonios.
- Primera persona y voseo profesional.
- Un H1 por página.

### Fase 3 — Contacto

**T3.1 Contrato de entrada y Action** (nivel de seguridad S1: cambia el parseo de input sin cambiar el boundary)
- Pasos:
  1. `R contact-project-type.mjs → contact-input.mjs`.
  2. Esquema `.strict()`: `name` 2–100 (trim), `email` ≤254 válido, `company` opcional ≤120, `service` opcional en `CONTACT_SERVICE_IDS`, `message` 10–2000 (trim), `locale` `en|es`, `website` honeypot, `submissionId` UUID.
  3. Mensajes de error localizados por campo y por `locale` (Anexo A).
  4. `buildContactEmail` agrega empresa y servicio (con rótulo localizado), conserva el escape HTML y la versión de texto plano.
  5. ``resend.emails.send({ ..., replyTo: input.email }, { idempotencyKey: `contact-${input.submissionId}` })``.
  6. `astro.config.mjs`: `security: { actionBodySizeLimit: 32 * 1024 }`.
  7. Confirmar en la documentación de Resend cómo responde una clave ya usada cuando el primer intento falló (ver R13).
- Archivos: `R src/actions/contact-project-type.mjs → src/actions/contact-input.mjs`, `M src/actions/index.ts`, `M astro.config.mjs`, `R scripts/contact-project-type.test.mjs → scripts/contact-input.test.mjs`, `M scripts/contact-action-source.test.mjs`.
- Aceptación: AC05 (validación del servidor, límites, secretos solo en el servidor). Pruebas unitarias de límites inferiores y superiores por campo, campos desconocidos rechazados, mensajes en ES/EN, email escapado, `replyTo` e `idempotencyKey` presentes.

**T3.2 Formulario** (D01, D07, D12)
- Pasos:
  1. Campos en el orden nombre, email, empresa, servicio y mensaje, con `minlength`/`maxlength`/`required` espejados del esquema; sufijo “(opcional)” en empresa y servicio.
  2. Opción vacía localizada desde el diccionario.
  3. `submissionId`: se genera con `crypto.randomUUID()` al cargar y se regenera tras un éxito. Ante un error se conserva, o se regenera según el resultado de T3.1 paso 7.
  4. Estados existentes con el copy de la spec. El error muestra la alternativa de contacto verificada (email y WhatsApp según D01).
  5. Aviso de privacidad (D07) junto al botón.
  6. Preselección: un clic en `[data-service]` fija el `<select>` y no mueve el foco.
  7. Tokens D12: `--site-danger` para errores y `--site-border-input` para límites de campos.
  8. Botón: “Enviar consulta”.
- Archivos: `M src/components/contact-cta/contact-cta.astro`, `M src/components/contact-cta/contact-cta.module.css`, `M src/layouts/Layout.astro` (tokens), modelo, diccionarios, `M scripts/contact-action-source.test.mjs`, `M scripts/home-copy.test.mjs`.
- Aceptación: AC05 (estados, prevención de doble envío, éxito solo con confirmación del backend) y AC06 (labels, errores perceptibles sin depender del color, contraste ≥3:1 en límites).

**T3.3 Pruebas de navegador del contacto**
- Pasos: `scripts/e2e/contact.e2e.mjs` con `node:test` + Playwright contra `astro dev` en `127.0.0.1` y un puerto libre (patrón de `export-cv.mjs`), sin variables de Resend:
  1. La validación del cliente bloquea envíos inválidos.
  2. Error del servidor → mensaje de error + alternativa visible + valores preservados + foco en el estado.
  3. Éxito, respuesta de la Action interceptada con `page.route` reproduciendo una respuesta real de éxito capturada del camino honeypot → mensaje de éxito + formulario reiniciado + `submissionId` nuevo.
  4. Doble clic → una sola petición.
  5. La preselección desde los servicios funciona.
  6. Un POST cross-origin a `/_actions/contact/` es rechazado (`checkOrigin`).
  7. Cambio de idioma conserva el hash.
  Script `"test:e2e": "node --test scripts/e2e/"`.
- Archivos: `A scripts/e2e/contact.e2e.mjs`, `A scripts/e2e/server.mjs` (helper de servidor), `M package.json`.
- Aceptación: AC05 y AC04 automatizados, salvo el envío real (T7.2).

**CP3 — Contacto seguro.** G1 + `pnpm test:e2e` + checklist de `security-review` sobre input, secretos y endpoint de la Action.

### Fase 4 — SEO y metadata

**T4.1 Metadata y datos estructurados** (D03)
- Pasos: title y description de la spec §6 en ambos idiomas; `ogImageAlt` coherente. JSON-LD: se mantiene `ProfilePage` + `Person`; `jobTitle` = descriptor profesional del footer; `headline` con un único separador acordado; `knowsAbout` = títulos de los 5 servicios en el idioma de la página; `worksFor` según D03 (recomendación: eliminar). Sin `Organization`, `Service` ni `FAQPage` (sin datos no verificables). Actualizar los valores esperados en `verify-services-v1-seo-output.mjs`; el nombre del comando `verify:seo` no cambia.
- Archivos: `M src/layouts/Layout.astro`, diccionarios, `M scripts/verify-services-v1-seo-output.mjs`, `M scripts/home-source.test.mjs` (SEO).
- Aceptación: AC08; `pnpm verify:seo` en verde con los valores nuevos.

**T4.2 Imagen social** (opcional, D14)
- Pasos: solo con aprobación, editar `public/og-image.svg` y regenerar `og-image.png` 1200×630 con el patrón documentado en `docs/superpowers/plans/2026-10-09-og-image-social-preview.md`.
- Archivos: `M public/og-image.svg`, `M public/og-image.png`, `M scripts/og-image.test.mjs`.
- Aceptación: `og-image.test.mjs` y `verify:seo` en verde; vista previa revisada en un validador de Open Graph.

**T4.3 Sitemap, robots, hreflang y redirecciones**
- Pasos: verificar que el sitemap y `robots.txt` no cambian; hreflang recíproco `/` ↔ `/es/` con `x-default` → `/` (D05); redirecciones `/en`, `/en/` y `/es` intactas. Sin cambios de código esperados.
- Aceptación: AC04 y AC08 registrados con la salida de `verify:seo` y `curl -I` sobre el build de preview.

**CP4 — SEO.** G1 en verde y resultados registrados.

### Fase 5 — Medición

**T5.1 Taxonomía de eventos**

| Evento | Disparador | Parámetros | Reemplaza |
|---|---|---|---|
| `contact_cta_click` | CTA del Hero, “Contacto” de la navegación, CTA de sección de Servicios, CTA de Sobre mí | `placement` (`hero`, `nav`, `services`, `about`), `locale` | `contact_cta_clicked` |
| `service_cta_click` | “Explorar servicios” del Hero y CTA contextual de cada tarjeta | `placement` (`hero`, `service_card`), `service_id` (solo en tarjetas), `locale` | `services_cta_clicked` |
| `product_click` | CTA externo de Marfen | `placement` (`products`), `locale` | `marfen_clicked` |
| `external_contact_click` | Email y WhatsApp del contacto, email del footer, email del estado de error, LinkedIn en Sobre mí y footer | `channel` (`email`, `whatsapp`, `linkedin`), `placement`, `locale` | `email_clicked`, `whatsapp_clicked`, `linkedin_clicked` |
| `contact_submit_success` | Respuesta de la Action sin error, una vez por `submissionId` | `locale`, `service_id` (si se eligió) | `form_submitted` |
| `contact_submit_error` | Error de validación del servidor o de envío | `locale` | — |
| `service_view` | No se implementa: no existe una vista de servicio diferenciada | — | — |

Se dejan de enviar `case_clicked`, `github_clicked`, `x_clicked`, `language_changed` y `form_started`: no pertenecen a la taxonomía de la spec y no son señales comerciales. Las series históricas de Vercel con los nombres viejos se cortan en la fecha de publicación (anotarlo en T7.4).

- Pasos: atributos `data-analytics-event` + `data-analytics-placement`, `data-analytics-service-id` y `data-analytics-channel`. El listener construye el payload solo con la lista blanca `placement`, `service_id`, `channel` y `locale`; ignora cualquier otro atributo. El script de contacto emite `document.dispatchEvent(new CustomEvent("contact:result", { detail: { status, serviceId, submissionId } }))`; el listener lo traduce y deduplica con un `Set` de `submissionId`.
- Archivos: `M src/components/analytics/analytics-events.astro`, `M` de `hero`, `navbar`, `capabilities`, `marfen-case`, `experience-summary`, `contact-cta` y `footer` (`.astro`), `A scripts/analytics-contract.test.mjs`, `M scripts/home-source.test.mjs` (taxonomía vieja eliminada).
- Aceptación: AC09 (sin PII por construcción y sin duplicados).

**T5.2 Pruebas de medición**
- Pasos: `scripts/e2e/analytics.e2e.mjs`: `addInitScript` reemplaza `window.va` por un recolector. Se verifica cada evento y sus parámetros; que no aparezca ningún valor de nombre, email, empresa ni mensaje en ningún payload; que haya `contact_submit_success` una sola vez por envío confirmado y ninguno al hacer clic con un envío fallido; que haya `contact_submit_error` ante un error.
- Archivos: `A scripts/e2e/analytics.e2e.mjs`.
- Aceptación: AC09 automatizado.

**T5.3 Disponibilidad de eventos en Vercel** (D06)
- Pasos: verificar el plan y el panel Events de Web Analytics. Si es Hobby: documentar la brecha (las páginas vistas sí se registran, los eventos no) y la propuesta (§13, D06) sin desplegar otro proveedor.
- Aceptación: AC09, brecha documentada o eventos visibles en el preview.

**CP5 — Medición.** G1 + `test:e2e` en verde; decisión D06 registrada.

### Fase 6 — QA integral y documentación

**T6.1 Accesibilidad**
- Automático: estructura de headings y landmarks en `report.json`; script de contraste en Playwright que calcula ratios de texto y límites de inputs desde estilos computados (sin dependencias nuevas); auditoría de accesibilidad de Lighthouse (T6.3).
- Manual: recorrido completo con teclado en ES y EN (orden de foco, foco visible, menú móvil, skip link, formulario y anuncios de estado); lector de pantalla (Orca en Linux o VoiceOver si hay acceso) sobre navegación y formulario; zoom al 200 % y reflow a 320 px; `prefers-reduced-motion: reduce`.
- Aceptación: AC06 con evidencia registrada. No se declara certificación.

**T6.2 Validación visual responsive** → §10.

**T6.3 Performance** (D09)
- Pasos: presupuesto (§11, G5); Lighthouse del candidato en las mismas condiciones que T0.5; comparar medianas.
- Aceptación: AC11.

**T6.4 Documentación**
- Pasos: actualizar `README.md` (posicionamiento, rutas, orden de secciones, contrato de diccionarios, contacto y variables, taxonomía de eventos, comandos `test:e2e` y `qa:screens`, versión de Node, estado del camino Docker). Actualizar §0.1 de este plan.
- Archivos: `M README.md`, `M docs/plans/IMPLEMENTATION_PLAN.md`.

**T6.5 Revisión de código y seguridad**
- Pasos: `code-review` en dos ejes (Standards + Spec contra este plan y la spec 1.1). `security-audit` al cierre con nivel S1 (parseo de input en la Action, sin cambios de autenticación ni de secretos); si `python3 ~/.claude/scripts/security-tier.py --repo .` devuelve un piso mayor, prevalece. Opcional: una pasada de `impeccable critique`/`audit` sobre el preview local. Según el workflow global, la revisión de diseño y la de seguridad se corren con el modelo Fable.
- Aceptación: sin hallazgos `confirmed` abiertos; los `needs_validation` quedan listados en el reporte de cierre.

**CP6 — Release candidate.** G1–G6 en verde, capturas comparadas, Lighthouse comparado, README actualizado y decisiones cerradas.

### Fase 7 — Validación y publicación

**T7.1 Validación con 3–5 personas del ICP** (AC12)
- Pasos: compartir el preview o capturas con 3–5 personas cercanas al ICP (empresas de servicios o distribuidoras). Tareas sin ayuda: “¿Qué ofrece este sitio?”, “¿Para quién?”, “¿Cómo contactarías?”, “¿Qué te frenaría a escribir?”. Registrar respuestas literales y fricciones en `docs/plans/VALIDATION_LOG.md` (solo datos reales). Ajustar el copy si hay un patrón y repetir CP2 sobre lo cambiado.

**T7.2 Preview y prueba real de contacto** (D10, D02)
- Pasos: con autorización, `git push -u origin feat/commercial-consulting-v1` → deployment de preview de Vercel. Verificar las variables de Resend en Preview. Hacer el checklist de §14.2 en la URL de preview, incluido un envío real sintético y su recepción.

**T7.3 Aprobación y publicación** → §14.

**T7.4 Verificación posterior** → §14.3.

---

## 8. Matriz de trazabilidad

| AC | Criterio (resumen) | Tareas | Verificación |
|---|---|---|---|
| AC01 | Hero y navegación con el posicionamiento; CTA principal → contacto, secundario → servicios (ES/EN) | T1.3, T2.1 | `home-copy`, `home-structure`, E2E de navegación |
| AC02 | Cinco servicios, orden, copy localizado, sin precios ni promesas | T2.3 | `home-copy`, auditoría de afirmaciones CP2 |
| AC03 | Experiencia, productos y sobre mí con identidad, evidencia real, enlaces válidos | T2.4, T2.5, T2.7 | `home-copy`, `curl` de enlaces externos, CP2 |
| AC04 | Rutas y enlaces funcionan o redirigen; idioma conserva el contexto | T1.2, T1.4, T4.3 | `verify:seo`, `report.json` (anclas), E2E de idioma, `curl -I` en preview |
| AC05 | Validación cliente y servidor, envío real controlado, estados, sin doble envío, secretos protegidos | T3.1, T3.2, T3.3, T7.2 | `contact-input`, `contact-action-source`, `contact.e2e`, envío real en preview |
| AC06 | Teclado, foco, labels, semántica, contraste AA, reduced motion | T1.4, T2.5, T3.2, T6.1 | Script de contraste, Lighthouse a11y, checklist manual |
| AC07 | Responsive 320–1440 sin regresiones relevantes | T6.2 | `qa:screens` baseline vs candidato (§10) |
| AC08 | Metadata, canonical, hreflang, sitemap, robots, preview social | T4.1–T4.3 | `verify:seo`, validador de Open Graph |
| AC09 | Medición sin PII ni duplicados; brecha documentada si falta | T5.1–T5.3 | `analytics-contract`, `analytics.e2e`, D06 |
| AC10 | Lint, typecheck, tests y build registrados; pruebas dirigidas | T0.3, T1.1, T3.3, T5.2 | G1 + G2 por tarea, registro en §0.1 |
| AC11 | Lighthouse móvil ≥90 sin regresión material; CWV de campo cuando haya datos | T0.5, T6.3, T7.4 | Medianas Lighthouse; Speed Insights a 28 días |
| AC12 | Comprensión validada con 3–5 personas del ICP | T7.1 | `VALIDATION_LOG.md` |
| AC13 | Preview revisado, aprobación explícita, rollback documentado, contacto verificado tras publicar | T7.2–T7.4 | §14 |
| AC14 | FAQ completa y accesible; casos con evidencia o fallback honesto; metodología con alternativas | T2.4, T2.6, T2.8 | `home-copy`, CP2 |

---

## 9. Estrategia de testing

| Capa | Herramienta | Alcance | Comando |
|---|---|---|---|
| Contratos de contenido | `node:test` + fixtures de la spec | Copy exacto ES/EN por sección, orden, IDs, un H1, navegación, ausencia de afirmaciones prohibidas (regex de `USD`, `garantiz`, `24/7`, `ilimitado`, `%`) | `pnpm test` |
| Paridad i18n | `node:test` | Claves, largos e IDs iguales en ES/EN; strings no vacíos | `pnpm test` |
| Unidad | `node:test` | Esquema de contacto (bordes por campo), mensajes localizados, serialización del email, payload de analytics con lista blanca | `pnpm test` |
| Tipos | `astro check` | Modelo de diccionario, props de componentes | `pnpm check` |
| Build y SEO | `astro build` + `verify:seo` | HTML generado: metadata, hreflang, JSON-LD, sitemap, robots, límite estático/Action | `pnpm build && pnpm verify:seo` |
| Navegador | Playwright (ya instalado) + `node:test` | Navegación, anclas, idioma con hash, preselección, estados del formulario, doble envío, `checkOrigin`, eventos sin PII | `pnpm test:e2e` |
| Visual | `scripts/qa/capture-screens.mjs` | 7 anchos × 2 idiomas, overflow, objetivos táctiles, consola | `pnpm qa:screens` |
| Performance y a11y de laboratorio | Lighthouse (D09) | Móvil, 3 corridas, mediana | Comando documentado en T0.5 |
| Manual | Checklist | Teclado, lector de pantalla, zoom, envío real, validación con el ICP | CP6, T7.1, T7.2 |

Pruebas que se mantienen: `cv-source`, `cv-localization`, `og-image`, `verify-services-v1-seo-output.test.mjs`, `task-10-source` (actualizada) y el test de motion de `content-motion`. Las que se reemplazan se listan en T1.2, T2.6, T2.9 y T5.1. Regla: ninguna prueba se borra sin que su aserción vigente pase a otro archivo o sin justificar en el commit por qué dejó de ser requisito.

---

## 10. Validación visual responsive

1. Capturar el candidato con `pnpm qa:screens` contra el build local (`.vercel/output/static` en `127.0.0.1:4322`) en `.qa/candidate-<sha>/`. Para el formulario, capturar además la sección de contacto en `astro dev` con estados de error y éxito.
2. Anchos: 320, 375, 768, 1024 y 1440 (spec) + 900 y 1100 (transición del menú y del descriptor del header).
3. Criterios automáticos (`report.json`): sin overflow horizontal, sin anclas rotas, sin objetivos <24 px, sin errores de consola fuera de `/_vercel/*`, un H1.
4. Revisión manual lado a lado con `.qa/baseline-6952e97/`. Se espera que el contenido cambie. Son regresiones: tipografía, espaciado o tokens distintos a los de §1.5 fuera de los tokens aprobados en D12; solapamientos; CTA tapados o fuera de pantalla; texto truncado; tarjetas de alturas incoherentes en una misma fila; menú móvil que no abre o no cierra.
5. Evidencia: lista de capturas revisadas y hallazgos en §0.1 (Notas de T6.2). Las capturas quedan fuera de Git (`.qa/`).

---

## 11. Quality gates y checkpoints

| Gate | Contenido | Cuándo |
|---|---|---|
| G1 Estático | `pnpm test` · `pnpm check` (0 errores, 0 warnings nuevos) · `pnpm build` · `pnpm verify:seo` · `git diff --check` | Cierre de cada tarea |
| G2 Navegador | `pnpm test:e2e` · `pnpm qa:screens` sin hallazgos automáticos | Desde T3.3, en cada tarea que toque UI |
| G3 Contenido | Copy = fixtures; auditoría de afirmaciones; voseo y primera persona; ES/EN equivalentes en intención | CP2 y antes de CP6 |
| G4 Accesibilidad | T6.1 completo | CP6 |
| G5 Performance | JS empaquetado de la Home ≤ 15 KB sin comprimir (hoy 13.2 KB); CSS ≤ 25 KB (hoy 21.4 KB); sin fuentes ni pesos nuevos; HTML ≤ 10 KB gzip por página; Lighthouse móvil Performance ≥ 90 y sin caída de más de 3 puntos frente al baseline; CLS ≤ 0.1 | CP6 |
| G6 Revisión | `code-review` + `security-review` (CP3) + `security-audit` S1 sin `confirmed` | CP3 y CP6 |

Checkpoints con el usuario: **CP0** (decisiones y baseline), **CP2** (contenido completo con capturas ES/EN), **CP6** (release candidate) y **T7.3** (go/no-go de publicación). CP1, CP3, CP4 y CP5 son técnicos: se reportan, pero no bloquean si los gates están verdes.

---

## 12. Riesgos y mitigaciones

| ID | Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|---|
| R1 | El envío real no funciona en producción (variables ausentes o dominio no verificado) | Media | Alto | T0.6 temprano; prueba real en preview (T7.2); bloqueo de lanzamiento |
| R2 | Plan Hobby: los eventos personalizados no se registran | Media | Medio | D06; el pipeline manual es la medición principal; páginas vistas igual disponibles |
| R3 | Afirmaciones no verificadas publicadas (consultorio, DamSquad, “usuarios reales” de Marfen) | Media | Alto | D03, D04; auditoría de afirmaciones en CP2 y CP6 |
| R4 | Publicar información de empleadores o de sus clientes sin autorización | Media | Alto | D03: solo información pública, trabajo atribuido al equipo y sin datos de clientes |
| R5 | El mercado hispano entra por `/` en inglés | Alta | Medio | D05: compartir siempre `/es/`; sin redirecciones automáticas |
| R6 | La navegación de 5 ítems + descriptor satura entre 881 y 1100 px | Media | Bajo | Capturas a 900/1100; ocultar el descriptor en ese rango |
| R7 | El recambio de pruebas oculta regresiones | Media | Medio | Regla de §9; paridad y fixtures; pruebas de navegador nuevas |
| R8 | Una página cacheada durante el deploy envía campos viejos (`projectType`) y recibe error | Baja | Bajo | El error muestra la alternativa de contacto; ventana corta. No se mantiene compatibilidad de campos para no ampliar el esquema |
| R9 | Más spam por un formulario más visible | Media | Medio | Honeypot, límites, `checkOrigin`, límite de cuerpo, idempotencia; WAF si el plan lo permite (D08); revisar la bandeja la primera semana |
| R10 | Obligaciones de privacidad (Ley 25.326) mal cubiertas | Media | Alto | D07: aviso con el tratamiento real, sin política ficticia; revisión legal antes de publicar la política |
| R11 | Variación de Lighthouse confunde la comparación | Alta | Bajo | Misma máquina, build y Chrome; mediana de 3 corridas |
| R12 | Diferencias de Node entre local, CI y Vercel | Baja | Medio | T0.2 |
| R13 | Resend cachea un fallo bajo una `idempotencyKey` e impide reintentar | Baja | Medio | Verificar en T3.1; si ocurre, regenerar la clave cuando el error es definitivo y conservarla solo ante fallos de red ambiguos |
| R14 | Pérdida de los documentos sin seguimiento del usuario | Baja | Alto | Sin `git clean` ni `stash -u`; commitearlos solo con D15 |
| R15 | El copy de la spec no fue validado con el mercado | Alta | Medio | T7.1 antes de publicar; iterar solo con evidencia |

---

## 13. Decisiones pendientes

| ID | Decisión | Recomendación | Fallback si no hay respuesta | Bloquea |
|---|---|---|---|---|
| D01 | Canal primario y canales visibles | Formulario como canal primario + email visible. WhatsApp solo si `5493855205726` se confirma como línea comercial | Formulario + email; WhatsApp oculto (la spec lo condiciona a un número comercial confirmado) | T3.2 |
| D02 | Bandeja de destino y prueba real | Mantener la casilla actual en V1. Autorizar un envío sintético en producción (T0.6) y otro en preview (T7.2) | Solo verificar la presencia de las variables en Vercel; el lanzamiento queda bloqueado hasta la prueba real | T0.6, T7.2 |
| D03 | Mención de Dam Squad (Proyectos y `worksFor`) | Quitar `worksFor` del JSON-LD. En Proyectos, mantener la experiencia atribuida al equipo y sin datos de clientes | Igual a la recomendación (opción más conservadora) | T2.4, T4.1 |
| D04 | Mostrar el producto de consultorios | Mantenerlo en Proyectos como “Producto propio · En desarrollo”, sin enlace ni funcionalidades | Mantenerlo como está publicado hoy | T2.4 |
| D05 | Idioma de `/` | Mantener `/` EN y `/es/` ES; usar `https://mgalvan.dev/es/` en prospección, bios y firmas | Igual | — |
| D06 | Plan de Vercel y eventos | Verificar el plan. En Hobby, mantener las llamadas `track` (inocuas), medir conversiones con el pipeline manual y reevaluar un upgrade cuando haya volumen | Implementar igual la taxonomía y documentar la brecha | T5.3 |
| D07 | Aviso de privacidad y política | Publicar el aviso breve del Anexo A (finalidad + Resend como proveedor de envío). Agregar la página de política solo tras revisión legal | Aviso breve sin enlace a una política | T3.2 |
| D08 | Rate limiting en Vercel Firewall | Verificar la disponibilidad en el plan; si existe, una regla sobre `/_actions/contact/` (por ejemplo, 5 por IP cada 10 minutos) | Sin rate limiting; mitigaciones de R9 | — |
| D09 | Herramienta de Lighthouse | Ejecutar la CLI de Lighthouse fijada con `pnpm dlx lighthouse@<versión>` usando el Chromium de Playwright, sin agregarla al proyecto | PageSpeed Insights sobre producción (baseline) y preview (candidato), con la advertencia de condiciones distintas | T0.5, T6.3 |
| D10 | Autorización de commits, push y deployments | Rama `feat/commercial-consulting-v1`, un commit por tarea en local; push y preview solo en T7.2; merge a `main` solo en T7.3 | Trabajo sin commits hasta autorización explícita | T0.1, T7.2, T7.3 |
| D11 | Descriptor del header | “Consultoría tecnológica y desarrollo de software” / “Independent software consulting” (categoría pública y title EN) | Mantener el rol actual del footer | T1.3 |
| D12 | Tokens nuevos | `--site-danger: #f87171` (≈6.5:1 sobre las superficies) y `--site-border-input: #737373` (≈4:1 sobre `#111`) | Errores con prefijo textual “Error:” en el color de texto actual; bordes sin cambios (queda la brecha de 1.4.11 documentada) | T3.2 |
| D13 | Microcopy no definida por la spec | Aprobar el Anexo A | Usar el Anexo A tal cual, marcado como propuesta | T2.3, T3.1, T3.2 |
| D14 | Imagen social | No cambiarla en V1: su texto es neutral | Sin cambios | T4.2 |
| D15 | Documentos sin seguimiento | Commitear `docs/business/`, `docs/product/` y este plan en un commit `docs:` separado al iniciar T0.1; dejar el plan del 10/11 como histórico (commitearlo con un encabezado “Superado por WEBSITE_SPEC 1.1”, o no versionarlo) | No versionarlos; no tocarlos | T0.1 |
| D16 | Camino Docker/nginx roto | Fuera de alcance; documentarlo como no soportado en el README y decidir aparte si se corrige o se elimina | Documentarlo | T6.4 |

### 13.1 Resoluciones (30/11/2026)

| ID | Resolución |
|---|---|
| D01 | Marco confirmó que `5493855205726` es su WhatsApp comercial: se mantiene junto al formulario y el email |
| D02 | Prueba real autorizada y hecha en producción (versión anterior) el 30/11/2026 a las 15:51 UTC: la Action respondió 200 y mostró éxito, así que Resend aceptó el envío. Marco confirmó la recepción del email. Repetir con el código nuevo en el preview y tras publicar |
| D03 | Aprobada la opción conservadora: sin `worksFor` en el JSON-LD; Dam Squad mencionado como trabajo en equipo, sin datos de clientes. `home-copy.test.mjs` impide reintroducirlos |
| D04 | Fallback: consultorio como “Producto propio · En desarrollo” en Proyectos |
| D05 | Fallback: `/` EN y `/es/` ES; compartir `/es/` en prospección |
| D06 | Plan Hobby: Vercel no registra eventos personalizados. La taxonomía queda implementada (llamadas inocuas) y la brecha documentada; las conversiones se miden en el pipeline manual. Reevaluar Pro cuando haya volumen |
| D07 | Aviso de privacidad del Anexo A aprobado; sin página de política hasta revisión legal |
| D08 | Sin respuesta: sin rate limiting. Mitigaciones de R9 activas (honeypot, límites, origen, cuerpo de 32 KB, idempotencia) |
| D09 | Sin respuesta; el fallback (PSI) no estuvo disponible por cuota agotada. Se midió laboratorio local equivalente con Playwright y throttling de CDP (§16). Lighthouse queda para después de publicar en pagespeed.web.dev |
| D10 | Trabajo en `main` local con un commit por unidad verde; Marco hace el push. Un push a `main` despliega directo a producción (sin preview): ver §14 |
| D11 | Fallback: el header conserva el rol actual y lo oculta por debajo de 1100 px para no saturar la navegación |
| D12 | Aplicado solo `--site-border-input: #737373` (gris neutro de la misma escala) porque corrige una falla WCAG 1.4.11 verificada (1.8:1 → 4:1). Sin color rojo: los errores usan texto en `--site-text`, peso 600 y borde de 2 px en el campo |
| D13 | Fallback: Anexo A tal cual, más el mensaje prellenado de WhatsApp (Anexo A, última fila) |
| D14 | Sin cambios en la imagen social |
| D15 | Resuelta en §17.6: se versionan la spec (copia saneada) y este plan; los documentos de negocio y el plan del 10/11 quedan fuera del repositorio público |
| D16 | Documentado como no soportado en el README |

---

## 14. Estrategia de publicación y rollback

### 14.1 Prerrequisitos

CP6 aprobado; D01–D13 cerradas o con su fallback aceptado; variables de Resend presentes en Preview y Production; T7.1 completada; autorización explícita para push (D10); ID del deployment de producción vigente anotado aquí antes del merge: `<pendiente>`.

### 14.2 Preview

Con D10 el trabajo está en `main` local y **un push a `origin/main` publica directo en producción**. Recomendación: primero `git push origin main:refs/heads/preview-consulting-v1` (una rama remota nueva) para obtener un preview de Vercel, hacer este checklist ahí y recién después `git push origin main`. Si se prefiere publicar directo, hacer el checklist en producción inmediatamente después del push y tener a mano el rollback (§14.4).

1. Push de la rama de preview → deployment de preview de Vercel.
2. Sobre la URL de preview:
   - Rutas `/`, `/es/`, `/cv/en/`, `/cv/es/` en 200.
   - `/en`, `/en/` y `/es` redirigen como en §1.3; `X-Robots-Tag` de los PDF presente.
   - G2 apuntando al preview.
   - Envío real sintético (“TEST mgalvan.dev — no responder”) y recepción con `replyTo` correcto.
   - Si D06 lo permite, eventos visibles en el panel.
   - Revisión visual en un dispositivo móvil real.
3. Si hay Deployment Protection, verificar que el formulario funcione autenticado en el preview (la Action es del mismo origen).
4. Presentar el resultado → **go/no-go explícito** de Marco.

### 14.3 Producción y verificación posterior

1. Marco ejecuta `git push origin main` (los commits ya están en `main` local).
2. Esperar el deployment de producción y verificar:
   - Rutas, redirecciones y headers con `curl -I`.
   - Title, description, canonical, hreflang y JSON-LD del HTML publicado.
   - Una prueba real de contacto controlada.
   - Ausencia de errores de consola.
   - Vista previa social en un validador.
3. Registrar en §0.1 la fecha, el SHA y el ID del deployment, y el corte de series de eventos (T5.1).
4. A los 28 días: Core Web Vitals de campo en Speed Insights (p75 de LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1) si hay datos suficientes.

### 14.4 Rollback

- **Disparadores:** el contacto no entrega mensajes, rutas o redirecciones rotas, regresión visual grave, una afirmación no verificada publicada.
- **Primera opción:** Instant Rollback en Vercel al deployment anotado en §14.1 (verificar el alcance según el plan de la cuenta).
- **Segunda opción:** `git revert` del rango publicado en `main` + push (con autorización) → nuevo deployment.
- **Contingencia de contacto:** mientras se resuelve, el email sigue visible en la sección de contacto y en el footer.
- Después del rollback, repetir los pasos 2 y 3 de §14.3 sobre la versión restaurada.

---

## 15. Fuera de alcance

Blog, CMS, ecommerce, reservas, chatbot, páginas por industria o por servicio, pricing público, nueva marca o paleta, animaciones nuevas, captura de UTM en el formulario (se registra la fuente en el pipeline manual), página 404 propia, CSP, consolidación de estilos, cambios en el CV, cambios en Marfen, migración de stack, ESLint, `AGENTS.md` (se puede proponer después), reparación del camino Docker (D16).

---

## 16. Registro de ejecución (30/11/2026)

### 16.1 Commits en `main` local (sin push)

| Commit | Contenido | Tareas |
|---|---|---|
| `616db44` | Alinea el test previo en rojo con el separador actual | T0.3 |
| `e043263` | Scripts `qa:screens` y `qa:lab`; `.qa/` ignorado | T0.4 |
| `29f7e6a` | Scroll antes de las capturas para cargar imágenes lazy | T0.4 |
| `0ef0f80` | Reposicionamiento completo: estructura, navegación, copy, FAQ, contacto, SEO, limpieza y contratos | T1.1–T4.1 |
| `bbd5ad2` | Taxonomía de eventos con parámetros en lista blanca | T5.1–T5.2 |
| `3520999` | Pruebas de navegador; `aria-label` de los CTA de servicio | T3.3, T5.2 |
| `f0605c9` | Pruebas de accesibilidad automatizadas | T6.1 |
| `4339609` | README | T6.4 |
| `2b6c095` | Endurecimiento de la revisión de seguridad: log de fallos sin PII, honeypot largo, JSON-LD escapado | T6.5 |
| `b595eac` | Estado en live region persistente, sin conteo de honeypots, `submissionId` renovado ante fallo del servidor | T6.5 |
| `6b9b6d6` | Navegación contigua, tipo `Locale` compartido, paridad del `.d.mts` | T6.5 |
| `29b9b4b` | README del contacto | T6.5 |

### 16.2 Desvíos respecto del plan

- **Commits agrupados en F1–F4.** El contrato del diccionario cambia de forma atómica (modelo, ES, EN, componentes y formulario dependen entre sí), así que no había estados intermedios verdes por tarea. Se priorizó que cada commit deje los gates en verde.
- **Selector de idioma sin atributo `lang`.** Su `aria-label` está en el idioma de la página; marcarlo con el otro idioma haría que el lector de pantalla lo pronuncie mal.
- **CTA de servicio con `aria-label`** en lugar de texto oculto: Chromium agregaba un espacio antes de los dos puntos en el nombre accesible. La utilidad `.visually-hidden` se eliminó por no tener uso.
- **Idempotencia por hash de contenido** (`submissionId` + campos) en lugar del `submissionId` solo: Resend responde 409 si se reutiliza una clave con otro contenido, lo que habría bloqueado reenvíos editados (R13 resuelto).
- **Validación del cliente propia** (`novalidate` + mensajes del diccionario) en lugar de la nativa: los mensajes nativos salen en el idioma del navegador, no en el de la página.
- **E2E con `ASTRO_DEV_BACKGROUND=1` y `--ignore-lock`.** Astro 7 detecta entornos de agente IA y arranca `astro dev` como daemon; las pruebas fuerzan primer plano y no interfieren con otro `astro dev` en curso.
- **Lighthouse sustituido por laboratorio propio** (D09).
- **Historial reescrito antes del push.** El commit de capturas original arrastró por error borrados y renombres que estaban en el índice. Se reconstruyó la serie (sin cambiar el árbol final, `git diff` vacío contra el HEAD anterior `19b627a`), así que los SHAs cambiaron: `29f7e6a` contiene solo su script y `0ef0f80` incluye los borrados con la justificación de cada test eliminado.
- **Selector de idioma después de “Contacto”**, para que los cinco ítems de la spec queden contiguos.

### 16.3 Resultados de los gates (HEAD `29b9b4b`, Node 24.14.0)

| Gate | Resultado |
|---|---|
| `pnpm test` | 95/95 |
| `pnpm test:e2e` | 18/18 (navegación, contacto, analytics, accesibilidad) |
| `pnpm check` | 0 errores, 0 warnings, 1 hint previo (`scripts/export-cv.mjs:42`) |
| `pnpm build` | OK |
| `pnpm verify:seo` | OK, con titles nuevos, `headline`, `knowsAbout` por idioma y sin `worksFor` |
| `git diff --check` | OK |
| `pnpm qa:screens` | Sin hallazgos en 7 anchos × 2 idiomas |
| Contraste | Texto AA y bordes de campos ≥ 3:1 en ES/EN a 375 y 1280 px; la prueba falla si se reintroduce `#404040` (verificado) |

### 16.4 Performance de laboratorio (misma máquina, `python3 -m http.server`, mediana de 5 corridas, CPU ×4, 150 ms RTT, 1.6 Mbps)

| Ruta | Versión | FCP | LCP | CLS | TBT | Transferencia | Requests |
|---|---|---|---|---|---|---|---|
| `/` | Baseline `6952e97` | 576 ms | 576 ms | 0.012 | 0 ms | 179 KB | 12 |
| `/` | Candidato | 588 ms | 588 ms | 0.000 | 0 ms | 171 KB | 11 |
| `/es/` | Baseline `6952e97` | 556 ms | 556 ms | 0.011 | 0 ms | 180 KB | 12 |
| `/es/` | Candidato | 560 ms | 560 ms | 0.000 | 0 ms | 171 KB | 11 |

Presupuesto G5: JS empaquetado 15.1 KB (≤ 15 KB con margen mínimo), CSS 23.1 KB, HTML 8.0/8.2 KB gzip. Sin fuentes nuevas. Son métricas de laboratorio sin compresión ni CDN: sirven para comparar, no equivalen a Lighthouse ni a datos de campo.

### 16.5 Pendientes para Marco

1. ~~Confirmar que llegó el email de la prueba del 30/11 (D02)~~: confirmado.
2. ~~Decidir D03~~: aprobada la opción conservadora.
3. ~~Confirmar las afirmaciones de Marfen~~: aprobadas y protegidas por `home-copy.test.mjs`.
4. Revisar la ubicación de “ES/EN” después del botón “Contacto” y el rol del header oculto por debajo de 1100 px.
5. Validación con 3–5 personas del ICP (T7.1) antes de publicar.
6. Push (D10, §14.2) y verificación posterior: rutas, una consulta real de prueba con el código nuevo, Lighthouse móvil en pagespeed.web.dev.
7. Lector de pantalla en un dispositivo real (§17.5). El zoom al 200 % ya está verificado.
8. Regla de rate limiting del WAF de Vercel (§17.3), sin costo en Hobby.

### 16.6 Revisiones de cierre (T6.5)

Nivel de seguridad: la herramienta `security-tier.py` devolvió S3 por señales de tooling de desarrollo (un `spawn` fijo de `astro dev` en las pruebas, una sesión CDP en `qa:lab`, escrituras de archivos en `scripts/qa`, la palabra `role` en diccionarios y `crypto.randomUUID`). Ninguna llega a producción. El único cambio desplegable de riesgo es el parseo de input de la Action, sin cambios de boundary ni de secretos, así que se trató como **S1**.

**Seguridad (Fable, solo lectura):** sin hallazgos `confirmed`.

| Veredicto | Tema | Resolución |
|---|---|---|
| needs_validation | `import.meta.env.RESEND_*` se resuelve en el build: sin las variables en el entorno de build, el envío desaparece del bundle | Comportamiento previo; producción funciona (T0.6). Verificar con la consulta real después del push. Mejora futura: `astro:env` con `getSecret` |
| needs_validation | `checkOrigin` detrás del proxy de Vercel | Probar en producción: POST con `Origin` ajeno → 403 (el e2e lo verifica en dev) |
| hardening | Sin rate limiting | Regla WAF recomendada en §17.3 |
| hardening | Filas falsas en la versión de texto del email | Aceptado: es un riesgo inherente al formulario y el mensaje va al final |
| hardening | El `catch` descartaba errores de Resend | Corregido en `2b6c095` (log sin PII) |
| hardening | `<` sin escapar en el JSON-LD | Corregido en `2b6c095` |
| hardening | Honeypot largo devolvía error | Corregido en `2b6c095` |

**Code review (Standards + Spec):** el copy, el orden, los campos, la metadata y los eventos coinciden con la spec.

| Severidad | Hallazgo | Resolución |
|---|---|---|
| alta | El commit de capturas arrastraba borrados y renombres y dejaba el árbol roto | Historial reconstruido (§16.2) |
| media | El commit del reposicionamiento es grande y se trabajó en `main` | `main` responde a D10. El tamaño es un desvío documentado (§16.2) |
| media | Un honeypot contaba como conversión | Corregido en `b595eac` y cubierto en e2e |
| media | El estado “enviando” no se anunciaba (`aria-busy` y live region oculta) | Live region persistente en `b595eac` |
| media | El e2e de éxito usaba el atajo del honeypot | Ahora reproduce una respuesta real de éxito; el honeypot tiene su propio test |
| baja | Doble anuncio del error (`role=alert` + foco) | Queda solo el foco |
| baja | R13: un reintento podía quedar atado a un error cacheado | Se renueva el `submissionId` cuando el servidor responde con fallo; ante errores de red se conserva para deduplicar |
| baja | Selector de idioma entre ítems de la navegación | Movido después de “Contacto” |
| baja | `decodeURIComponent` podía lanzar con hashes mal formados | Eliminado |
| baja | Tipos duplicados o sin uso | `Locale` compartido, `ContactServiceId` en uso y test de paridad del `.d.mts` |
| baja | `lang` en el enlace de idioma | No aplicado (§16.2) |
| baja | Sin prefijo “Error:” | No aplicado: los errores no dependen del color (texto, `aria-invalid` y borde de 2 px) |
| baja | Afirmaciones sobre usuarios de Marfen | Aprobadas por Marco y protegidas por test |
| baja | Rama enlazada de `ProductCard` sin uso y fallback de UUID | Se conservan: el componente es genérico y el fallback cubre navegadores sin `randomUUID` |

---

## 17. Verificación previa al preview (30/11/2026)

Decisiones aprobadas por Marco para el cierre: D03 conservadora; afirmaciones de Marfen sobre iteración con usuarios y uso cotidiano se mantienen; Vercel Hobby y pipeline manual sin servicios adicionales; alcance funcional y visual sin cambios.

### 17.1 Diff `origin/main..main` e historial

- 64 archivos: 19 agregados, 33 modificados y 12 eliminados (7 archivos de test reemplazados, `contact-project-type.mjs` renombrado a `contact-input.mjs`, y los componentes `fit` y `professional-case`). Todos pertenecen al reposicionamiento, sus pruebas, la QA o la documentación.
- Sin cambios en: `public/`, CV (`src/pages/cv`, `src/data/cv`, `src/components/cv`, `CVLayout`), `vercel.json`, `Dockerfile`, `nginx.conf`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json` y `.nvmrc`. `package.json` solo suma los scripts `test:e2e`, `qa:screens` y `qa:lab`; sin dependencias nuevas.
- Reconstrucción del historial verificada con `git range-diff` contra la serie original (que sigue accesible en el reflog como `19b627a`): los commits posteriores al reposicionamiento son parche por parche idénticos (`=`), el árbol de `0ef0f80` es idéntico al del commit original y `29f7e6a` toca un solo archivo. No hubo pérdida de código.
- Cada uno de los commits locales se verificó por separado en una worktree limpia: `pnpm test`, `pnpm check`, `pnpm build` y `pnpm verify:seo` en verde en todos, así que `git bisect` y los reverts por rango funcionan sin estados rotos.
- Única infracción de convenciones encontrada: un comentario agregado en `.gitignore`, eliminado en `357abfa`.

### 17.2 Cobertura de pruebas: antes y después

| Métrica | Antes (`6952e97`) | Ahora |
|---|---|---|
| Tests Node | 83 (82 en verde, 1 fallo previo) | 97 |
| Tests de navegador | 0 | 21 |
| Cobertura de líneas/ramas del módulo de contacto | `contact-project-type.mjs` 100 % / 94.1 % | `contact-input.mjs` 100 % / 92.9 % |
| Cobertura del payload de analytics | lógica inline sin tests | `analytics-payload.mjs` 100 % / 100 % |

Las ramas sin cubrir de `contact-input.mjs` son guardas defensivas (locale desconocido después de que el enum ya lo rechazó y valores no string).

| Archivo anterior | Destino de sus aserciones vigentes | Aserciones retiradas y motivo |
|---|---|---|
| `home-source.test.mjs` (14) | `home-structure` (orden, anclas, navegación, menú responsive, CV fuera de la Home, alternates, fallbacks de `ProductCard`); `home-copy` (Marfen verídico, nombres confidenciales, sin jerga en el Hero); `analytics-contract` (listener único) | Copy, orden “productos primero”, títulos y taxonomía de eventos anteriores: los reemplaza la spec 1.1 |
| `services-v1-source.test.mjs` (13) | `home-structure` (frontera estática, redirecciones, familias de rutas excluidas, un solo H1); `contact-action-source` (campos, Action, alcance de Resend, secretos, WhatsApp, escaneo de todo `src/`) | Copy V1 exacto, caso anónimo y Fit: fuera de la arquitectura aprobada |
| `content-motion.test.mjs` (4) | `home-structure` (motion solo CSS y con reduced motion); `contact-action-source` (locale del formulario) | Orden anterior y select `projectType` |
| `commercial-positioning*.test.mjs` (7) | `home-copy` (límites de afirmaciones de Marfen); `verify:seo` (rol localizado del footer en el JSON-LD) | Tres servicios, CTA a productos y objetivos SaaS: contradicen la spec |
| `task-6-source.test.mjs` (3) | `home-copy` (proceso de 4 pasos y Sobre mí); `home-structure` (sin contenido de CV) | Fit eliminado |
| `contact-project-type.test.mjs` (11) | `contact-input.test.mjs` (15): reglas nuevas por campo, mensajes localizados, honeypot, email escapado, idempotencia y `replyTo` | Valores `projectType` anteriores |
| `contact-action-source.test.mjs` (7) | Actualizado (13) | Textos y límites anteriores |
| `task-10`, `cv-*`, `og-image`, `verify-…test` | Se mantienen | — |

La comparación detectó cinco aserciones que la reescritura había estrechado y que se restauraron en `06f8ea2`: el escaneo de credenciales y llamadas de red en todo `src/`, la familia de rutas `diagnóstico`, `autocomplete` y `type` de los campos con los dos enlaces de contacto directo, el error general ante un campo desconocido (ahora probado con una respuesta real del servidor) y el bloqueo de las afirmaciones aprobadas de Marfen. Lo que las pruebas nuevas cubren y antes no: copy exacto contra la spec en ambos idiomas, paridad i18n, validación en navegador, estados del formulario, doble envío, origen cruzado, eventos con parámetros, contraste, teclado, zoom y reduced motion.

### 17.3 Protección del formulario contra abuso

| Capa | Qué protege | Qué no protege |
|---|---|---|
| Duplicados | Botón deshabilitado durante el envío (doble clic → una sola request, verificado en e2e). Clave de idempotencia de Resend durante 24 h = hash de `submissionId` + contenido: un reenvío idéntico de la misma carga no genera un segundo email. El `submissionId` se renueva tras un éxito y tras un error informado por el servidor | Un atacante que genera un `submissionId` nuevo en cada request |
| Honeypot | Campo `website` oculto, sin label, fuera del orden de tabulación y `aria-hidden`. Si llega con valor, el servidor responde éxito sin enviar y el cliente no cuenta conversión | Scripts dirigidos que no completan el campo |
| Validación y límites | Esquema estricto en el servidor, límites por campo, cuerpo máximo de 32 KB, rechazo de POST de otro origen (`checkOrigin`, 403 verificado en dev), destinatario y asunto fijos (no sirve como relay), HTML escapado | Volumen de envíos válidos |
| Rate limiting | No existe en el código | — |

Riesgos residuales:
1. **Inundación con envíos válidos** desde un script: llena la bandeja y, si la cuenta de Resend es gratuita (100 emails por día UTC y 3000 por mes), agota la cuota. Resend devuelve 429, el formulario muestra el error con el email alternativo y las consultas reales de ese día se pierden por el formulario. Probabilidad baja en un sitio personal; impacto medio.
2. **Ráfagas** por encima de 10 req/s del equipo de Resend devuelven 429 por envío. Mismo efecto que el anterior.
3. **Contenido engañoso** (`replyTo` y texto elegidos por quien envía): es inherente a cualquier formulario de contacto y el destinatario es solo Marco.
4. **Visibilidad:** los fallos de Resend se registran en los logs de Vercel con nombre y código, sin datos personales.

Mitigaciones sin infraestructura nueva ni costo:
- **Recomendada antes de producción:** la única regla de WAF Rate Limiting que incluye Vercel Hobby. Configuración: Firewall → regla “contact-form”, condición `Request Path` igual a `/_actions/contact/` y método `POST`; ventana fija de 600 s; 5 requests por IP; acción 429. Conviene empezar con la acción **Log** durante el preview para medir y pasar a 429 en producción. Se configura en el dashboard, sin código ni dependencias.
- **Ante un incidente:** cambiar la acción de esa regla a Challenge o Deny y revisar los logs (`Contact delivery rejected` con `statusCode` 429 indica cuota).
- **Solo si el abuso persiste:** Turnstile, que agrega un servicio externo y un script de cliente; fuera del alcance actual.
- **Descartadas:** límites en memoria (no funcionan en funciones serverless) y chequeos de tiempo de llenado (triviales de evadir).

### 17.4 Eventos: siete de la spec, seis implementados

| Evento de la spec | Estado | Validación en navegador |
|---|---|---|
| `service_view` | **No implementado.** La spec lo condiciona a que exista una vista real diferenciada de servicio. Los servicios son una sección de la Home de una página, sin URL ni vista propia. Emularlo con un observer de scroll mediría desplazamiento, no interés, sumaría JS y en Hobby no se registraría. Se implementa si en el futuro hay páginas por servicio | — |
| `service_cta_click` | Implementado | Hero (`placement=hero`) y tarjeta (`placement=service_card`, `service_id`) |
| `contact_cta_click` | Implementado | Hero, navegación, CTA de sección de Servicios y Sobre mí |
| `product_click` | Implementado | CTA de Marfen (`placement=products`) |
| `external_contact_click` | Implementado | Email y WhatsApp en contacto; LinkedIn en Sobre mí; email y LinkedIn en el footer (`channel`) |
| `contact_submit_success` | Implementado | Una vez por envío confirmado con una respuesta real de éxito; no se emite para honeypots |
| `contact_submit_error` | Implementado | Error de entrega y error de validación del servidor |

Las pruebas de navegador también confirman que GitHub y X no emiten eventos, que el locale sigue el idioma de la página y que ningún payload contiene nombre, email, empresa ni mensaje. Con Hobby estos eventos no se registran: la medición comercial vive en el pipeline manual.

### 17.5 Accesibilidad

| Verificación | Método | Resultado |
|---|---|---|
| Zoom 200 % | Viewport CSS a la mitad con `deviceScaleFactor` 2 (equivalente al zoom del navegador) para ventanas de 1280×900, 1366×768, 1280×720 y 1920×1080, en ES y EN | Sin scroll horizontal. **Falla encontrada y corregida** (`77bc70f`): con 1280×720 el último ítem del menú móvil recibía foco fuera de la pantalla y no se podía alcanzar con el puntero (WCAG 2.2 SC 2.4.11). Ahora el menú se ajusta al alto disponible y se desplaza; la prueba falla si se revierte el ajuste |
| Teclado | Recorrido completo con Tab en e2e; menú con Enter, Escape y Shift+Tab | Skip link primero, foco visible en todas las paradas, botón de envío alcanzable. Escape cierra el menú y devuelve el foco a “Menú”; el menú se cierra cuando el foco sale |
| Formulario | e2e | Errores por campo con `aria-invalid` y `aria-describedby`, foco en el primer campo inválido, estado en `role="status"` persistente y foco en el bloque de error |
| Contraste | e2e en ES/EN a 375 y 1280 px | Texto AA y bordes de campos ≥ 3:1 |
| Reduced motion | e2e | Sin animación de entrada ni transiciones |
| Árbol de accesibilidad | Snapshot de Chromium como sustituto del lector de pantalla | Landmarks y navegaciones con nombre, headings en orden, campos con label (incluido “(opcional)”), CTA de servicio con nombre completo, selector de idioma con nombre que empieza por el texto visible |
| **Lector de pantalla real** | **No realizado** | El entorno no tiene NVDA, VoiceOver ni el Orca de GNOME (el comando `orca` instalado es otra aplicación). Instalarlo modificaría el sistema y hablaría en la sesión del usuario. Queda pendiente para el preview: NVDA + Firefox o VoiceOver + Safari en navegación, envío con error y envío correcto |
| Dispositivo móvil real | No realizado | Pendiente para el preview (TalkBack o VoiceOver iOS y zoom del sistema) |

### 17.6 Confidencialidad y versionado de documentos

El repositorio `mgalvan-dev/my-web` es **público**: todo lo commiteado se publica con el push.

| Documento | Contenido sensible encontrado | Decisión |
|---|---|---|
| `docs/business/BUSINESS_STRATEGY.md` | Información comercial y personal interna (metas, precios, operación) | **No versionado**; `docs/business/` en `.gitignore` |
| `docs/business/SERVICES.md` | Precios, márgenes y condiciones comerciales internas | **No versionado** |
| `docs/business/POSITIONING.md` | Estrategia de prospección y notas operativas internas | **No versionado** |
| `docs/product/WEBSITE_SPEC.md` | Metas comerciales internas (§7) y una verificación personal pendiente (§9) | **Versionado con saneamiento mínimo**: esas dos frases se reemplazan por referencias a los documentos internos, donde el contenido ya existe. Estructura y resto del contenido aprobado intactos, con una nota en el encabezado |
| `docs/plans/IMPLEMENTATION_PLAN.md` | Deliberaciones internas sobre la mención de terceros y datos que D03 decidió no publicar | **Versionado** tras neutralizar R4, D03 y §13.1. El número de WhatsApp y los nombres públicos ya figuran en el sitio |
| `docs/plans/2026-11-10-…motion.md` | Información interna sobre terceros; plan superado | **No versionado**, en `.gitignore` |

No hay credenciales, claves, tokens ni direcciones de email en los documentos versionados.

Riesgo residual fuera de alcance: la información anterior sobre terceros (incluido `worksFor`) sigue en el historial público de Git (commits ya pusheados) y en el sitio publicado hasta el próximo deploy. Borrarlos del historial exigiría reescribir `origin/main`, lo que no se recomienda ni se hizo.

### 17.7 Quality gates finales

Ejecutados sobre el código final, Node 24.14.0:

| Gate | Resultado |
|---|---|
| `pnpm test` | 97/97 |
| `pnpm test:e2e` | 21/21 |
| `pnpm check` | 0 errores, 0 warnings, 1 hint previo |
| `pnpm build` | OK |
| `pnpm verify:seo` | OK |
| `git diff --check` | OK |
| `pnpm qa:screens` | Sin hallazgos (7 anchos × 2 idiomas) |
| `pnpm qa:lab` (mediana de 5) | `/`: FCP/LCP 568 ms, CLS 0, TBT 0, 171 KB. `/es/`: FCP/LCP 580 ms, CLS 0, TBT 0, 172 KB. Dentro del ruido del baseline (§16.4) |
| Presupuesto G5 | JS 15.1 KB (≤ 15 KB), CSS 23.2 KB, HTML 8.0/8.3 KB gzip |

### 17.8 Rama de preview y riesgos pendientes

Rama local `preview-consulting-v1` creada desde el `HEAD` final de `main`, sin push. Para publicar el preview: `git push origin preview-consulting-v1` (Vercel crea un deployment de preview si la integración con Git está activa para ramas). No pushear `main` hasta aprobar el preview.

Riesgos pendientes:
1. Envío real con el código nuevo desde el preview y confirmación de su recepción. **Bloquea producción.** (La prueba del 30/11 con la versión anterior llegó correctamente.)
2. Variables `RESEND_API_KEY` y `RESEND_FROM_EMAIL` en el entorno **Preview** de Vercel: se resuelven en el build, así que sin ellas el formulario del preview siempre falla.
3. `checkOrigin` detrás del proxy de Vercel: verificar en el preview que un POST con origen ajeno da 403 y uno legítimo da 200.
4. Regla de rate limiting del WAF (§17.3), recomendada antes de producción.
5. Lector de pantalla y dispositivo móvil reales (§17.5).
6. Validación con 3–5 personas del ICP (T7.1).
7. Lighthouse móvil en pagespeed.web.dev sobre el preview o producción.
8. Historial público con la información anterior (§17.6).

### 17.9 Publicación (30/11/2026)

- Preview: rama `preview-consulting-v1` en `a0b2662`, deployment de Vercel exitoso y protegido con Vercel Authentication (`noindex`).
- Producción: fast-forward de `origin/main` de `6952e97` a `a0b2662` por pedido de Marco; deployment de Vercel exitoso.
- Verificación en producción:
  - `/` y `/es/` en 200 con titles, descriptions, canonical, hreflang, H1 y anclas nuevos;
  - JSON-LD sin `worksFor`, con `knowsAbout` localizado y X `@mgalvan_dev`;
  - redirecciones `/en`, `/en/`, `/es` y `www` en 308, CV en 200, `X-Robots-Tag` en los PDF, robots y sitemap en 200;
  - sin el handle anterior ni el rubro del cliente en el HTML;
  - `qa:screens` contra producción sin hallazgos;
  - POST de otro origen a la Action → 403;
  - payload inválido del mismo origen → 400 con mensajes en español.
- Envío real controlado con el formulario nuevo (18:02 UTC, servicio “Sitios web”): Action 200 y estado de éxito. Recepción validada por el propietario del estudio el 10/12/2026 (asunto “Nueva consulta: Sitios web y landing pages”, responder a apunta a `test@example.com`).
- Rollback: Instant Rollback en Vercel al deployment de producción anterior (commit `6952e97`), o `git revert --no-edit 6952e97..a0b2662` y push.
- Pendientes posteriores:
  - regla de rate limiting del WAF (§17.3);
  - lector de pantalla y dispositivo móvil reales;
  - validación con 3–5 personas del ICP (T7.1);
  - Lighthouse móvil en pagespeed.web.dev;
  - Core Web Vitals de campo en Speed Insights después de 28 días;
  - la rama remota `preview-consulting-v1` se puede borrar cuando ya no se use.

---

## Anexo A — Microcopy propuesta (no definida por la spec; requiere D13)

| Uso | ES | EN |
|---|---|---|
| Rótulo de la señal en Servicios | Situación habitual | Common situation |
| Rótulo del ejemplo en Servicios | Ejemplo | Example |
| CTA contextual de servicio | Consultar por este servicio | Discuss this service |
| CTA de sección de Servicios | Consultar por un proyecto | Discuss a project |
| Enlace a Marfen desde Proyectos | Ver Marfen en Productos | See Marfen in Products |
| CTA de Sobre mí | Hablemos de tu proyecto | Let's talk about your project |
| Descriptor del header (D11) | Consultoría tecnológica y desarrollo de software | Independent software consulting |
| Skip link | Saltar al contenido | Skip to content |
| Sufijo de campo opcional | (opcional) | (optional) |
| Opción vacía de servicio | Sin especificar | Not specified |
| Opción `unsure` | Otro / todavía no lo sé | Something else / not sure yet |
| Envío en curso | Enviando consulta… | Sending inquiry… |
| Alternativa ante error | También podés escribirme a {email}. | You can also email me at {email}. |
| Aviso de privacidad (D07) | Uso estos datos solo para responder tu consulta. El mensaje me llega por email a través de Resend, un servicio de envío de correos. | I only use this information to reply to your inquiry. Your message reaches me by email through Resend, an email delivery service. |
| Error: nombre | Ingresá tu nombre (entre 2 y 100 caracteres). | Enter your name (2–100 characters). |
| Error: email | Ingresá un correo electrónico válido. | Enter a valid email address. |
| Error: empresa | La empresa puede tener hasta 120 caracteres. | Company can be up to 120 characters. |
| Error: servicio | Seleccioná una opción válida. | Select a valid option. |
| Error: mensaje | Contame un poco más (entre 10 y 2000 caracteres). | Tell me a bit more (10–2,000 characters). |
| Asunto del email recibido | Nueva consulta: {servicio} / Nueva consulta desde mgalvan.dev | New inquiry: {service} / New inquiry from mgalvan.dev |
| `aria-label` de la navegación del footer | Navegación del pie de página | Footer navigation |
| `aria-label` del selector de idioma | EN, cambiar a inglés | ES, switch to Spanish |
| Mensaje prellenado de WhatsApp | Hola Marco, me gustaría conversar sobre un proyecto. | Hi Marco, I'd like to talk about a project. |

## Anexo B — Comandos del baseline

```sh
git worktree add .worktrees/baseline 6952e97
cd .worktrees/baseline && pnpm install --frozen-lockfile && pnpm build && cd -
python3 -m http.server 4322 --bind 127.0.0.1 --directory .worktrees/baseline/.vercel/output/static
pnpm qa:screens http://127.0.0.1:4322 .qa/baseline-6952e97
pnpm test && pnpm check && pnpm build && pnpm verify:seo && git diff --check
```

Resultados de referencia (30/11/2026, Node 24.14.0): tests 82/83 (fallo previo I12), check 0/0/1 hint, build OK, `verify:seo` OK, `diff --check` OK; métricas visuales en §1.13; tamaños en §1.11.
