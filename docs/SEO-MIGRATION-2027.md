# Auditoría y plan de transición SEO 2027

**Fecha de corte:** 29 de diciembre de 2026
**Rama auditada:** feat/personal-brand-2027-phase-3
**HEAD local:** 5a757d7a7531d737619f68e0cc0113e995a10916 (descendiente de la base indicada e67d79d12078d01c1cbc6c86bf1c574418256513)
**Producción observada:** Vercel READY, main, f6a406ef65b43349be121cea55ffb3701f3fb7d4
**Desarrollo observado:** Vercel READY, feat/personal-brand-2027-phase-3, 5a757d7a7531d737619f68e0cc0113e995a10916

Este documento registra observaciones y recomendaciones. No cambia páginas públicas, redirecciones, documentos ni configuración remota. Las cifras de tráfico y rendimiento citadas como históricas provienen de reportes anteriores del repositorio y no describen el estado actual de Search Console ni Core Web Vitals de campo.

## 1. Resumen ejecutivo

- Producción todavía representa al estudio: sus homes tienen títulos y descripciones comerciales, y el sitemap contiene 14 URLs indexables: las dos homes, Marfen en dos idiomas, ocho páginas de servicios y dos páginas de colaboración.
- Desarrollo sirve el sitio de marca personal de Fase 3. Su sitemap contiene 16 URLs indexables: las 14 anteriores más /blog/ y /es/blog/. Los dos sitemaps publican URLs absolutas de mgalvan.dev, no de dev.mgalvan.dev.
- En producción /blog/, /es/blog/ y ambos RSS devuelven 404. En desarrollo los índices y RSS responden 200. No hay artículos públicos hoy; el único documento de la colección fuente es un fixture marcado borrador.
- Las URLs de servicio y colaboración siguen indexables, tienen canonical autorreferencial y equivalencia en/es. No existe evidencia actual de Search Console en esta sesión para decidir su retiro o su valor orgánico.
- Las páginas HTML de CV tienen noindex, follow; los dos PDF responden con X-Robots-Tag: noindex, nofollow, noarchive. Sin embargo, los archivos siguen públicos y muestran clientes, proyectos y detalles técnicos específicos que requieren revisión de privacidad y autorización antes de cualquier edición o retiro.
- Hay una inconsistencia importante en los CV: la fecha de inicio de Dam Squad está como septiembre de 2025 en los datos fuente, mientras que la dirección aprobada para la Fase 2 la fija en noviembre de 2025. El CV también dice “nearly five years” aunque la cronología desde noviembre de 2021 ya supera cinco años a la fecha de esta auditoría.
- La exportación de Search Console aportada por Marco para 25/11–22/12/2026 registra 37 impresiones y 0 clics. Las 37 impresiones corresponden al total de la propiedad en los 28 días analizados. Las filas agrupadas por página no son aditivas ni tienen que coincidir con el total; no se deriva de ellas una inconsistencia.
- Hay un dato histórico agregado de enlaces externos en los reportes del repositorio (10 enlaces desde 4 dominios, 7 a Marfen, hasta 30/11/2026), pero no está desglosado por URL de servicio o colaboración. No permite afirmar que esas diez páginas carezcan de backlinks.
- Los controles del repositorio cubren metadatos, sitemap, contraste, foco, zoom y movimiento reducido, pero las pruebas de accesibilidad existentes están centradas en rutas de home y no sustituyen una corrida de CWV de campo, lectores de pantalla ni dispositivos reales.

## 2. Método y límites de evidencia

Se inspeccionaron src/data/routes.mjs, astro.config.mjs, vercel.json, public/robots.txt, layouts, rutas Astro, fuentes de contenido, CV fuente y PDFs. Se consultaron en modo lectura las respuestas HTTP de mgalvan.dev y dev.mgalvan.dev, sus sitemaps y rutas relevantes, y los metadatos de despliegue/dominios de Vercel.

No hay una integración de Google Search Console disponible en las herramientas de esta sesión. Marco aportó el 29/12/2026 una exportación del periodo 25/11–22/12/2026: 37 impresiones, 0 clics, CTR 0%; software a medida ES 19 impresiones (posición media 40,26), home EN 8, home ES 6, Marfen EN 3, Marfen ES 2. Las agrupaciones por página pueden superponerse y no se suman para reconciliar el total de propiedad. El repositorio también contiene un resumen histórico de Search Console al 30/11/2026: 10 backlinks desde 4 dominios, 7 dirigidos a Marfen, sin desglose visible para páginas comerciales. No se pudo inspeccionar la propiedad o exportación original en esta sesión.

Se revisó el grafo de enlaces del código: la navegación y footer globales apuntan a secciones de la home; no enlazan a las diez landings que se propone retirar. Las referencias URL fuera del registro de rutas están en las propias páginas/componente de servicios y colaboración y son principalmente enlaces cruzados dentro del grupo comercial. Las pruebas, fixtures y scripts de captura/laboratorio también nombran esas rutas, pero no son enlaces públicos. No se encontraron referencias desde la home, el caso de Marfen ni el blog. El reporte histórico de backlinks no especifica destinos individuales: no existe base para afirmar que las diez URLs no tengan enlaces externos.

## 3. Inventario y comparación de URLs

### 3.1 Resumen de los sitemaps en vivo

| Entorno | Índice | Sitemap de URLs | URLs | Contenido observado |
|---|---|---|---:|---|
| Producción | https://mgalvan.dev/sitemap-index.xml → sitemap-0.xml | https://mgalvan.dev/sitemap-0.xml | 14 | Homes, Marfen, 8 landings de servicios y 2 de colaboración. Sin blog ni CV. |
| Desarrollo | https://dev.mgalvan.dev/sitemap-index.xml → sitemap-0.xml | https://mgalvan.dev/sitemap-0.xml | 16 | Las 14 anteriores y los índices de blog en inglés y español. Los loc usan el host productivo, de acuerdo con site: https://mgalvan.dev de Astro. |

En los XML actuales no aparecen los CV, PDFs, RSS ni páginas de artículos. Los artículos dinámicos no tienen una URL publicada en el estado observado. src/content/blog/__editorial-fixture.md está marcado draft: true; por tanto no debe convertirse en contenido público ni en URL de sitemap.

### 3.2 URLs HTML indexables y de contenido

En cada pareja traducida, el canonical debe ser autorreferencial y hreflang enlaza recíprocamente a en, es y x-default en inglés. En producción, el índice señala la versión del sitio de estudio. En desarrollo, el índice señala la versión personal. La tabla describe canonical y equivalencias configuradas en el código actual de desarrollo; las rutas históricas correspondientes siguen autorreferenciales en producción.

| URL EN | URL ES | Propósito / audiencia / enlaces internos principales | Indexabilidad observada | Relevancia 2027 |
|---|---|---|---|---|
| / | /es/ | Home. Presenta marca/estudio según entorno; conecta por navegación y footer con secciones de la home, Marfen, blog y contacto. | Producción: 200 e index, follow. Dev: 200, meta y header noindex. Canonical por idioma; hreflang recíproco. | Alta. Conservar y consolidar como identidad personal al integrar Fase 3. |
| /work/marfen/ | /es/trabajos/marfen/ | Caso de estudio/producto; enlaza a home, sitio de Marfen y contacto, además de su traducción. Audiencia: comercios y lectores técnicos/product builders. | 200 en ambos; indexable en producción, noindex en dev. Canonical autorreferencial y hreflang recíproco. | Alta. Conservar; activo de producto propio. Revisar narrativa y hechos sin alterar las funciones verificadas. |
| /blog/ | /es/blog/ | Índice editorial para lectores de ingeniería, productos, IA aplicada y carrera; navegación global hacia secciones de la home. La home enlaza al índice. | Producción: 404. Dev: 200 y noindex de entorno; canonicals a producción y hreflang recíproco. En el sitemap de dev sí aparece. | Alta, con bloqueo de publicación. Conservar; alinear producción con Fase 3 antes de tratarlo como URL pública disponible. Sin artículos publicados, revisar si se indexa el índice vacío. |
| /services/custom-software-development/ | /es/servicios/software-a-medida/ | Landing comercial de desarrollo de software; enlaza a contacto, otras páginas de servicio y evidencia de Marfen. Audiencia: potenciales clientes. | 200; canonical propio, hreflang recíproco; indexable en producción, noindex en dev; incluida en ambos sitemaps. | Media/indeterminada. Mantener temporalmente y evaluar actualización de posicionamiento; no redirigir a home sin reemplazo equivalente. |
| /services/web-development/ | /es/servicios/desarrollo-web/ | Landing comercial web; enlaces a contacto, páginas relacionadas y caso/evidencia. | Igual a la pareja anterior. | Media/indeterminada. Mantener temporalmente; una eventual sustitución debe resolver la intención específica de la URL. |
| /services/automation-and-integrations/ | /es/servicios/automatizacion-e-integraciones/ | Landing comercial de automatización e integraciones; enlaza a contacto y servicios relacionados. | 200, canonical propio, hreflang recíproco, indexable en prod, noindex dev, en ambos sitemaps. | Media/indeterminada. Mantener temporalmente hasta conocer consultas/enlaces y preparar un destino realmente equivalente, si existe. |
| /services/applied-ai/ | /es/servicios/inteligencia-artificial-aplicada/ | Landing comercial de IA aplicada; enlaza a contacto, servicios y referencias de producto. | 200, canonical propio, hreflang recíproco, indexable en prod, noindex dev, en ambos sitemaps. | Media/indeterminada. Mantener temporalmente; no enviar a un futuro artículo genérico sin equivalencia temática y de intención. |
| /partnerships/ | /es/colaboraciones/ | Propuesta comercial de colaboración para agencias; enlaza a contacto y servicios. Audiencia: agencias/partners. | 200, canonical propio, hreflang recíproco, indexable en prod, noindex en dev; ambos sitemaps. | Media/indeterminada. Mantener hasta revisar señales y decidir si el contacto profesional puede reemplazarla con contenido equivalente. |
| /cv/en/ | /cv/es/ | CV HTML; enlaza a perfiles, empleadores/proyectos y PDF. Audiencia: reclutadores y contactos profesionales. | 200, noindex, follow, canonical a sí misma, hreflang recíproco; excluidos del sitemap. Dev agrega X-Robots-Tag general. | Media. Mantener temporalmente por instrucción; privacidad y vigencia requieren aprobación del titular. |

El caso de Marfen dispone de imágenes sociales específicas (og-marfen-en-v1.png, og-marfen-es-v1.png). La home de desarrollo ya tiene tarjeta personal. Las landings históricas aún usan títulos comerciales y descripciones institucionales, coherentes con su contenido actual pero no con la dirección estratégica futura.

### 3.3 URLs de distribución, documentos y redirecciones

| URL / patrón | Estado observado / función | Recomendación inicial |
|---|---|---|
| /blog/rss.xml | Producción 404; dev 200 XML. Feed inglés, excluido del sitemap. | Conservar y verificar disponibilidad de producción al publicar el sitio editorial. Incluir solo artículos publicados. |
| /es/blog/rss.xml | Producción 404; dev 200 XML. Feed español, excluido del sitemap. | Conservar con el mismo control de publicación. |
| /Marco-Galvan-CV-EN.pdf | 200 en ambos. X-Robots-Tag: noindex, nofollow, noarchive, declarado en vercel.json. | Mantener temporalmente; no modificar ni retirar sin aprobación. |
| /Marco-Galvan-CV-ES.pdf | Igual que el PDF inglés. | Mantener temporalmente; no modificar ni retirar sin aprobación. |
| /en, /en/ | Vercel redirect permanente (308) a /. | Conservar; revisar que siga resolviendo a la home equivalente. |
| /index.html | Vercel redirect permanente (308) a /. | Conservar como normalización de duplicado. |
| /:path*/index.html | Regla permanente (308) a la variante con slash final. Se verificó /work/marfen/index.html → /work/marfen/. | Conservar; comprobar una muestra de rutas al lanzar. |
| http://mgalvan.dev, www.mgalvan.dev | La configuración de dominio de Vercel muestra www redirigido al apex con 308. La política de HTTPS debe verificarse post lanzamiento si cambia algo de routing. | Conservar el host preferido HTTPS/apex. |

No se encontraron otros PDFs o HTML públicos en public/ aparte de los dos PDFs de CV; las páginas CV HTML son rutas Astro. SVG, imágenes y fuentes son recursos públicos, no páginas de destino para la matriz SEO.

## 4. Matriz de migración propuesta

Esta clasificación es una propuesta inicial sujeta a la exportación de Search Console, análisis de backlinks y aprobación editorial. “Mantener temporalmente” no significa que una landing comercial permanezca como oferta estratégica definitiva.

| Grupo de URLs | Clasificación | Acción futura condicionada |
|---|---|---|
| /, /es/ | Actualizar contenido y posicionamiento | Llevar ambas a la marca personal de Fase 3; mantener canonical y hreflang existentes. |
| /work/marfen/, /es/trabajos/marfen/ | Conservar | Mantener caso, producto propio y detalles verificados; revisar contenido/meta cuando corresponda. |
| /blog/, /es/blog/ | Conservar | Publicar estructura de Fase 3; decidir indexación del índice vacío con estrategia editorial. Alinear producción, hoy 404. |
| Los 4 pares de /services/.../ y /es/servicios/.../ | Mantener temporalmente | Antes de retirar, comparar consultas, clics, impresiones, backlinks y enlaces internos. Actualizar solo si puede transformarse en relato verificable de experiencia/criterio sin oferta de servicios; si existe sustituto con intención equivalente, 301 a ese destino. Sin equivalente, retirar (404/410) después de medir y registrar. No redirigir masivamente a home. |
| /partnerships/, /es/colaboraciones/ | Mantener temporalmente | Evaluar por separado. Solo redirigir a contacto si la nueva página satisface de forma clara la intención profesional; si no, retirar cuando haya evidencia suficiente. |
| /cv/en/, /cv/es/ y ambos PDF | Mantener temporalmente | La auditoría identifica riesgos, pero cualquier corrección o retiro espera aprobación explícita. |
| /en, /en/, index.html | Conservar | Mantener 308 hacia rutas canónicas. |
| RSS por idioma | Conservar | Verificar en producción tras el despliegue; feeds no van al sitemap. |

### 4.1 Decisión concreta de retiro para aprobación

La dirección estratégica ya aprobada elimina servicios y colaboraciones como líneas de negocio. La propuesta es retirar permanentemente las diez URLs siguientes, sin redirigirlas a la home ni a Marfen, porque los destinos existentes no satisfacen la misma intención:

| URL a retirar | Idioma | Evidencia de Search Console disponible | Backlinks / dependencias | Respuesta propuesta |
|---|---|---|---|---|
| /services/custom-software-development/ | EN | No se aportó fila específica | Sin referencia desde navegación global/home/blog/caso. Enlaces cruzados dentro de páginas comerciales. Backlinks por URL desconocidos. | 410 Gone; sin destino equivalente. |
| /es/servicios/software-a-medida/ | ES | 19 impresiones, posición media 40,26; 0 clics dentro del periodo reportado | Referencias comerciales cruzadas; enlaces externos a esta URL desconocidos. | 410 Gone; no redirigir a Marfen, que es un caso/producto y no un reemplazo del servicio. |
| /services/web-development/ | EN | No se aportó fila específica | Referencias cruzadas en contenido comercial; sin referencia desde navegación global/home/blog/caso. Backlinks por URL desconocidos. | 410 Gone; sin destino equivalente. |
| /es/servicios/desarrollo-web/ | ES | No se aportó fila específica | Igual; enlaces externos a esta URL desconocidos. | 410 Gone; sin destino equivalente. |
| /services/automation-and-integrations/ | EN | No se aportó fila específica | El contenido comercial enlaza con otras landings. Sin referencia desde navegación global/home/blog/caso. Backlinks por URL desconocidos. | 410 Gone; sin destino equivalente. |
| /es/servicios/automatizacion-e-integraciones/ | ES | No se aportó fila específica | Igual; enlaces externos a esta URL desconocidos. | 410 Gone; sin destino equivalente. |
| /services/applied-ai/ | EN | No se aportó fila específica | El contenido comercial enlaza con automatización, software a medida y colaboración. Sin referencia desde navegación global/home/blog/caso. Backlinks por URL desconocidos. | 410 Gone; no sustituir por un índice/artículo sin contenido equivalente. |
| /es/servicios/inteligencia-artificial-aplicada/ | ES | No se aportó fila específica | Igual; enlaces externos a esta URL desconocidos. | 410 Gone; sin destino equivalente. |
| /partnerships/ | EN | No se aportó fila específica | Landing comercial enlaza a servicios y Marfen. Sin referencia desde navegación global/home/blog/caso. Backlinks por URL desconocidos. | 410 Gone; contacto profesional no es equivalente a una oferta de partnership. |
| /es/colaboraciones/ | ES | No se aportó fila específica | Igual; enlaces externos a esta URL desconocidos. | 410 Gone; sin destino equivalente. |

**Aprobación pendiente antes de implementar:** confirmar que 410 Gone es la respuesta deseada para las diez URLs. La recomendación usa 410 porque el retiro es intencional y no existe reemplazo; 404 sería razonable si se prefiere no declarar una retirada deliberada. No se crea contenido de relleno ni se implementa ninguna respuesta en esta etapa.

Al retirar las rutas, se deben quitar del registro indexable/sitemap y eliminar enlaces internos que queden dentro del propio grupo. La navegación global y el footer ya se orientan a productos, artículos, sobre mí y contacto; no se detectaron enlaces desde las páginas personales principales. El contrato de SEO y las suites E2E existentes contienen expectativas explícitas de 200, contenido y sitemap para estas páginas; deberán cambiarse para verificar el estado 410 elegido y que home, Marfen, blog, RSS y normalizaciones permanezcan intactos. No se debe debilitar la verificación general.

### 4.2 Datos que faltan para decidir URLs comerciales

Para aceptar la matriz recomendada, la exportación ya disponible aporta una primera señal: la URL ES de software a medida obtuvo 19 impresiones y posición media 40,26 en 28 días, sin clics (el total del sitio fue 0 clics). Esto muestra exposición baja y no prueba que la URL sea prescindible ni que carezca de enlaces.

Para completar el análisis, solicitar de Search Console una exportación de los últimos 16 meses (o el máximo disponible), por página y consulta, con clics, impresiones, CTR, posición media, país, dispositivo y fecha. Incluir comparativa de 3/6/12/16 meses y periodo previo; exportar informe de indexación de páginas, inspección de URL de las rutas de servicio, rendimiento de sitemaps y enlaces externos/top linking pages. Entregar CSV de “Resultados de búsqueda” con dimensión Página + Consulta y CSV de Páginas, además de capturas/CSV de Indexación y Enlaces. Para backlinks, incluir las páginas destino de los informes de enlaces y, si se dispone, corroborar con una fuente externa autorizada.

También confirmar cualquier fuente adicional de enlaces o visitas de referencia que Search Console no muestre, como registros propios o herramientas SEO autorizadas. No se dispone de consultas ni clics para las URLs actuales en esta sesión.

## 5. Coherencia SEO de marca personal

### 5.1 Metadata y marca

- **Producción**: title de home EN “Custom software studio for businesses | mgalvan.dev”; ES “Estudio de software a medida para empresas | mgalvan.dev”. Description también posiciona estudio y servicios.
- **Desarrollo**: titles presentan a Marco y la descripción habla de ingeniería, arquitectura, notas y Marfen. Canonical/H1 concuerdan con el idioma y la propuesta personal.
- **Servicios históricos**: titles/descriptions/H1 siguen siendo comerciales. Es coherente con esas páginas hoy, pero constituye una señal pública de estudio que queda pendiente de la migración. Las páginas también usan el rol “Software Studio” en las llamadas al layout.
- **Blog**: índice de dev usa titles locales (“Technical articles” / “Artículos técnicos”), descriptions de ingeniería y tarjetas de Marco. No hay posts publicados; el fixture del repositorio es draft.
- **Tarjetas sociales**: home personal de dev usa /social/og-marco-galvan-v1.png; casos Marfen usan tarjetas por idioma. Layout.astro usa /social/og-software-studio-v2.png como default para páginas no-home y CVLayout.astro también usa esa tarjeta. Es una incoherencia residual de marca en páginas históricas y CV. Actualizar recursos sociales sería una tarea posterior de identidad, no se cambió aquí.

### 5.2 Canonical, hreflang, sitemap y robots

- astro.config.mjs declara site: https://mgalvan.dev, trailingSlash: always y sitemap estático. src/data/routes.mjs es la lista central de parejas publicadas/indexables y getAlternates() crea alternates EN/ES más x-default EN.
- Para home, Marfen, servicios, colaboraciones e índices de blog, el canonical de producción es autorreferencial. Desarrollo también entrega canonical hacia producción, hreflang hacia producción y noindex tanto en HTML como en X-Robots-Tag en respuestas HTML. La indexación de dev está protegida correctamente al momento de la auditoría.
- public/robots.txt permite rastrear, excluye /_actions/ y declara sitemap de producción. Es correcto que no bloquee recursos/pages con noindex, para permitir que el crawler lea la directiva.
- Los feeds RSS no son parte del sitemap. Los borradores deben permanecer fuera del HTML indexable, RSS y sitemap; la fuente del blog filtra por draft.
- x-default apunta al inglés. Conviene conservar por ahora para evitar cambios simultáneos; reevaluar con segmentación por idioma/país de Search Console.
- Diferencia de despliegue: Vercel informa el dominio dev.mgalvan.dev asociado a la rama develop, mientras el contenido público comprobado corresponde al SHA de feat/personal-brand-2027-phase-3. Esto puede reflejar una asignación manual de alias; confirmar la intención de asociación antes de un lanzamiento. No se cambió la asociación.

### 5.3 Datos estructurados y relaciones

src/layouts/Layout.astro construye WebSite, Person, SoftwareApplication de Marfen, WebPage/CollectionPage, BreadcrumbList para Marfen y BlogPosting para artículos. El home conecta el sitio con la persona y menciona Marfen; el caso describe Marfen; el artículo atribuye author a Marco.

Recomendaciones para la migración:

1. Mantener Person como entidad central con perfiles sameAs verificados; no usar Organization para describir a Marco.
2. Mantener Marfen como SoftwareApplication con Marco como creator; corroborar que marfen.com.ar use una relación recíproca/veraz si se agrega allí, sin presentar a Dam Squad como propietario o creador.
3. No establecer worksFor ni una relación de propiedad entre Dam Squad y Marco/Marfen por inferencia. Si se marca empleo, que sea explícito y exacto, con rol y fechas aprobadas.
4. ProfilePage no se emite actualmente y los tests SEO lo prohíben expresamente. No agregarlo como simple reetiquetado del home. Evaluar solo si se crea o identifica una página cuyo propósito principal sea perfilar a Marco y actualizar el contrato de SEO con una decisión aprobada.
5. Los artículos deben mantener BlogPosting, autor, idioma, canonical e imagen coherentes; solo emitir alternates para traducciones realmente publicadas.

## 6. Auditoría de privacidad y vigencia de CV

La revisión previa encontró información personal y detalles de trayectoria/proyectos que requerían aprobación. Por privacidad, esta copia vigente del informe ya no reproduce nombres de terceros ni el texto específico de esos documentos. Marco aprobó retirar los cuatro artefactos públicos el 29/12/2026. La copia privada de trabajo y las fuentes exactas están fuera del workspace y no se versionan.

El retiro del deployment actual no borra el historial de Git, los deployments de Vercel anteriores ni copias externas o cachés. El estado y las limitaciones de esa exposición residual quedan registrados en la sección 14.8. No se reescribe historial ni se eliminan deployments históricos.

## 7. Rendimiento, accesibilidad y regresiones potenciales

### 7.1 Lo verificable en el repositorio

- El sitio usa Astro con renderizado estático (output: static), CSS nativo/TypeScript y sin framework UI cliente. Tiene @vercel/analytics/astro y @vercel/speed-insights/astro.
- Geist Sans se sirve desde @fontsource/geist-sans; Geist Mono está en public/fonts/geist-mono-latin.woff2 (31 KB). Las capturas de Marfen son WebP en variantes; public/studio/ ronda 1,3 MB; public/social/ 492 KB; los dos PDF suman aproximadamente 168 KB; public/ completo ronda 2,1 MB.
- Layout.astro, theme.css, motion.css y arcos.css contienen temas/tokens, movimiento y estructura global. Hay soporte explícito de prefers-reduced-motion, transiciones de vista bajo preferencia de movimiento normal y JS para header/scroll/interacciones.
- scripts/e2e/accessibility.test.mjs inspecciona contraste AA en tema claro/oscuro y anchos 320/390/768/1024/1440 para PUBLIC_ROUTES, foco/skip-link y zoom 200% en rutas home. Es una cobertura automatizada útil, pero la suite no sustituye revisión manual con lector de pantalla ni prueba real de Safari/dispositivo.
- Los informes previos documentan laboratorio con limitación de red/CPU: home con LCP aproximado 1,19–1,21 s, CLS 0,003–0,005, TBT 148–266 ms, 349 KB/18 requests en una medición; otro snapshot anterior anota 242–243 KB/17 requests y LCP ~0,66–0,67 s. Son mediciones de commits/configuraciones diferentes, no una serie comparable ni datos de usuario. No se ejecutó laboratorio nuevo en esta auditoría.

### 7.2 Datos de campo y verificación posterior

No hay acceso a la propiedad de Search Console ni a datos CrUX/RUM de Core Web Vitals en esta auditoría. Solicitar exportación CWV móvil/desktop en Search Console (URLs/plantillas, estado bueno/necesita mejora/malo y grupo de URLs), además de datos CrUX públicos si hay volumen suficiente. Consultar Vercel Speed Insights filtrado a Production y periodo comparable, si el plan/cuenta lo permite. Las métricas de Lighthouse local son laboratorio, no reemplazan esos datos.

En la implementación futura comparar el mismo commit antes/después en el mismo dispositivo, red, viewport y caché. Medir peso transferido, requests, LCP, CLS, INP/TBT de laboratorio, carga de fuentes e imágenes, errores de consola y scroll/motion bajo CPU limitada. Repetir pruebas de teclado, zoom, contraste por tema, movimiento reducido, blog/casos y rutas de CV. No eliminar animaciones para subir una puntuación sin aislar una regresión medible.

## 8. Riesgos y recomendaciones de corrección

| Riesgo | Prioridad | Recomendación |
|---|---|---|
| Producción aún muestra marca de estudio mientras dev muestra marca personal | Alta | Planificar publicación coherente solo después de aprobación de esta matriz; validar titles, description, tarjetas sociales, JSON-LD y sitemap en el artefacto de producción. |
| Blog/RSS 404 en producción | Alta para lanzamiento editorial | Verificar el commit/artefacto que publique blog, rutas, feeds, sitemap y noindex de Preview; no anunciar/blog-link hasta comprobar 200. |
| Retirar landings con enlaces o consultas desconocidos | Alta | Obtener Search Console y datos de backlinks antes de redirect/410; no redirigir en bloque a home. |
| CV contiene nombres de clientes y detalles técnicos que pueden no estar autorizados | Alta / privacidad | Obtener aprobación puntual y validar con empleador/propietario antes de modificar o conservar esas afirmaciones. Esta auditoría no autoriza divulgación nueva. |
| Fecha laboral discordante y “casi cinco años” desactualizado | Alta / confianza | Confirmar fechas y actualizar solo con aprobación de Marco. |
| og-software-studio-v2.png sigue en páginas históricas y CV | Media | Preparar tarjeta personal de reemplazo sin rediseñar marca y actualizar og:image, Twitter y alt al momento de adaptar esas rutas. |
| Índice del blog vacío indexable en el build de desarrollo | Media | Antes de producción, definir umbral editorial: mantener indexable solo cuando haya contenido publicado suficiente; mientras tanto decidir estado de indexación sin fabricar artículos. |
| Asociación declarada de dominio dev con branch develop pese a servir SHA de la rama Phase 3 | Media | Confirmar en Vercel la política de alias/branch antes del corte; no cambiar dominio/DNS en esta fase. |
| x-default inglés pese a foco editorial español | Baja/media | Mantener para no mezclar cambios; evaluar con datos de país/idioma a 60–90 días. |
| Métricas anteriores incompatibles entre sí | Media | Fijar nuevo baseline reproducible en el commit aprobado y guardar artefacto/resultados antes de retirar URLs. |

## 9. Plan incremental de implementación

1. **Aprobar evidencia y privacidad.** Recibir Search Console, resolver fechas y autorizar el contenido exacto de CV antes de tocar sus fuentes o PDFs.
2. **Preparar tabla final de URL.** Agregar a cada ruta clics/impresiones/CTR/posición, backlinks, enlaces internos y sustituto aprobado. Revisar equivalencias EN/ES y registrar decisión/owner/fecha.
3. **Alinear publicación de Fase 3.** Confirmar qué commit debe llegar a producción; comprobar blog, RSS, sitemap, canonical/hreflang, metadata, JSON-LD y protección noindex del dominio de desarrollo. Evitar publicar staging como indexable.
4. **Adaptar metadatos e identidad con contenido.** Cambiar titles/descriptions, H1, tarjetas sociales y entidades solo en páginas cuya nueva narrativa esté aprobada. Mantener Marfen como producto propio; Dam Squad como empleador.
5. **Resolver cada URL comercial individualmente.** Conservar o reescribir cuando haya contenido profesional equivalente; aplicar 301 solo a destino que satisfaga misma intención; retirar a 404/410 cuando no haya reemplazo. No redirigir indiscriminadamente a home.
6. **Publicar rutas/redirects por tandas pequeñas.** Primero un grupo de páginas aprobado; evitar combinar con cambio de dominio, diseño o infraestructura. Mantener ambas versiones idiomáticas y actualizar enlaces internos.
7. **Observar y ajustar.** Comparar cobertura, sitemap, indexación, impresiones, clics, consultas, backlinks, 404 y CWV con ventanas predefinidas; corregir solo con causa sustentada.

## 10. Checklist de lanzamiento

### Antes

- [ ] Aprobación de la matriz de URLs y tratamiento de cada landing comercial.
- [ ] Exportaciones de Search Console y lista de backlinks relevantes archivadas.
- [ ] Validación de texto, fechas y permisos de CV; decisión expresa sobre los cuatro artefactos.
- [ ] Revisar sitemap de build: solo canonical indexables publicadas; no fixture, borrador, CV, feed ni URLs de Preview.
- [ ] Verificar canonical autorreferenciales y hreflang recíproco; no emitir alternates de traducciones faltantes.
- [ ] Validar meta/header noindex de Preview y que producción no herede noindex.
- [ ] Verificar 301/308 y destinos antes de publicar; sin cadenas ni bucles; no redirigir comerciales a home sin equivalencia.
- [ ] Confirmar HTTP 200/404/410 previsto, metadatos, OG/Twitter, JSON-LD y enlaces internos en ambos idiomas.
- [ ] Guardar SHA, sitemap, captura de redirecciones y baseline de rendimiento/accesibilidad.

### Después

- [ ] Inspeccionar sitemap en Search Console y revisar estado tras 24–72 h y 7/14/28 días.
- [ ] Inspeccionar URLs prioritarias y verificar canonical seleccionada por Google.
- [ ] Revisar errores 404, “Página con redirección”, soft 404, duplicados y enlaces entrantes afectados.
- [ ] Comparar clics/impresiones/consultas antes y después por grupo y país/dispositivo; documentar cambios de anotación por despliegue.
- [ ] Revisar CWV/RUM cuando haya datos y hacer QA real de navegación, teclado, zoom, responsive y reduced-motion.
- [ ] Confirmar que no aparezca asociación estructurada incorrecta entre Dam Squad, Marco y Marfen.

## 11. Estrategia de rollback

- Registrar el último deployment de producción aprobado y el SHA anterior antes de cualquier publicación.
- Si hay caída amplia de 200, canonical erróneo, noindex en producción, loop de redirecciones o desaparición inesperada de URLs prioritarias, revertir/promover el deployment estable anterior en Vercel y detener nuevas redirecciones.
- Para cambios de código, usar revert convencional en la rama de release; no reescribir historia. Restaurar sitemap/rutas/meta desde el commit estable.
- Las redirecciones permanentes pueden quedar cacheadas por navegadores/crawlers: evitar desplegarlas hasta aprobar destinos. Si un destino fue incorrecto, restaurar el contenido de origen y corregir la regla, pero considerar que Google puede tardar en reevaluar la URL.
- Después del rollback verificar HTTPS, estado HTTP, canonical/hreflang, meta/header robots, sitemap, RSS, CV noindex, home/caso y despliegue de producción. Documentar hora, SHA, URLs afectadas, motivo y validación.

## 12. Fuentes de repositorio y comprobaciones

- Rutas/canonicals/alternates: src/data/routes.mjs, astro.config.mjs, src/layouts/Layout.astro, src/layouts/CVLayout.astro.
- Reglas de headers y redirects: vercel.json; crawler: public/robots.txt.
- Blog/RSS y borradores: src/content.config.ts, src/content/blog/__editorial-fixture.md, src/data/blog.ts, src/data/blog-feed.ts, src/pages/blog/, src/pages/es/blog/.
- Schema y metadata: src/layouts/Layout.astro, src/dictionaries/{en,es}.json, src/data/products.ts, páginas de servicios y src/components/blog/.
- CV: src/data/cv/{en,es}.ts, src/pages/cv/{en,es}.astro, src/layouts/CVLayout.astro, public/Marco-Galvan-CV-{EN,ES}.pdf.
- Accesibilidad/performance históricos: scripts/e2e/accessibility.test.mjs, scripts/qa/lab-metrics.mjs, docs/reports/creative-polish-implementation.md, docs/reports/seo-foundation.md, docs/seo/technical-audit.md.
- Respuestas y sitemaps consultados el 2026-12-29 en https://mgalvan.dev y https://dev.mgalvan.dev; metadatos de Vercel leídos en modo consulta. No se alteró configuración remota.

## 13. Evidencia complementaria aportada por Marco

| Periodo / fuente | Dato | Lectura y límite |
|---|---|---|
| 25/11–22/12/2026, Google Search Console; exportación recibida el 24/12 | 37 impresiones, 0 clics, CTR 0%. Software a medida ES: 19 impresiones, posición media 40,26; home EN: 8; home ES: 6; Marfen EN: 3; Marfen ES: 2. | Señal de visibilidad inicial reducida. 37 es el total de la propiedad; los datos agrupados por página pueden superponerse y no son aditivos. No se deben asumir como cero las páginas no detalladas. |
| Resumen de Search Console del repositorio, periodo hasta 30/11/2026 | 10 enlaces desde 4 dominios, 7 apuntan a Marfen. | Dato agregado histórico; no da el destino de los otros enlaces ni permite evaluar ninguna de las diez URLs comerciales de forma individual. Se acepta esta falta de evidencia granular como riesgo conocido; no implica ausencia de backlinks. |

La aprobación posterior de Marco habilitó retirar exactamente las diez rutas comerciales mediante HTTP 410. La matriz de implementación y el estado real se registran en la sección 14; las páginas, rutas y configuración de producción siguen intactas hasta un futuro merge y despliegue autorizado.


## 14. Decisión aprobada e implementación de Fase 4

**Estado:** retiro aprobado e implementado en la rama `feat/personal-brand-2027-phase-4`, creada desde el HEAD auditado `5a757d7a7531d737619f68e0cc0113e995a10916`. Esta sección reemplaza la matriz preliminar de la sección 4 para las diez rutas comerciales. La publicación de la rama es exclusivamente Preview; no se modifica `main` ni producción.

### 14.1 Matriz definitiva

| URL retirada | Decisión | Respuesta esperada | Destino |
|---|---|---:|---|
| `/services/custom-software-development/` | Retirar | 410 Gone | Ninguno |
| `/es/servicios/software-a-medida/` | Retirar | 410 Gone | Ninguno |
| `/services/web-development/` | Retirar | 410 Gone | Ninguno |
| `/es/servicios/desarrollo-web/` | Retirar | 410 Gone | Ninguno |
| `/services/automation-and-integrations/` | Retirar | 410 Gone | Ninguno |
| `/es/servicios/automatizacion-e-integraciones/` | Retirar | 410 Gone | Ninguno |
| `/services/applied-ai/` | Retirar | 410 Gone | Ninguno |
| `/es/servicios/inteligencia-artificial-aplicada/` | Retirar | 410 Gone | Ninguno |
| `/partnerships/` | Retirar | 410 Gone | Ninguno |
| `/es/colaboraciones/` | Retirar | 410 Gone | Ninguno |

El 410 se declara mediante rutas exactas en `vercel.json`; los archivos Astro, componentes de landings, datos y enlaces comerciales obsoletos se eliminan. No se crea una redirección. Las normalizaciones existentes `/en`, `/index.html` y `/:path*/index.html` se conservan. La ruta desconocida continúa bajo el fallback normal de Astro/Vercel, que debe responder 404.

### 14.2 Evidencia y límites

- Search Console: 37 impresiones es el total de la propiedad para 25/11–22/12/2026, con 0 clics y CTR 0%. Las cinco filas de página aportadas son agrupaciones que pueden superponerse; no se suman para sustituir el total.
- La visibilidad observada es inicial y reducida. Se conserva el dato de posición media 40,26 para Software a medida ES como fila reportada, no como medida general del sitio.
- Se conserva como riesgo conocido y aceptado la falta de desglose de backlinks por URL. El resumen histórico agregado no permite afirmar que alguna ruta retirada carezca de enlaces externos.
- No hay enlaces desde navegación global, home ni caso de Marfen a las diez rutas en el grafo del repositorio auditado. Existían enlaces cruzados internos dentro del grupo comercial y referencias de pruebas/QA; estos contratos se retiraron o actualizaron.

### 14.3 Indexación editorial y SEO retenido

Se conservan las homes, los dos casos de Marfen, índices/blog, feeds RSS, CV y normalizaciones. Cada índice de blog se marca noindex y se excluye del sitemap hasta que ese idioma tenga al menos un artículo publicado; la condición se deriva del contenido con `draft: false`. Hreflang de índices solo aparece si ambos idiomas tienen contenido publicado. Los feeds solo incorporan artículos publicados. En el estado de esta auditoría aún se mantenían los CV HTML/PDF; tras la aprobación explícita del 29/12/2026, sus rutas y archivos públicos se retiraron con HTTP 410. Ver sección 14.8.

Las referencias residuales a la identidad Software Studio se eliminan de páginas, diccionarios, datos de rutas y tarjeta social predeterminada. Se mantiene la tarjeta antigua únicamente donde la consume el layout público del CV, por la excepción explícita de preservar los documentos y su representación hasta la aprobación correspondiente. Se conserva la narración de Marco como `Person`, Marfen como producto, y Dam Squad exclusivamente como empleo actual.

### 14.4 Rendimiento y seguimiento

Baseline local reproducible (build de Fase 4, 29/12/2026): `Node 24.14.0`, pnpm `11.24.0`, Playwright/Chromium instalado por el proyecto; `astro build` seguido por servidor estático sobre `dist/client`. Cada ruta tuvo 3 ejecuciones frías, mediana; viewport móvil 412×823, DPR 1.75, red 150 ms de latencia, 1.6 Mbps down / 750 Kbps up y CPU ralentizada ×4. El JSON crudo quedó temporalmente en `/tmp/mgalvan-phase4-lab/lab-metrics.json` (no se añade como artefacto al repo).

| Ruta | FCP ms | LCP ms | CLS | TBT ms | Load ms | Transferencia | Requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home EN | 800 | 800 | 0,009 | 168 | 2055 | 332 KB | 18 |
| Home ES | 884 | 1140 | 0,004 | 37 | 2062 | 332 KB | 18 |
| Marfen EN | 876 | 940 | 0,019 | 0 | 1545 | 212 KB | 14 |
| Marfen ES | 856 | 912 | 0,005 | 0 | 1433 | 212 KB | 14 |
| Blog EN (vacío/noindex) | 704 | 704 | 0,003 | 0 | 1300 | 161 KB | 12 |
| Blog ES (vacío/noindex) | 680 | 680 | 0,002 | 0 | 1258 | 161 KB | 12 |

Son datos de laboratorio de un build local; no se comparan como serie con mediciones anteriores de commits distintos ni representan Core Web Vitals de campo. No se observó una regresión atribuible al retiro de rutas porque las mediciones se tomaron solo sobre páginas conservadas.

### 14.5 Rollback de Fase 4

1. Antes de integrar cualquier release, registrar el deployment estable de producción y el SHA exacto, que sigue siendo la referencia de la Fase 0 hasta que otra publicación aprobada lo sustituya.
2. Si hay una regresión crítica de home, Marfen, blog/RSS, noindex, canonical, hreflang o sitemap en Preview, no promover el cambio; corregir la rama antes de solicitar aprobación.
3. Si una futura publicación aprobada causa un problema, revertir el commit de Fase 4 en una rama de release o volver al deployment estable anterior. Esto restaura páginas y sitemap; no se agregan redirects para recuperar contenido.
4. Verificar estados HTTP: diez retiradas 410, ruta desconocida 404, rutas conservadas 200; revisar sitemap y headers/canonical/hreflang y confirmar que `main`/producción no cambiaron.
5. Registrar en Search Console las URLs retiradas y revisar cobertura/enlaces entrantes. Dado el cacheo de resultados 410, una restauración futura exige restaurar contenido bajo la misma ruta y esperar rastreo; no se promete reversión instantánea en índices.

### 14.6 Checklist de la rama y Preview

- [x] Suites completas: unitarias, type check, build, SEO y E2E.
- [x] `git diff --check` limpio; CV HTML/PDF inalterados.
- [x] Baseline de laboratorio almacenado fuera del repositorio y resumido arriba.
- [x] Las diez URLs dan HTTP 410 y una ruta aleatoria no registrada da 404.
- [x] `/`, `/es/`, Marfen, blog e RSS responden según disponibilidad; Preview conserva `X-Robots-Tag: noindex`.
- [x] Sitemap solo contiene rutas indexables y entradas de blog habilitadas por contenido publicado; canonicals apuntan a producción y hreflang no referencia traducciones vacías.
- [x] Preview corresponde al SHA de la rama y `dev.mgalvan.dev` no altera el deployment de producción.


### 14.7 Resultado comprobado de Preview

- Preview Ready de Vercel: `https://my-5ef983z06-marco-galvans-projects.vercel.app/`; alias de auditoría `https://dev.mgalvan.dev/`.
- Commit fuente de la implementación: `135b1b979e8c97850ae94d544dc1271b39385d38` en `feat/personal-brand-2027-phase-4`.
- El alias `dev.mgalvan.dev` quedó asignado a ese deployment. Las diez rutas aprobadas respondieron HTTP 410; una ruta aleatoria desconocida respondió 404 (la variante sin slash aplica la normalización 308 existente y termina en 404). Homes, Marfen, blog, RSS, sitemap y robots respondieron 200.
- Homes, Marfen, blog y feeds del dominio de desarrollo conservan `X-Robots-Tag: noindex, nofollow, noarchive`. Las homes y los casos canónicos mantienen URLs de producción; los índices de blog sin contenido tienen canonical propio y no emiten hreflang.
- Producción sigue asociada a `main` en `f6a406ef65b43349be121cea55ffb3701f3fb7d4`; no se modificó ni promovió. El dominio dev registra asociación de branch `develop` en Vercel, pero el alias comprobado resuelve al deployment Preview del commit indicado; no se modificó DNS ni esa asociación de configuración.


### 14.8 Retiro de CV aprobado

Marco aprobó que el CV pase a ser un documento privado. Antes de retirar los artefactos, se guardó una copia local de los dos PDFs, los datos y páginas Astro, componentes/layout/estilos y el script de exportación en `/home/marco/private/mgalvan-cv-private-2026-12-29`, fuera del workspace. El directorio tiene permisos `0700` y los archivos se conservaron sin alterar fechas ni contenido. Esa carpeta no está versionada ni se copia al build.

Las rutas `/cv/en/`, `/cv/es/`, `/Marco-Galvan-CV-EN.pdf` y `/Marco-Galvan-CV-ES.pdf` se responden con HTTP 410 mediante reglas exactas de Vercel. Se retiraron del árbol actual las páginas, datos, componentes, estilos, PDFs, script de exportación, scripts de pruebas específicos, scripts de empaquetado y enlaces públicos. La CTA de la presentación ahora dirige al contacto; LinkedIn, GitHub y X permanecen.

También se retiró de `public/social/` la tarjeta antigua que se usaba exclusivamente en los layouts del CV. El retrato WebP del sitio permanece porque también forma parte de la presentación personal de la home; no contiene por sí solo el documento ni sus datos estructurados.

**Límites de retirada:**

- El historial de Git conserva blobs de las fuentes y PDFs en commits anteriores. Este cambio no los purga y no se ejecutó `git filter-repo`, rebase ni force-push.
- Los deployments históricos de Vercel pueden seguir ofreciendo las rutas y archivos en sus hostnames inmutables. No se eliminaron deployments históricos.
- No se invalidaron cachés externos ni se puede afirmar que Google/Bing, proxies o terceros hayan purgado copias previamente descargadas. Las URL públicas actuales responden 410; la reevaluación del índice depende del siguiente rastreo.
- `docs/` conserva documentación histórica de los CV y de lanzamientos anteriores. No se despliega como contenido público del sitio; la documentación vigente omite los detalles personales y nombres de terceros. El historial de esos documentos también permanece en Git.

La verificación final debe confirmar ausencia de páginas/PDF de CV en `dist/client` y `.vercel/output/static`, ausencia del asset social antiguo, cuatro respuestas HTTP 410 en Preview, una ruta desconocida 404 y que producción conserve su deployment anterior.
