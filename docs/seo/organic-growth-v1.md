# Organic Growth V1 — Foundations

**Estado:** arquitectura comercial de Organic Growth V1 completa (14 páginas comerciales ES/EN). Fases 3.5 y 3.6/3.6.1 (Inteligencia artificial aplicada) publicadas en producción, esta última sin staging (ver «Publicación en producción» y «Cierre de las Fases 3.6 y 3.6.1»). Listo para activar Search Console. Pendientes humanos: confirmar la recepción del correo sintético y las acciones de Search Console. Fase 3.7 (desarrollo móvil dentro de Software a medida) aprobada visualmente por el propietario y publicada en producción el 15/12/2026 (ver «Publicación de la Fase 3.7»). Este documento prevalece sobre decisiones estratégicas anteriores en `docs/seo/`; los informes históricos conservan el contexto de su fecha.

## Estrategia y alcance

Estudio de software («Software studio» en inglés) con base en Argentina, modalidad remote-first y alcance internacional. El mercado principal es Latinoamérica hispanohablante y el secundario el mercado angloparlante. Las colaboraciones B2B son por proyecto, con alcance y entregables definidos. El objetivo es generar oportunidades comerciales calificadas, no maximizar visitas. El presupuesto adicional de infraestructura y herramientas es $0.

La investigación comercial preliminar orienta las siguientes rutas aprobadas para una fase posterior. Los términos y prioridades son hipótesis que se validarán con Search Console y otras fuentes gratuitas; no se generan páginas vacías.

| Contenido | Español | Inglés |
|---|---|---|
| Home | `/es/` | `/` |
| Software | `/es/servicios/software-a-medida/` | `/services/custom-software-development/` |
| Automatización | `/es/servicios/automatizacion-e-integraciones/` | `/services/automation-and-integrations/` |
| Web | `/es/servicios/desarrollo-web/` | `/services/web-development/` |
| Colaboraciones | `/es/colaboraciones/` | `/partnerships/` |
| Marfen | `/es/trabajos/marfen/` | `/work/marfen/` |

## Arquitectura técnica

### Desarrollo móvil dentro de Software a medida — Fase 3.7

**Decisión.** Se mantienen las cuatro capacidades comerciales (desarrollo web, software a medida, automatización e integraciones e inteligencia artificial aplicada). El desarrollo de aplicaciones móviles para iOS y Android pasa a ser una capacidad explícita dentro de Software a medida: no es una quinta categoría, no tiene página ni URL propia y no suma un identificador de contacto (las consultas usan `software` o `partnership`). Respaldo: la experiencia profesional del fundador con React Native y Expo (CV). No se afirma desarrollo nativo específico de cada plataforma (Swift, Kotlin), no se presentan proyectos de empleos anteriores como clientes o trabajos del estudio, y Marfen sigue presentándose como aplicación web con vista móvil, no como app para iOS o Android. Las colaboraciones B2B pueden incluir proyectos móviles, siempre por proyecto.

**Cambios.**

| Lugar | Cambio |
|---|---|
| Home ES/EN, tarjeta Software a medida | «Sistemas de gestión, plataformas digitales, herramientas internas y aplicaciones web y móviles a la medida de tu negocio.» / «Management systems, digital platforms, internal tools, and web and mobile applications tailored to your business.» El catálogo de los diccionarios se sincroniza. Hero, cuatro tarjetas y animaciones sin cambios. |
| Software a medida ES/EN | Descripción meta e intro del hero con «aplicaciones web y móviles». Nueva sección «Aplicaciones móviles conectadas con tu negocio.» / «Mobile apps connected to your business.» tras «Qué podemos construir»: texto (multiplataforma para iOS y Android, integración con sistemas, backend y herramientas de administración), tres casos de uso (equipos comerciales y de campo, operaciones y gestión de servicios, experiencias para clientes), enlace a `?service=software#contact` e ilustración. Nueva pregunta frecuente que distingue una app multiplataforma de una aplicación web responsiva. Title, H1 y las cuatro capacidades aprobadas sin cambios. |
| Colaboraciones ES/EN | Descripción meta («desarrollo web y móvil» / «mobile apps»), lead del hero con proyectos de aplicaciones móviles, modalidad «Desarrollo para agencias» y la nota de servicios relacionados («software a medida, incluidas las aplicaciones móviles»). H1, modelo por proyecto y complementariedad entre diseño e ingeniería sin cambios. |

**Sección nueva en lugar de un bloque existente.** La lista de capacidades admite una línea por elemento: el contenido aprobado (titular, descripción, casos y diferencial de solución completa) rompía su ritmo, y convertir «Aplicaciones web» en «web y móviles» obligaba a alterar una ilustración aprobada o a dejar texto e imagen desalineados. La sección continúa visualmente las capacidades: mismo fondo, etiqueta, H2 con la escala de la evidencia Marfen y lista numerada como la del enfoque. En pantallas de hasta 800 px el texto precede a la ilustración.

**Ilustración y movimiento.** Teléfono con una app esquemática (lista y botón), un backend con forma de arco Puente y tres unidades de servidor, y un panel de administración (barra lateral y tabla), unidos por conectores, dentro de un arco como el del hero. Movimiento único al entrar en pantalla (≈2,7 s): se pulsa el botón y aparece un registro en la app, se traza la conexión con el backend, sus indicadores se encienden, se traza la conexión con el panel, aparece la fila nueva y la app recibe la confirmación. Reutiliza el `IntersectionObserver` de la página, `is-entering`, `--ease-out` y `sw-press`; sin JavaScript o con movimiento reducido se muestra el estado final. Sin datos, textos ni interfaces realistas inventados. Se descartaron un teléfono aislado (no muestra la conexión con el negocio ni la solución completa) y reutilizar el núcleo de «Plataformas digitales» (sería intercambiable con esa capacidad). Las animaciones aprobadas no cambian; el único ajuste compartido es que el observador también incluye `.software-mobile__visual`.

**SEO.** Sin URL nuevas: el sitemap conserva las mismas 14 URL; canonical, hreflang, Open Graph, indexabilidad y enlazado interno no cambian. El `WebPage` del JSON-LD refleja las descripciones nuevas. No se añadió `Service` (el verificador lo excluye por una decisión anterior) y `knowsAbout` sigue derivando del catálogo de contacto: añadir móvil ahí implicaría un quinto servicio. La metadata de las homes no cambia porque enumera líneas de servicio y móvil forma parte de software a medida. Los términos incorporados son hipótesis sin volúmenes medidos (ver `keyword-strategy.md`, §4.4.1).

**Quality gates (15/12/2026, build desde salida limpia).** `pnpm check` 0 errores y 0 avisos (3 hints heredados); `pnpm test` 133 / 133 (línea base 124); `pnpm test:e2e` 118 / 118 en una corrida completa (línea base 114, medida antes de cambiar `src/`); `pnpm build`, `pnpm verify:seo` y `git diff --check` correctos; `pnpm qa:screens` (14 páginas × 7 anchos) sin hallazgos. El sitemap y el conjunto de páginas HTML son idénticos a los del build anterior (14 URL). Cobertura añadida: contrato de copy de software a medida (metadata, hero, capacidades aprobadas intactas, sección móvil, FAQ, ausencia de afirmaciones no respaldadas y de servicios, identificadores o rutas nuevos), descripción de la home sincronizada con el catálogo, colaboraciones con proyectos móviles; en navegador, estado final sin JavaScript y con movimiento reducido, animación única hasta el estado final, ausencia de desbordes y solapes en diez resoluciones y la tarjeta de la home en cuatro anchos. Las cuatro pruebas E2E nuevas fallan contra el `src/` anterior y pasan con el cambio.

**Rendimiento (laboratorio móvil, media de 3 corridas sobre builds antes y después en la misma máquina; servidor local sin compresión; no son datos de campo).** Software a medida EN / ES: LCP 668 → 676 ms y 664 → 672 ms (dentro del ruido), CLS 0,086 en EN (valor preexistente ya documentado; la corrida previa dio 0,060) y 0,000 en ES, TBT 0 ms y peso 143 / 144 → 152 KB sin comprimir por el SVG en línea, los estilos y el texto. Colaboraciones y homes sin regresión (mismo peso y LCP 704–744 ms).

**Otros motores (Playwright, 390 y 1440 px).** WebKit 26.5 y Firefox 151: software a medida, colaboraciones y homes cargan sin errores, sin desbordes, con un único H1 y la sección nueva en su estado final con movimiento reducido; la animación llega a su estado final al entrar en pantalla. Observación preexistente: en Firefox los estados iniciales ocultos de las ilustraciones de software a medida (las aprobadas y la nueva) se aplican con su propia transición alrededor de un segundo después de cargar, fuera de pantalla; no tiene efecto visible en un recorrido normal y no se modificó. Safari y dispositivos físicos siguen pendientes.

**Aprobación.** El propietario aprobó el 15/12/2026 la sección nueva, la ilustración de aplicación, backend y panel administrativo, la secuencia de animación, las composiciones desktop, tablet y mobile, los textos ES/EN, el copy de la home y de colaboraciones B2B y los cambios SEO, y autorizó commits, push y publicación en producción. No se harán más cambios creativos.

**Search Console.** Por decisión del propietario no se modifica Google Search Console: no se reenvía el sitemap ni se solicitan reindexaciones manuales; se mantiene el seguimiento orgánico existente.

**Pendientes.** Incorporar el resumen comercial al conocimiento de Mateo, Aitana y Geovanna (está en `docs/business/POSITIONING.md`, documento local no versionado, y en el informe de la fase), sin modificar todavía los agentes ni sus automatizaciones.

### Inteligencia artificial aplicada — Fase 3.6

**Estado.** Fases 3.6 y 3.6.1 cerradas: implementadas, verificadas y **aprobadas visualmente por el propietario** (hero, ilustraciones y animaciones, capítulo principal, evidencia de sistemas internos, composición desktop y mobile, copy ES/EN, footer y experiencia profesional previa del fundador). Se publican directamente en producción, sin staging. El inventario definitivo es de **14 páginas comerciales indexables y 2 CV HTML no indexables** (con sus PDF excluidos), lo que completa la arquitectura comercial de Organic Growth V1.

**Posicionamiento.** Capacidad de ingeniería aplicada a problemas concretos, no una agencia genérica de IA ni un proveedor de chatbots. Sin promesas de autonomía sin controles, precisión total, ahorros, sustitución de personas, modelos propios ni cumplimiento normativo; sin clientes ni métricas inventados. El hilo editorial es el criterio ya declarado: no toda necesidad requiere IA.

**Investigación comercial preliminar** (fuentes públicas gratuitas; sin volúmenes medidos). La investigación previa de `keyword-strategy.md` (SERP observadas) se complementó con las sugerencias públicas de búsqueda:
- «consultoría en inteligencia artificial para empresas» y «… automatizaciones y agentes IA» muestran intención comercial; «inteligencia artificial para empresas» y «aplicada a negocios» arrastran intención formativa (cursos, PDF) y «integración de inteligencia artificial» deriva a educación y ámbitos académicos.
- En inglés, «AI agent development services/company», «custom AI solutions for business/startups/small businesses» y «AI integration services» son comerciales; «enterprise AI integration» se mezcla con productos concretos (GitHub, QuickBooks).
- «desarrollo de soluciones con inteligencia artificial» no produjo señal útil.
- Conclusión: la metadata aprobada ya cubre los términos de intención comercial (agentes, asistentes, integraciones) y no se modificó. Es intención inferida, no volumen; el competidor local observado (agencias de automatización con IA para pymes) no muestra el ángulo «cuándo no usar IA». DuckDuckGo bloqueó la consulta automatizada y no se eludió.

**Alternativas del hero.**

| Alternativa | Decisión |
|---|---|
| A. Documentos sin estructura que atraviesan una arcada «intérprete», donde se marcan los datos relevantes, y llegan como un registro estructurado y revisado | **Elegida**: muestra interpretación y transformación (de la información a la acción) con objetos reconocibles |
| B. Una pregunta que consulta fuentes y vuelve como respuesta con citas | Reservada para la capacidad de conocimiento; sola solo explica un caso |
| C. Un flujo de bloques conectados | Descartada: es conexión sin interpretación y repite automatización |

**Hero.** Tres documentos (correo, factura, mensaje) entran con fragmentos que se resaltan; una línea de lectura recorre la arcada una vez, cuyos tres campos (persona, fecha, importe) tienen su glifo; los fragmentos viajan hasta un registro estructurado, donde se llenan los campos y se confirma con una marca y un botón de aprobación. Evita cerebros, robots, esferas y nodos. La secuencia dura unos 4,5 s, corre una vez y su estado final es el estático.

**Capacidades** (cada una con lógica de movimiento propia):

| Capacidad | Ilustración | Movimiento |
|---|---|---|
| Agentes y asistentes | Contexto, agente, tres herramientas dentro de un límite discontinuo y una puerta de aprobación | La solicitud entra, el agente elige una herramienta, la puerta de aprobación se confirma y la herramienta se activa |
| Sistemas de conocimiento | Pila de fuentes, consulta y respuesta con citas | Las fuentes relevantes avanzan, se trazan los vínculos y la respuesta se escribe con sus citas |
| Procesamiento de información | Documento con fragmentos marcados y tabla de campos con etiqueta de clasificación | Los fragmentos marcados viajan a las celdas y se asigna la clasificación |
| Integración en productos | Aplicación existente con un panel de sugerencia (aceptar / editar) | El panel entra, propone, se acepta y el campo se completa |

**Capítulo principal: «Mucho más que un modelo de inteligencia artificial».** Escenario conceptual con una arcada central (el sistema) y cinco estados: solicitud, recuperación de contexto desde fuentes, interpretación y plan, herramientas dentro de un perímetro de permisos y validación con revisión humana antes del resultado. Reutiliza el motor sticky de colaboraciones: scroll nativo, estados que aparecen y desaparecen al ir hacia atrás, relleno inicial para que la escena quede completa, escena fija arriba en móvil y paso activo marcado con borde y número (sin atenuar texto, por contraste AA). Etiquetado «Escenario conceptual» en la vista y en el pie, e indica que no todos los casos necesitan agentes autónomos ni la misma arquitectura.

**Evidencia (refinada en la Fase 3.6.1).** La sección ya no usa Marfen como evidencia de IA ni comunica limitaciones internas de documentación. Ahora presenta, con la autorización del propietario, las prácticas internas del estudio —agentes especializados, investigación comercial asistida, organización y análisis de información, planificación de contenidos, integración con herramientas y flujos, contexto operativo persistente y revisión y aprobación humana— bajo el titular «Aplicamos inteligencia artificial en nuestra propia operación» (eyebrow «Ingeniería en la práctica · Sistemas propios»). La ilustración es una representación conceptual etiquetada como tal: tres carriles de tarea (investigación comercial, información y contenidos), cada uno con un agente especializado, herramientas genéricas, una columna de revisión humana y un resultado distinto, más una banda de contexto persistente; el movimiento breve (una vez, al entrar) traza los vínculos, activa los agentes, confirma la revisión y muestra el resultado. No se publican nombres de agentes, proveedores, modelos, conversaciones, prospectos ni datos operativos, y no se afirma que los componentes se hayan desarrollado desde cero («construimos sobre modelos y herramientas existentes»). Se distinguen tres niveles: sistemas internos del estudio (no son proyectos para clientes), experiencia profesional previa del fundador (Andulia, Helmcode 2025, y Estudialo AI, respaldados por el CV) y proyectos para clientes (no se presentan). Marfen queda solo como enlace contextual a ingeniería de software, sin sugerir que incorpora IA.

**Atribución confirmada por el propietario.** Las referencias a Andulia, Helmcode y Estudialo AI son correctas y su publicación está autorizada bajo la atribución actual. La página mantiene diferenciados los sistemas internos del estudio, la experiencia profesional previa del fundador y los proyectos para clientes (no se presentan).

**Arquitectura.** Ruta `applied-ai` (tipo `service`) en el registro: `/es/servicios/inteligencia-artificial-aplicada/` ↔ `/services/applied-ai/`; canonical, hreflang recíproco, `x-default` en inglés y sitemap con 14 URL. Archivos: `src/data/applied-ai.ts`, `src/components/applied-ai/` (página, visuales y estilos) y las dos páginas. Sin dependencias nuevas; el footer compartido se reutiliza.

**Enlazado.** Enlace «Conocer el servicio» en la tarjeta de IA de ambas homes (único cambio en páginas existentes, sin tocar su composición ni animaciones). La página enlaza a automatización e integraciones (con la diferencia entre automatización e IA), software a medida y colaboraciones, y al caso Marfen.

**Contacto.** Se reutiliza el identificador existente `ai`: los CTA van a `/<home>?service=ai#contact` conservando el idioma, con selección editable y sin datos personales en la URL; la Action, sus validaciones y la protección contra abuso no cambiaron. Pruebas con respuestas simuladas, sin envíos reales.

**Quality gates.** `pnpm check` 0 errores y 0 avisos (3 hints heredados); `pnpm test` 124 / 124 (línea base 118); `pnpm test:e2e` 114 / 114 (línea base 98; la prueba de resoluciones de la nueva sección se corrigió tras un falso positivo propio y se volvió a ejecutar); build limpio, `pnpm verify:seo`, `pnpm qa:screens` (14 páginas × 7 anchos, sin hallazgos) y `git diff --check` correctos. Cobertura añadida: copy y metadata aprobados, términos y promesas excluidos, evidencia, inventario de 14 + 2, contacto, estático sin JavaScript, movimiento, cinco estados de la escena en seis resoluciones, desbordes y solapes en diez resoluciones y enlace desde las homes. Auditoría SEO propia sobre el HTML generado sin problemas (canonical, hreflang, selectores, jerarquía, JSON-LD, enlaces).

**Rendimiento (laboratorio móvil, media de 3 corridas; no son datos de campo).** IA EN: LCP 764 ms, CLS 0,000, 169 KB; IA ES: LCP 764 ms, CLS 0,037, 170 KB (cambio de fuente en el primer pintado, mismo patrón que otras páginas ES/EN). El resto sin regresión (660–804 ms; la home ES tuvo una corrida atípica de 1,8 s, ya observada antes en esa página y sin relación con este cambio).

**Riesgos y pendientes.** Aprobación visual del propietario; las keywords siguen siendo hipótesis; las automatizaciones y software no enlazan de vuelta a IA (ajuste opcional posterior). Publicación: mismo procedimiento de «Release Readiness» sin staging (commits, push a `develop`, merge `--no-ff` a `main`, tag de rollback nuevo y smoke tests); el sitemap pasará a 14 URL y conviene solicitar su indexación en Search Console.

### Colaboraciones tecnológicas — Fase 3.4

**Posicionamiento.** Página comercial dirigida a otra audiencia (agencias, estudios de diseño, consultoras y empresas con proyectos definidos), no una capacidad técnica equivalente a software a medida. Presenta a mgalvan.dev como estudio de software y socio tecnológico por proyecto, sin staff augmentation, disponibilidad ilimitada, plazos o condiciones universales, ni casos, logos, testimonios o métricas de agencias (la evidencia es Marfen y mgalvan.dev, declarados trabajos propios). Las keywords son hipótesis preliminares, no demanda medida.

**Rutas y metadata.** `/es/colaboraciones/` ↔ `/partnerships/`, tipo `partnership` en `src/data/routes.mjs`; canonical autorreferencial, hreflang recíproco, `x-default` en inglés y sitemap con alternates generados desde el registro. Title y description son los aprobados en la especificación. El inventario queda en 12 páginas comerciales indexables y 2 CV HTML no indexables.

**Alternativas creativas del hero.**

| Alternativa | Decisión |
|---|---|
| A. Dos arcos Puente, uno con diseño (artboard, paleta, tipografía, wireframe) y otro con ingeniería (código, árbol de componentes, pruebas), que convergen en un resultado compartido | **Elegida**: muestra complementariedad entre dos partes y un resultado común con objetos reconocibles |
| B. Una especificación que cruza un puente y se convierte en página | Descartada: relato lineal de entrega, no reciprocidad; se parece al hero de desarrollo web (wireframe → diseño) |
| C. Navegador y móvil que se ensamblan | Descartada: repite la idea de piezas que se ensamblan de software a medida y sugiere un producto, no una relación entre partes |

**Hero.** Los dos arcos se trazan; el diseño entra desde la izquierda (paleta, «Aa», artboard con guías) y la ingeniería desde la derecha (árbol de componentes, código que se escribe, comprobación). Un puente corto une los arcos, dos conectores bajan y una ventana compartida aparece con la mitad de diseño (imagen, titulares) y la de ingeniería (lista validada, botón). La secuencia dura unos 4,5 s, corre una vez y su estado final es el estático.

**Ilustraciones de modalidades (lógica propia de cada una).**

| Modalidad | Ilustración | Movimiento |
|---|---|---|
| Desarrollo para agencias | Hoja de especificaciones (paleta, tipografía, medidas) junto a componentes (botón, campo, tarjeta) | Los esbozos discontinuos se convierten en componentes construidos y la flecha se traza |
| Capacidades técnicas complementarias | Proyecto existente con un hueco discontinuo y un módulo técnico `{ }` | El módulo se desliza, encaja, se encienden sus conectores y aparece la confirmación |
| Colaboraciones white-label | Capa técnica oscura detrás de una ventana con la identidad del socio (marcador de posición, no un logo) | La ventana del socio pasa al frente y la capa técnica queda debajo, atenuada |
| Evolución de proyectos existentes | Arco existente al que se añade un arco exterior con nuevos módulos | El arco exterior se traza, los módulos se incorporan y aparece la flecha de crecimiento |

**Capítulo principal: «Una forma de trabajar en conjunto».** Escenario conceptual con dos arcos (Socio y mgalvan.dev) y cinco estados: contexto y dirección, acuerdo (documento compartido y puente), capacidades técnicas, desarrollo con revisiones (flechas bidireccionales y validaciones sobre un proyecto compartido) y entrega con documentación y continuidad opcional. Alternativas: un scrub continuo ligado al scroll como en la evidencia de desarrollo web (descartado: los cinco estados son discretos y de lectura, no una transformación continua) y una secuencia temporizada al entrar (descartada: no permite leer a ritmo propio). Se eligió un escenario sticky con scroll nativo: el paso activo se calcula con la posición de cada elemento de la lista, la escena cambia de estado con transiciones y se puede volver atrás. El recorrido mide unas 1,9 pantallas (un relleno inicial garantiza que la escena quede fija y completa antes del primer paso). En pantallas de menos de 900 px la escena queda fija arriba y los pasos desfilan debajo. Sin JavaScript o con `prefers-reduced-motion` se muestran el estado final y la lista completa. Cada vista se etiqueta «Escenario conceptual». Se evitó una escena con texto atenuado: el paso activo se marca con borde y número, para conservar el contraste AA.

**Evidencia.** Marfen (producto propio) y mgalvan.dev (experiencia web propia), con enlaces al caso Marfen, al servicio de desarrollo web, y a software a medida y automatización. Se reutilizan `marfen-pos-720/1440.webp` y un recorte de 960 × 600 px de la captura existente de mgalvan.dev (28–29 KB frente a 105–112 KB de la captura completa).

**Formulario.** No existía un identificador adecuado: se añadió `partnership` a los ids compartidos (`src/data/service-ids.mjs`, declaraciones, etiquetas de validación y correo, y una entrada en ambos diccionarios). Los ids anteriores y la Action no cambian. Los CTA apuntan a `/<home>?service=partnership#contact` (sin datos personales en la URL), preservan el idioma y la selección sigue siendo editable. Las pruebas usan respuestas simuladas; no hubo envíos reales.

**Enlazado.** Enlace contextual rastreable en la sección de servicios de ambas homes (junto a la nota de continuidad, sin añadir ítems a la navegación ni alterar sus animaciones), selector de idioma entre las dos versiones y enlaces de salida hacia desarrollo web, software a medida, automatización y el caso Marfen. El footer reutiliza `footer-reveal.ts` vía el layout compartido.

**Calidad (secuencia final).**

| Gate | Resultado |
|---|---|
| `pnpm check` | 0 errores, 0 avisos |
| `pnpm test` | 117 / 117 (línea base 107) |
| `pnpm test:e2e` | 98 / 98 (línea base 82) |
| `pnpm build` | correcto |
| `pnpm verify:seo` | correcto |
| `pnpm qa:screens` | sin hallazgos automáticos |
| `git diff --check` | limpio |

Cobertura añadida: metadata y copy aprobados, ausencia de promesas y términos excluidos, evidencia sin cifras ni clientes, 12 + 2 rutas, id de contacto, estático sin JS, movimiento, cinco estados de la escena en seis resoluciones (solapes, plegado y desbordes), y titulares, columnas y hero en diez resoluciones; el footer animado se comprueba también en las páginas nuevas.

**Rendimiento (laboratorio móvil, media de 3 corridas; no son datos de campo).** Partnerships EN: LCP 724 ms, CLS 0,000, 159 KB. Partnerships ES: LCP 724 ms, CLS 0,030, 159 KB. El desplazamiento de 0,030 coincide con el cambio de fuente en el primer pintado, el mismo patrón que automatización EN (0,027), y queda por debajo de 0,1. Las demás páginas se mantienen: software 668–672 ms, automatización 664–668 ms, desarrollo web 688–692 ms.

**Estado.** Implementada, verificada localmente y aprobada visualmente por el propietario del estudio (ver «Cierre de la Fase 3.4»). Sin commits, push ni despliegue.

#### Cierre de la Fase 3.4 y de la arquitectura comercial

**Aprobación.** El propietario del estudio aprobó la revisión visual de la Fase 3.4: hero, las cuatro ilustraciones de modalidades, el capítulo «Una forma de trabajar en conjunto», la evidencia y el footer, en español e inglés. La fase queda cerrada y con ella la arquitectura comercial de Organic Growth V1.

**Inventario final.** 12 páginas comerciales indexables (2 homes, 2 caso Marfen, 6 servicios —software a medida, automatización e integraciones y desarrollo web— y 2 colaboraciones) y 2 CV HTML no indexables. No existen rutas no autorizadas; las páginas por industria, los artículos y la Fase 4 no se implementaron.

| Familia | ES | EN |
|---|---|---|
| Home | `/es/` | `/` |
| Caso Marfen | `/es/trabajos/marfen/` | `/work/marfen/` |
| Software a medida | `/es/servicios/software-a-medida/` | `/services/custom-software-development/` |
| Automatización e integraciones | `/es/servicios/automatizacion-e-integraciones/` | `/services/automation-and-integrations/` |
| Desarrollo web | `/es/servicios/desarrollo-web/` | `/services/web-development/` |
| Colaboraciones tecnológicas | `/es/colaboraciones/` | `/partnerships/` |
| CV (`noindex`) | `/cv/es/` | `/cv/en/` |

**Decisiones creativas.** Concepto «capacidades que se complementan»: el isotipo Puente como convergencia de dos partes; hero de dos arcos (diseño e ingeniería) que convergen en un resultado compartido; cuatro ilustraciones de modalidades con lógica de movimiento propia; escenario narrativo sticky de cinco estados identificado como conceptual, sin dependencias, con alternativa estática completa, reduced-motion y contraste AA. Evidencia limitada a Marfen y mgalvan.dev como trabajos propios.

**Decisiones técnicas.** Tipo de ruta `partnership` en el registro central; metadata, canonical, hreflang recíproco, `x-default` en inglés y sitemap generados desde el registro; verificador SEO ampliado con las dos páginas; enlace contextual rastreable desde ambas homes sin alterar la navegación; recorte ligero de la captura de mgalvan.dev para la evidencia.

**Formulario.** Se incorporó el identificador `partnership` (etiquetas ES «Colaboraciones tecnológicas» y EN «Development partnerships») a los ids compartidos, las declaraciones de tipos, los diccionarios y los textos del correo. Los identificadores anteriores y la Action no cambiaron. El CTA usa `?service=partnership#contact` sin datos personales y la selección es editable. Las pruebas usan respuestas simuladas.

**Preservación.** El footer compartido (`footer-reveal.ts` vía `Layout.astro`) se reutiliza sin lógica duplicada y se comprueba en las páginas nuevas. No se modificaron las animaciones aprobadas de la home, el caso Marfen, software a medida, automatización ni desarrollo web.

**Quality gates finales.** `pnpm check` 0 errores y 0 avisos; `pnpm test` 117 / 117; `pnpm test:e2e` 98 / 98; `pnpm build`, `pnpm verify:seo` y `git diff --check` correctos; `pnpm qa:screens` sin hallazgos automáticos.

**Mediciones finales de laboratorio móvil** (media de 3 corridas; no son datos de campo):

| Página | LCP | CLS | Peso |
|---|---|---|---|
| Partnerships EN / ES | 724 / 724 ms | 0,000 / 0,030 | 159 / 159 KB |
| Software EN / ES | 668 / 672 ms | 0,086 (preexistente) / 0,000 | 143 / 144 KB |
| Automatización EN / ES | 668 / 664 ms | 0,027 / 0,000 | 173 / 174 KB |
| Desarrollo web EN / ES | 692 / 688 ms | 0,027 / 0,000 | 143 / 143 KB |

El CLS de Partnerships ES coincide con el cambio de fuente en el primer pintado, como en automatización EN, y queda por debajo de 0,1.

**Estado de pendientes operativos (12/2026).**

| Pendiente | Estado |
|---|---|
| Recepción histórica del correo del formulario | **Cerrada**: validada por el propietario del estudio el 10/12/2026; no se vuelve a abrir |
| Comprobación de entrega en el entorno publicado | Pendiente para la Fase 3.5: un único envío sintético autorizado tras publicar, con confirmación de recepción |
| Elegibilidad comercial del hosting (Vercel Hobby) | **No resuelta; riesgo aceptado por el propietario** (decisión temporal, ver «Hosting»). El release candidate no certifica el cumplimiento de las condiciones comerciales del plan |
| Comprobaciones posteriores al despliegue (redirects, `X-Robots-Tag`, sitemap real, PDF, Search Console, Analytics) | Pendientes; solo pueden hacerse tras desplegar (plan en «Release Readiness») |
| Limitación de frecuencia de la Action | Pendiente: regla de Vercel Firewall sin coste antes de producción (ver «Release Readiness») |
| Plan de Vercel Analytics | Decidido: se mantiene sin eventos personalizados |
| Revisión de Safari y móviles físicos | Se hará durante la validación de staging |
| Página 404 propia | Fuera de alcance de esta fase (decisión del propietario) |

**Siguiente fase: 3.5 — Hosting, publicación y validación.** Alcance previsto: resolver la elegibilidad comercial del hosting y decidir entre mantener Vercel o migrar (la evaluación está en «Hosting»); preparar la publicación y las variables de entorno; desplegar con autorización del propietario; ejecutar las comprobaciones HTTP posteriores y la prueba de entrega en el entorno publicado; enviar el sitemap a Search Console; registrar los resultados. No incluye páginas por industria, artículos ni la Fase 4.

### Desarrollo web — Fase 3.3

Se compararon un conjunto de dispositivos y una composición que evoluciona desde la estructura de una página hasta una experiencia responsive. Se eligió la segunda porque muestra decisiones de diseño e implementación, no solo pantallas. La evidencia principal usa capturas de la home real del estudio, sin presentarla como trabajo de cliente ni atribuirle resultados comerciales. La dirección artística está pendiente de revisión humana.

**Refinamiento 3.3.1.** El hero escenifica tres estados: wireframe con guías y marcador de imagen, diseño con jerarquía y arco, y adaptación a móvil mediante un contorno punteado que se resuelve en el dispositivo terminado; sin JavaScript o con movimiento reducido solo se muestra la composición final. El capítulo de evidencia se evaluó frente a un mosaico de capítulos con máscaras de arco y a la reutilización en vivo del gráfico del hero. Se eligió un recorrido: un navegador y un teléfono muestran capturas reales de cuatro capítulos de la home (portada, trabajo, servicios y enfoque) y avanzan sincronizados con el scroll nativo, con pausas en cada capítulo. El avance se calcula con una variable CSS actualizada solo mientras el bloque es visible; no hay scroll hijacking, iframes ni video. Las tiras son WebP localizados (`web-evidence-{es,en}-{desktop,mobile}.webp`, cargadas de forma diferida) generados a partir de la home y deben regenerarse si cambia su composición. La metodología sustituye símbolos abstractos por cuatro ilustraciones funcionales (brief, wireframe, código, validación) con un detalle animado al entrar en pantalla. La lista de seis aspectos verificables proviene del brief de la fase; no se asocia 1:1 con cada capítulo mostrado.

**Ajuste de ritmo 3.3.2.** El escenario queda fijado (`position: sticky`, scroll nativo) sobre una pista de 2,4 alturas de viewport. Cada capítulo mantiene una pausa de unos tres cuartos de su tramo y las transiciones ocupan el 25 %. El navegador y el teléfono comparten una fila sin superponerse, con tamaño derivado de la altura disponible; el riel y la lista quedan fuera del recorrido de las capturas. En pantallas angostas el navegador es pequeño y estático y solo el teléfono se anima. Se recortaron de nuevo las tiras con un encuadre limpio del capítulo de trabajo.

### Automatización e integraciones — Fase 3.2

La dirección artística recibió aprobación humana. Las fases 3.2, 3.2.1, 3.2.2 y 3.2.3 quedan cerradas técnicamente en la implementación local: narrativa y rutas bilingües; refinamiento del movimiento; rediseño semántico del hero y las capacidades; y rediseño del ejemplo práctico. Los quality gates de cierre pasaron en `develop`. No se autorizó el despliegue.

Se evaluaron una cuadrícula de herramientas, un panel de estados y un recorrido editorial conectado. Se eligió un circuito de pedido ilustrativo: un evento atraviesa validación, actualización y notificación, con revisión humana cuando corresponda. Los arcos y líneas relacionan las partes sin representar un producto real. La secuencia acompaña el scroll sin bloquearlo; todos sus pasos permanecen disponibles sin JavaScript y con movimiento reducido. Los principios vigentes para futuras páginas se encuentran en [dirección de arte](../design/software-studio-direction.md#principios-vigentes-para-páginas-comerciales).

### Software a medida — Fase 3.1.2 (hero, capacidades y footer compartido)

**Hero.** Alternativas evaluadas: (1) bloques geométricos del isotipo que se desplazan (descartada: solo mueve formas, sin significado de software); (2) un flujo de nodos conectados (descartada: reproduce el lenguaje de automatización); (3) una interfaz completa que aparece (descartada: UI falsa compleja y similar a desarrollo web). Elegida: **piezas dispersas que se ordenan, se conectan y se ensamblan**. Cuatro documentos reconocibles (tabla de registros, gráfico de panel, lista de tareas, formulario) arrancan sueltos, inclinados y con contorno discontinuo, que representa necesidades aisladas. Se alinean en una retícula (definición), se trazan las conexiones entre ellas (integración) y se cierra el arco con una barra de cabecera (solución a medida). El estado final es el estado estático; la secuencia dura unos 4 s y no se repite.

**Capacidades.** Cada ilustración muestra la función del título, no un patrón genérico:

| Capacidad | Ilustración | Movimiento |
|---|---|---|
| Sistemas de gestión | Navegación por módulos, tabla de registros y un registro nuevo | Filas en cascada; el módulo activo se resalta y entra el registro nuevo |
| Aplicaciones web | Ventana con formulario (campo, interruptor, botón) y resultados | El campo se completa, el interruptor cambia, el botón se pulsa y aparece la tarjeta resultante |
| Herramientas internas | Tablero de tareas por estados | Una tarea avanza de columna y se marca como completada |
| Plataformas digitales | Núcleo con aplicación móvil, sitio, base de datos y usuarios relacionados | Las partes se acercan al núcleo y se trazan las relaciones |

Se activan con `IntersectionObserver` (`is-entering`); sin JavaScript o con `prefers-reduced-motion` se muestra el estado final completo. Visual en `src/components/custom-software/software-visual.astro`.

**Footer compartido.** Causa: la elevación de «mgalvan.dev» (`.js .foot__w` parte de `translateY(60%)`) solo recibía `is-in` desde `src/scripts/motion.ts`, que solo se importa en la home y el caso Marfen. En las páginas de servicio el texto quedaba oculto bajo el recorte del footer. Solución: `src/scripts/footer-reveal.ts`, cargado por `Layout.astro` en todas las páginas, observa `.foot` y añade `is-in` una sola vez; las reglas CSS originales de `arcos.css` no cambian. El atributo `data-footer` en `<html>` evita que el respaldo de `rev-all` fuerce el estado final cuando el script sí funciona, y lo aplica si no cargó.

#### Cierre de la Fase 3.1.2

**Estado:** cerrada técnica y visualmente. La revisión humana aprobó el hero, las cuatro ilustraciones de capacidades y sus animaciones, y el comportamiento del footer compartido.

**Corrección arquitectónica del footer.** La elevación de «mgalvan.dev» dejó de depender de `motion.ts` (solo home y caso Marfen). Un único módulo, `src/scripts/footer-reveal.ts`, cargado por `Layout.astro`, activa `is-in` en todas las páginas con `.foot`; no hay parches por página ni lógica duplicada. El diseño, los tiempos y las reglas CSS originales se conservan, y `prefers-reduced-motion` y la ausencia de JavaScript muestran el estado final.

**Comprobaciones previas al cierre.**
1. Respaldo de 4 s del footer: con el script cargado, `data-footer="ready"` impide que la regla de respaldo se aplique. Tras 5,2 s sin hacer scroll, el texto seguía oculto (`translateY` ≈ 60 %) en software ES, desarrollo web EN y home móvil, y se elevó al llegar al footer. No había defecto.
2. Título del capítulo Marfen: **defecto confirmado** en español. «funcionamiento.» a 86 px desbordaba su columna y pisaba la captura desde ~1600 px (−26 px), con holguras de solo 18–30 px entre 1100 y 1440 px. Corrección mínima: `font-size: clamp(34px, 4.4vw, 64px)` para `.software-proof h2` desde 801 px; en móvil no cambia. Tras la corrección, la holgura es ≥ 80 px de 1100 a 2560 px en ES y EN, sin solapes en la página del caso Marfen y sin desbordes horizontales. Prueba de regresión añadida en `scripts/e2e/home.test.mjs`.

**Quality gates finales (en secuencia).**

| Gate | Resultado |
|---|---|
| `pnpm check` | 0 errores, 0 avisos |
| `pnpm test` | 107 / 107 |
| `pnpm test:e2e` | 82 / 82 |
| `pnpm build` | correcto |
| `pnpm verify:seo` | correcto |
| `pnpm qa:screens` | sin hallazgos automáticos |
| `git diff --check` | limpio |

**Rendimiento (lab móvil, media de 3 corridas).**

| Página | LCP | CLS | Peso |
|---|---|---|---|
| Software EN | 676 ms | 0,086 (preexistente: 0,085) | 143 KB |
| Software ES | 676 ms | 0,000 | 144 KB |
| Automatización EN / ES | 676 / 660 ms | 0,027 / 0,000 | 173 / 174 KB |
| Desarrollo web EN / ES | 692 / 676 ms | 0,027 / 0,000 | 143 / 143 KB |

Software pasa de 133 KB a 143–144 KB (SVG inline y el módulo del footer) sin cambio de LCP frente a la base (~650–700 ms). Automatización y desarrollo web se mantienen en su base (172–173 KB y 142 KB).

**Animaciones previamente aprobadas.** No se modificaron las de automatización, las de desarrollo web, las de la home ni el caso Marfen; sus gates E2E siguen en verde. Solo cambian el hero y las capacidades de software y la activación compartida del footer.

**Pendiente para la Fase 3.4.** El repositorio queda preparado; no se implementó nada de colaboraciones B2B. La recepción efectiva del correo del formulario quedó validada por el propietario del estudio el 10/12/2026 (ver «Estado de pendientes»). Sigue sin resolver la elegibilidad comercial de Vercel Hobby, que condiciona la publicación.

#### Estado de pendientes (10/12/2026)

| Pendiente | Estado |
|---|---|
| Recepción efectiva del correo del formulario de contacto | **Validada por el propietario del estudio**, que confirmó personalmente que llega a su bandeja. No se realizaron nuevos envíos ni cambios en el formulario. |
| Elegibilidad comercial del hosting (Vercel Hobby) | Pendiente; resolver con las condiciones vigentes antes de publicar |
| Comprobaciones posteriores al despliegue (redirects, `X-Robots-Tag`, sitemap, PDF, prueba de entrega con la versión publicada, Search Console, Analytics) | Pendientes; solo pueden hacerse tras desplegar |
| Fase 3.4 — Colaboraciones B2B | Cerrada y aprobada visualmente por el propietario (ver «Cierre de la Fase 3.4»); no publicada |
| Fase 3.5 — Hosting, publicación y validación | Siguiente fase; sin iniciar |

### Software a medida — Fase 3.1

La composición «construir un sistema» transforma las piezas del isotipo Puente en módulos conectados: hero con ensamblaje, capítulo oscuro para los problemas, lista editorial de capacidades, evidencia propia de Marfen y cierre de conversación. Se evaluaron una cuadrícula uniforme de servicios y un relato centrado en un diagrama: se eligió el segundo por su continuidad con Arcos sin repetir tarjetas. La entrada de los módulos y la transición de la imagen son progresivas, con estado estático para movimiento reducido y sin depender de JavaScript. La dirección visual recibió aprobación humana.

Las rutas `/es/servicios/software-a-medida/` y `/services/custom-software-development/` corresponden a una única identidad localizada. El CTA usa `?service=software#contact` en la home del idioma correspondiente; el selector valida el valor contra las opciones disponibles y permite cambiarlo. Sin JavaScript quedan disponibles correo y WhatsApp.

`src/data/routes.mjs` registra identidad, idioma, ruta, tipo, publicación e indexabilidad. Sus declaraciones TypeScript están en `routes.d.mts`. Las páginas existentes, sus selectores y el sitemap consultan el registro. Las traducciones publicadas y con igual indexabilidad forman un grupo; una página sin alternativa no anuncia `hreflang`. Se mantiene el inglés como `x-default` de los grupos bilingües actuales. El inventario solo contiene páginas existentes; CV es público pero no indexable.

El layout `Layout.astro` continúa gestionando metadata y JSON-LD; `studio.astro`, `studio-case.astro` y `contact-cta.astro` son puntos de reutilización para las páginas posteriores. Las páginas futuras deberán declarar metadata localizada, URL registrada, relaciones editoriales y CTA contextual. Las páginas de servicio existentes enlazan al formulario de la home del mismo idioma con un identificador de servicio no personal; el selector valida la opción y sigue siendo editable. Mantener casos enlazados cuando sean relevantes y autorizados.

No se incorpora un CMS ni Content Collections por adelantado. Evaluar colecciones nativas cuando exista una necesidad real de varias entradas tipadas y contenido editorial repetible. No exigir paridad de publicación si no hay una traducción de calidad.

## Publicación de la Fase 3.7 — Desarrollo móvil dentro de Software a medida

**Decisión.** El propietario aprobó la revisión visual y autorizó commits, push y publicación en producción el 15/12/2026. Se mantienen Vercel Hobby (riesgo comercial ya aceptado), el presupuesto $0, las dependencias, el hosting y la configuración. Por decisión del propietario no se tocó Google Search Console: no se reenvió el sitemap ni se solicitaron reindexaciones.

**Validación previa (build desde salida limpia).** `pnpm check` 0 errores y 0 avisos (3 hints heredados); `pnpm test` 133 / 133; `pnpm test:e2e` 118 / 118; `pnpm build`, `pnpm verify:seo` y `git diff --check` correctos. El diff solo contenía los archivos aprobados (sin cambios en dependencias, configuración, rutas, Action ni `public/`). Las 14 páginas indexables conservan canonical, hreflang y robots idénticos al build anterior al cambio, y el sitemap las mismas 14 URL.

**Git.** `develop` se avanzó con `git merge --ff-only origin/main` (sin cambios de archivos) y recibió `b2e9f14` (feat) y `384438e` (docs). El push de `develop` generó un Preview Ready; `dev.mgalvan.dev` sirvió el contenido nuevo con `X-Robots-Tag: noindex, nofollow, noarchive`. Tag de rollback anotado y publicado `pre-mobile-positioning-v1` sobre `97b721e` (estado previo de `main`). Merge `--no-ff` `0e7124d` en `main` y push, sin force push ni cambios remotos ajenos.

**Despliegue.** Production construido desde `0e7124d`: Ready en 12 s (estado de Vercel «Deployment has completed» en GitHub, despliegue 8581279352, y `vercel ls`). No se promovió ningún Preview.

**Smoke test en `https://mgalvan.dev`** (seis páginas afectadas a 390, 768 y 1440 px, y movimiento a 390 y 1280 px; sin envíos de formulario):
- Las seis páginas responden 200 sin `X-Robots-Tag`, con `meta robots` `index, follow, max-image-preview:large`; title, description, Open Graph, Twitter, canonical, hreflang (`es`, `en` y `x-default` en inglés) y `WebPage` del JSON-LD coinciden con lo aprobado, sin `Service`, `Offer`, `Review` ni `FAQPage`.
- Copy actualizado en la home (tarjeta de software a medida), software a medida (intro, sección móvil, tres casos, FAQ y enlace) y colaboraciones (lead, modalidad y nota).
- La sección móvil es visible en su estado final con movimiento reducido; con movimiento, la ilustración parte del estado inicial y llega al final al entrar en pantalla.
- Animaciones previas activas: hero y cuatro diagramas de software a medida, hero, modalidades y escena de cinco estados de colaboraciones, palabras del hero y panel de servicios de la home, y footer en todas.
- Sin desbordes, con un único H1 y sin imágenes rotas, anclas inválidas ni errores de consola (las balizas de analítica se bloquearon durante la prueba).
- CTA: el enlace móvil lleva a `/es/?service=software#contact` y `/?service=software#contact` con «software» preseleccionado; los de colaboraciones, a `partnership`; en la home, «Consultar» preselecciona software y «Conocer el servicio» enlaza al servicio. Los 14 enlaces internos únicos responden 200.

**Inventario y resto del sitio.** `sitemap-0.xml` contiene exactamente las mismas 14 URL del registro; las 14 responden 200 con canonical autorreferencial e indexación, los CV siguen con `noindex, follow` y los PDF con `X-Robots-Tag: noindex, nofollow, noarchive`; `robots.txt` sin cambios. `qa:screens` sobre producción (14 páginas × 7 anchos) sin hallazgos. Cabeceras de seguridad y HSTS presentes, redirecciones 308 vigentes y POST de origen ajeno a la Action → 403 (rechazo por origen, sin consulta ni correo). Los scripts de Vercel Analytics y Speed Insights responden 200 y su módulo es idéntico al del despliegue anterior.

**`[vercel skip]` no omite despliegues.** El merge documental `97b721e` de la Fase 3.6 llevaba `[vercel skip]` y Vercel lo desplegó igualmente en Production (GitHub y la CLI lo registran). La documentación de Vercel solo prevé el Ignored Build Step, que es configuración del proyecto y no se modificó. Por eso la fusión de este registro en `main` genera otro despliegue de Production con el mismo contenido del sitio, después de terminar la verificación.

**Rollback.** Tras ese despliegue documental, el Instant Rollback de Hobby apunta al despliegue de esta publicación, no al anterior. Para revertir la Fase 3.7: `git revert -m 1 0e7124d` en `main` y push sin force push, tomando `pre-mobile-positioning-v1` como referencia. No fue necesario.

**Pendientes.** Incorporar el resumen comercial al conocimiento de Mateo, Aitana y Geovanna sin modificar todavía los agentes ni sus automatizaciones; revisión en Safari y dispositivos físicos; las palabras clave móviles siguen siendo hipótesis sin volumen medido; el comportamiento preexistente de Firefox descrito en la Fase 3.7; riesgo comercial aceptado de Vercel Hobby.

## Cierre de las Fases 3.6 y 3.6.1 — Publicación de Inteligencia artificial aplicada

**Decisión.** Publicación directa en producción, sin staging, con Vercel Hobby (riesgo comercial documentado, sin certificar), presupuesto $0 y sin Fase 4. No se modificaron hosting, DNS, Firewall ni dependencias (Astro 7.4.7); la Action, la regla de rate limiting y las cabeceras de seguridad se conservan.

**Inventario definitivo (14 + 2).** Home, caso Marfen, software a medida, automatización e integraciones, desarrollo web, inteligencia artificial aplicada y colaboraciones tecnológicas, cada una en ES y EN (14 páginas indexables), más `/cv/es/` y `/cv/en/` (`noindex`) con sus PDF (`X-Robots-Tag: noindex, nofollow, noarchive`). Rutas nuevas: `/es/servicios/inteligencia-artificial-aplicada/` y `/services/applied-ai/`.

**Quality gates finales (corrida completa, build desde salida limpia).** `pnpm check` 0 errores y 0 avisos (3 hints heredados); `pnpm test` 124 / 124; `pnpm test:e2e` 114 / 114 en una única corrida completa; `pnpm build`, `pnpm verify:seo`, `pnpm qa:screens` (14 páginas × 7 anchos, sin hallazgos) y `git diff --check` correctos. Sin debilitar pruebas ni eliminar cobertura.

**Git y rollback.** Commits en `develop`: `c6b77bf` (páginas, contratos y pruebas) y `6ae625a` (documentación) más el registro final de la publicación; tag de rollback anotado y publicado `pre-applied-ai-v1` sobre `ea2312b` (estado previo de `main`; `pre-organic-growth-v1` no se modifica); merge `--no-ff` `737d0b3` en `main`, sin force push. El despliegue de producción construido desde `main` quedó Ready en 15 s; no se promovió ningún Preview. El registro documental posterior se fusionó con `[vercel skip]` para no generar otro despliegue (corrección del 15/12/2026: Vercel desplegó igualmente `97b721e` en Production el 11/12/2026; ver «Publicación de la Fase 3.7»). Rollback: Instant Rollback al despliegue anterior y `git revert -m 1 737d0b3` en `main`, tomando `pre-applied-ai-v1` como referencia.

**Validación postdeploy en `https://mgalvan.dev`.** Las 14 páginas comerciales y los 2 CV responden 200: las 14 con `index, follow, max-image-preview:large` y sin `X-Robots-Tag` (producción no heredó `noindex`), los CV con `noindex, follow` y los 2 PDF con `X-Robots-Tag: noindex, nofollow, noarchive`. Las páginas de IA tienen metadata aprobada, canonical autorreferencial, hreflang recíproco con `x-default` en inglés y JSON-LD; la auditoría sobre el HTML publicado (canonical, hreflang, selectores, jerarquía, enlaces y fragmentos, enlazado desde las homes) no encontró problemas. `sitemap-0.xml` contiene exactamente las 14 URL comerciales, sin CV ni PDF; `robots.txt` correcto; redirecciones 308 vigentes; rutas privadas en 404; POST de origen ajeno a la Action → 403; cabeceras de seguridad y HSTS presentes. En navegador (28 cargas: 14 páginas × desktop y móvil): 0 errores de consola, 0 respuestas con error, 0 imágenes rotas, sin desbordes y footer animado activo. Las animaciones de IA (hero, escena sticky y sistemas internos) están activas; ambas homes enlazan al nuevo servicio; el CTA lleva a `/<home>?service=ai#contact` con el idioma preservado y la selección es editable, con todos los identificadores de servicio disponibles. Los scripts de Vercel Analytics y Speed Insights responden 200. No se realizaron envíos: la Action no se modificó.

**Pendientes.** Confirmación humana de la recepción del correo sintético del 10/12 (no se repite). Search Console: enviar o actualizar `sitemap-index.xml` (14 URL), solicitar indexación de las URL nuevas de la ola (IA, colaboraciones, software, automatización y desarrollo web en ES y EN, respetando la cuota diaria) y revisar a los 3, 7 y 14 días. Revisión de Safari y móviles físicos sobre producción. Vigilar el consumo de Resend (100 correos/día) y la regla del Firewall. Riesgos residuales: condiciones comerciales de Vercel Hobby (aceptado, sin certificar), CSP pospuesta, ruta `/_image/` innecesaria y keywords como hipótesis, no demanda medida.

## Publicación en producción — Fase 3.5

**Decisión.** El propietario autorizó la publicación directa en producción por no contar con un staging operativo; se omitió esa etapa (la revisión de Safari y móviles físicos se hará sobre producción). Se mantiene Vercel Hobby con riesgo comercial aceptado (sin certificar), presupuesto $0 y sin Fase 4.

**Preparación aplicada.**
- **Parche de seguridad:** `astro@7.4.7`; los avisos de producción bajaron de 88 a 62 y desapareció el crítico de `astro` (queda `cross-spawn`, solo Windows y en herramientas de build).
- **Cabeceras:** `vercel.json` envía `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` y `Permissions-Policy` restrictiva (sin CSP, pospuesta); verificadas en producción sin romper recursos ni scripts.
- **Protección del formulario:** regla de Vercel Firewall «Contact form rate limit» (ruta que empieza por `/_actions/contact`, 5 solicitudes por IP cada 600 s, respuesta 429; sin coste), creada y publicada con la CLI autorizada del propietario. La protección existente se mantiene (origen, honeypot, límites, idempotencia).
- **Espaciado:** único ajuste visual, el párrafo de colaboraciones de la nota de continuidad de la home.
- **Configuración de Vercel:** rama de producción `main`; `RESEND_API_KEY` y `RESEND_FROM_EMAIL` presentes solo en Production (valores no expuestos).

**Gates antes de publicar:** `pnpm check` 0 errores y 0 avisos; `pnpm test` 118 / 118 (se añadió una prueba de cabeceras y se amplió la de staging; línea base 117); `pnpm test:e2e` 98 / 98; build limpio; `pnpm verify:seo` correcto; `pnpm qa:screens` sin hallazgos; `git diff --check` limpio.

**Git.** Commits en `develop`: `a01a2e0` (páginas, registro de rutas y cabeceras), `4a36adb` (astro 7.4.7) y `fca6a2e` (documentación). Tag de rollback anotado y publicado: `pre-organic-growth-v1` → `1015cff` (último estado de producción anterior). Merge `--no-ff` `86a2910` en `main` y push; sin force push. El despliegue de producción construido desde `main` quedó en estado Ready en unos 25 segundos. No se promovió ningún despliegue Preview.

**Validación postdeploy en `https://mgalvan.dev`.**
- 12 páginas comerciales y 2 CV: 200; las 12 con `meta robots` `index, follow, max-image-preview:large` y sin `X-Robots-Tag` (producción no heredó `noindex`); los CV con `noindex, follow`; los 2 PDF con `X-Robots-Tag: noindex, nofollow, noarchive`.
- Canonical, hreflang recíproco con `x-default`, `lang`, jerarquía de encabezados, JSON-LD y enlaces internos: sin problemas (salvo los menores ya conocidos).
- Redirecciones 308: `/index.html`, `/en`, `/en/`, `/es/index.html`, `/partnerships/index.html`.
- `robots.txt` correcto; `sitemap-index.xml` → `sitemap-0.xml` con exactamente las 12 URLs y sin CV.
- Cabeceras de seguridad presentes junto con HSTS; `/docs/`, `/scripts/`, `/package.json`, `/.env` y `/.git/config` → 404; POST de origen ajeno a la Action → 403.
- Navegador (24 cargas: 12 páginas × desktop y móvil): 0 errores de consola, 0 respuestas con error, 0 imágenes rotas, sin desbordes y footer animado activo en todas.
- CTA: `partnership`, `software`, `automation` y `web` llegan a la home del idioma con la selección correcta; el selector incluye `partnership`.
- Vercel Analytics y Speed Insights: sus scripts responden 200 (los datos acumulados se revisarán en el panel).

**Envío sintético.** Se realizó un único envío de producción, identificado como «PRUEBA DE PUBLICACION», con el servicio `partnership` (id `ed13d58e-9601-43ac-b736-361604a94cf8`). La Action respondió éxito (Resend aceptó la petición), **pero la recepción no está confirmada**: queda pendiente la confirmación del propietario (asunto esperado «Nueva consulta: Colaboraciones tecnológicas»). No repetir el envío.

**Rollback disponible.** Instant Rollback al despliegue anterior (Hobby solo permite el inmediatamente anterior) y `git revert -m 1 86a2910` en `main` sin force push, o referencia al tag `pre-organic-growth-v1`. No fue necesario.

**Pendientes humanos.**
1. Confirmar la recepción del correo sintético.
2. Search Console: enviar o actualizar `sitemap-index.xml`; solicitar indexación de las 8 URL nuevas (colaboraciones, software, automatización y desarrollo web en ES y EN) y revisar a los 3, 7 y 14 días.
3. Revisar Safari y móviles físicos sobre producción.
4. Revisar en los primeros días el consumo de Resend (100 correos/día) y la actividad de la regla del Firewall.
5. Riesgos aceptados: condiciones comerciales de Vercel Hobby; CSP pospuesta; ruta `/_image/` innecesaria.

## Release Readiness — Fase 3.5.1

**Estado: release candidate listo para staging. GO técnico para staging; producción condicionada a tres requisitos previos (abajo).** Verificado el 12/2026 sobre `develop`; sin commits, push ni despliegue. La recomendación es técnica y no certifica el cumplimiento de las condiciones comerciales del hosting.

**Decisiones aprobadas.** Se mantiene Vercel (plan Hobby) de forma temporal; Cloudflare Workers queda postergado; Cloudflare sigue como DNS, Resend como correo, Vercel Analytics y Speed Insights sin eventos personalizados, Google Search Console como única herramienta adicional, sin GA4. El propietario conoce la restricción de uso comercial de Vercel Hobby y asume el riesgo: **la elegibilidad comercial del hosting no se considera resuelta**. Presupuesto adicional: $0. La recepción histórica del correo está validada (10/12/2026).

**Inventario del release.** 12 páginas comerciales indexables (home, caso Marfen, software a medida, automatización e integraciones, desarrollo web y colaboraciones, cada una en ES y EN) y 2 CV HTML `noindex` con sus PDF (`/Marco-Galvan-CV-ES.pdf`, `/Marco-Galvan-CV-EN.pdf`, con `X-Robots-Tag` por `vercel.json`). `sitemap-0.xml` contiene exactamente las 12 URLs.

**Working tree y ramas.**
- `develop` no tiene commits propios sin integrar en `main`: solo le faltan 3 merges de `main` (`f9a6728`, `9b3cd5a`, `1015cff`) cuyo árbol es idéntico, así que se sincroniza con `git merge --ff-only origin/main`.
- 38 archivos modificados y 24 entradas sin seguimiento (archivos o carpetas) (código, pruebas, documentación y 6 imágenes `web-evidence-*`, 28–128 KB cada una). Sin secretos, credenciales, datos personales nuevos, grabaciones, ZIP, archivos de depuración ni `console.log` en código de producción. El correo y el WhatsApp públicos ya estaban publicados.
- `package.json`, `pnpm-lock.yaml` y `pnpm-workspace.yaml` no cambiaron respecto de `main`.
- Observaciones sin impacto en el release: `founder.webp` (2,1 MB) en la raíz y `.superpowers/` están versionados desde antes y no se publican; `Dockerfile`/`nginx.conf` son heredados y no se usan en Vercel; el ZIP de Search Console está ignorado por `.gitignore` y fuera de `public/`.

**Revisión de seguridad** (proporcional al alcance; sin cambios de código).

| Elemento | Clasificación | Evidencia y decisión |
|---|---|---|
| Action de contacto: validación y abuso | Controles confirmados | Probada contra el servidor real con honeypot (sin envíos): origen ajeno y ausencia de origen → 403; JSON o tipo no soportado → 415; cuerpo > 32 KB → 413; campo extra, servicio inválido, correo inválido o mensaje > 2.000 caracteres → 400; `partnership` y los ids anteriores aceptados; GET → 404. Además: honeypot, esquema estricto, escape HTML, asunto fijo (sin inyección de cabeceras), `replyTo` validado e idempotencia por `submissionId` |
| Sin limitación de frecuencia | **Riesgo confirmado, medio; requisito previo a producción** | Resend Free permite 100 correos/día y 3.000/mes: un bot con identificadores distintos puede agotar la cuota diaria y dejar el formulario en estado de error (la interfaz ofrece correo y WhatsApp como alternativa). Mitigación sin coste: Vercel WAF Rate Limiting está disponible en Hobby (1 regla por proyecto, ventana mínima 10 s, claves IP/JA4). Regla propuesta: Request Path igual a `/_actions/contact/`, ventana fija de 10 min, 5 solicitudes por IP, acción 429. Los contadores son por región. Además, revisar el uso en el panel de Resend durante la primera semana |
| `astro@7.2.4` con avisos (1 crítico, 1 moderado, 3 bajos; corregidos en ≥ 7.4.7) | **Riesgo potencial; requisito previo a producción (corrección propuesta y validada)** | El crítico (GHSA-26w7-cxv4-gfx2, RCE por optimización AVIF) exige procesar una imagen controlada por el atacante. El sitio no usa `astro:assets`, pero la ruta `/_image/` existe: en producción rechaza imágenes remotas (403) y solo sirve archivos de `public/`, que controla el estudio, sin cargas de usuarios; no se confirmó un vector. Corrección: `pnpm add astro@7.4.7`. Validada en una copia aislada: `astro check` 0/0, build, `verify:seo`, 117 unitarias y 98 E2E correctas; los avisos de producción bajan de 88 a 62 y desaparece el crítico de `astro`. No se aplicó al repositorio para no alterar `package.json` ni el lockfile sin autorización. Existen 7.4.13 y 7.5.0, pero 7.4.7 es la mínima que cierra los cinco avisos de `astro` |
| Resto de `pnpm audit --prod` (62 tras la corrección) | Falsos positivos o sin exposición en runtime | Casi todo es transitivo del adaptador de Vercel y de las herramientas de build. El crítico restante, `cross-spawn`, solo afecta a Windows; `tar`, `undici`, `glob`, `sharp`, `svgo` y `js-yaml` se ejecutan en build; `zod` y `devalue` no procesan colecciones ni valores del usuario (esquema de campos de texto, cuerpo limitado y respuesta `{ ok: true }`). No se actualizan en bloque |
| Cabeceras HTTP | Riesgo potencial bajo (endurecimiento, no bloquea) | Producción solo devuelve HSTS; no hay CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` ni protección contra marcos. No hay sesiones ni datos sensibles, por lo que el impacto es bajo. Se sugiere añadir en `vercel.json` y validar en staging: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` y `Permissions-Policy` restrictiva. Una CSP exige revisar los scripts en línea de Astro y de Vercel, por lo que se pospone |
| Ruta `/_image/` | Superficie innecesaria, baja | Invocable de forma anónima (en producción responde 500 para archivos locales) y consume función. Puede cerrarse con una de las 3 reglas personalizadas de Hobby o eliminando el endpoint en un cambio futuro |
| Preview = simulación | Comportamiento por diseño | En `VERCEL_ENV=preview` la Action responde éxito **sin enviar correo**; staging valida la interfaz, pero no la entrega real |
| Parámetros de URL y analítica | Sin hallazgos | `?service=` solo selecciona opciones existentes; los eventos usan identificadores permitidos y no contienen datos personales |
| Datos estructurados y redirecciones | Sin hallazgos | JSON-LD estático generado por el layout; las redirecciones de `vercel.json` y de Astro tienen destinos fijos (sin redirecciones abiertas) |
| Secretos | Sin hallazgos | Ningún secreto en archivos versionados, nuevos, salida estática ni bundle; `.env` ignorado. `RESEND_API_KEY` y `RESEND_FROM_EMAIL` deben existir en el entorno Production de Vercel |

**Auditoría SEO (HTML generado, 12 páginas + 2 CV).** Sin defectos. Cada página tiene un único `h1` y `main`, sin saltos de nivel; `lang` correcto; canonical autorreferencial y `og:url` coincidentes; hreflang recíproco con `x-default` en inglés; selector de idioma hacia la página equivalente; titles de 51–68 caracteres y descripciones de 130–179; JSON-LD válido y sin texto provisional; imágenes con `alt`; todos los enlaces y fragmentos internos resuelven; servicios, caso y colaboraciones enlazados desde su home. Las dos páginas de CV tienen `noindex, follow` y no aparecen en el sitemap. `robots.txt` permite el sitio, bloquea `/_actions/` y declara `sitemap-index.xml`. Menores: la descripción del caso Marfen EN tiene 179 caracteres (puede truncarse en resultados; no se modifica el copy aprobado). Las páginas de CV no tienen selector visible de idioma (solo `hreflang` en `<head>`), por diseño.
- **Staging:** con `VERCEL_ENV=preview`, todas las páginas comerciales salen con `noindex, nofollow, noarchive`; `dev.mgalvan.dev` ya responde con `X-Robots-Tag: noindex, nofollow, noarchive` por `vercel.json`.
- **Solo comprobable tras desplegar:** códigos HTTP reales, ausencia de `X-Robots-Tag` en producción, redirecciones 308 de Vercel, cabeceras de los PDF, sitemap y `robots.txt` servidos, alias de dominio y Search Console.

**Auditoría comercial.** Las dos homes enlazan a los cuatro servicios y a colaboraciones; todos los CTA conducen a `/<home>?service=<id>#contact` conservando el idioma (`software`, `automation`, `web`, `partnership`); la selección es editable. Cubierto por E2E con respuestas simuladas: éxito, error con valores conservados y reintento seguro, honeypot, rechazo de origen ajeno y alternativas sin JavaScript (formulario oculto y canales visibles). No hubo envíos reales. En el HTML generado y en el copy visible no aparecen «estudio independiente», «independent studio» ni «freelance» (solo en los CV, referidos a trabajos y productos anteriores).

**Regresión visual y motion.** Sin cambios de diseño desde la aprobación. 98 pruebas E2E cubren contraste AA, foco visible, teclado, reduced motion, estado estático sin JavaScript, solapes y desbordes (diez resoluciones en colaboraciones, seis en la escena narrativa, footer en las páginas comerciales y estados de las ilustraciones). `qa:screens` (12 páginas × 7 anchos) sin hallazgos automáticos. Observación cosmética sin corregir: el párrafo de colaboraciones de la home queda pegado al texto anterior en la nota de continuidad, porque `.ar p` anula su margen superior; se deja como está para preservar lo aprobado.

**Quality gates (build desde salida limpia: se eliminaron solo `dist/` y `.vercel/output/`, ignorados por Git).**

| Gate | Resultado |
|---|---|
| `pnpm check` | 0 errores, 0 avisos (3 hints heredados en prototipos y `export-cv`) |
| `pnpm test` | 117 / 117 |
| `pnpm test:e2e` | 98 / 98 |
| `pnpm build` | correcto |
| `pnpm verify:seo` | correcto |
| `pnpm qa:screens` | sin hallazgos automáticos |
| `git diff --check` | limpio |

Los scripts `qa:screens` y `qa:lab` ahora incluyen también el caso Marfen (12 páginas).

**Rendimiento (laboratorio móvil con limitación de red y CPU, media de 3 corridas; no son datos de campo).**

| Página | LCP EN / ES | CLS EN / ES | Peso EN / ES |
|---|---|---|---|
| Home | 800 / 744 ms | 0,008 / 0,010 | 295 / 295 KB |
| Caso Marfen | 816 / 824 ms | 0,004 / 0,004 | 174 / 174 KB |
| Software a medida | 688 / 664 ms | 0,086 / 0,000 | 143 / 144 KB |
| Automatización | 684 / 684 ms | 0,027 / 0,000 | 173 / 174 KB |
| Desarrollo web | 696 / 680 ms | 0,027 / 0,000 | 143 / 143 KB |
| Colaboraciones | 728 / 744 ms | 0,000 / 0,030 | 159 / 159 KB |

Todos los CLS están por debajo de 0,1; el de software EN (0,086) es anterior a esta fase. TBT 0–8 ms.

**Bloqueos reales de publicación.**
- **Staging: ninguno.**
- **Producción, requisitos previos (acciones menores y sin coste):**
  1. aplicar `astro@7.4.7` en un commit propio y repetir los gates, o aceptar por escrito el riesgo del aviso crítico;
  2. crear la regla de Rate Limiting de `/_actions/contact/` en Vercel Firewall;
  3. confirmar que `RESEND_API_KEY` y `RESEND_FROM_EMAIL` existen en Production, que `mgalvan.dev` es el único dominio de Production y que `dev.mgalvan.dev` permanece en Preview.
- **Riesgo aceptado y no resuelto:** condiciones de uso comercial de Vercel Hobby (decisión del propietario; migración postergada).

### Procedimiento de publicación (no ejecutado)

**0. Preparación local en `develop`.**

```sh
git fetch origin
git switch develop
git merge --ff-only origin/main
pnpm install --frozen-lockfile
```

**1. Commits** (mensajes en inglés, sin atribuciones; las pruebas y el código van juntos porque las pruebas existentes se actualizaron con el código).

```sh
git add src public astro.config.mjs scripts
git commit -m "feat: add service and partnership pages with a shared route registry"
git add docs README.md
git commit -m "docs: record Organic Growth V1 closure and release readiness"
# requisito previo de producción, en commit propio:
pnpm add astro@7.4.7
pnpm check && pnpm test && pnpm test:e2e && rm -rf dist .vercel/output && pnpm build && pnpm verify:seo
git add package.json pnpm-lock.yaml
git commit -m "chore: update astro to 7.4.7 for security advisories"
git status --short   # debe quedar limpio
```

**2. Staging.** `git push origin develop` genera un despliegue Preview; revisar en Vercel que termine en estado Ready y que el alias `dev.mgalvan.dev` apunte a él.

Verificación en `dev.mgalvan.dev`:

```sh
H=https://dev.mgalvan.dev
for p in / /es/ /work/marfen/ /es/trabajos/marfen/ /services/custom-software-development/ /es/servicios/software-a-medida/ \
  /services/automation-and-integrations/ /es/servicios/automatizacion-e-integraciones/ /services/web-development/ /es/servicios/desarrollo-web/ \
  /partnerships/ /es/colaboraciones/ /cv/en/ /cv/es/ /Marco-Galvan-CV-EN.pdf /Marco-Galvan-CV-ES.pdf; do
  printf "%-52s" "$p"; curl -s -o /dev/null -D - "$H$p" | tr -d '\r' | grep -iE "^HTTP|x-robots-tag" | tr '\n' ' '; echo; done
curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Origin: https://evil.example" -F website=bot "$H/_actions/contact/"   # 403
```

Criterios de aprobación de staging: las 14 páginas y los 2 PDF responden 200 con `X-Robots-Tag: noindex`; las páginas comerciales llevan `meta robots` con `noindex`; el POST de origen ajeno da 403; la redirección `/index.html` → `/` devuelve 308; el formulario muestra éxito en la simulación (no se envía correo); sin errores de consola; sin desbordes ni solapes; funcionamiento correcto en Safari de escritorio, iOS Safari y Android Chrome reales (animaciones, escena sticky de colaboraciones, footer, formulario, `prefers-reduced-motion`, orientación horizontal y altura baja); `pnpm qa:lab https://dev.mgalvan.dev .qa/staging 3` sin regresiones frente a la tabla anterior.

**3. Producción** (solo con staging aprobado y los tres requisitos previos).

```sh
git fetch origin
git tag -a pre-organic-growth-v1 origin/main -m "Last production state before Organic Growth V1"   # punto de rollback (1015cff)
git switch main && git pull --ff-only
git merge --no-ff develop -m "Merge branch 'develop': Organic Growth V1 commercial architecture"
git push origin main
```

Vercel despliega producción desde `main` en menos de un minuto. **No promover el despliegue Preview de `develop` a producción**: su HTML sale con `noindex` y su Action no envía correo. Hacer un solo despliegue de producción hasta terminar la verificación (en Hobby el rollback instantáneo solo llega al despliegue inmediatamente anterior).

**4. Smoke tests de producción** (`H=https://mgalvan.dev`): repetir el bucle de estado con estos criterios: 200 en las 14 páginas; **sin** `X-Robots-Tag` en las 12 comerciales y con `noindex, nofollow, noarchive` en los 2 PDF; `meta robots` `index, follow, max-image-preview:large` en las 12 y `noindex, follow` en los CV; canonical y hreflang del dominio de producción; `/sitemap-index.xml` → `sitemap-0.xml` con exactamente las 12 URLs; `/robots.txt` con `Disallow: /_actions/` y el sitemap; 308 en `/index.html`, `/en`, `/en/` y `/es/index.html`; POST de origen ajeno → 403 y GET a la Action → 404; `/docs/`, `/scripts/`, `/package.json`, `.env` y `.git/config` → 404; además `node scripts/qa/capture-screens.mjs https://mgalvan.dev .qa/prod` sin hallazgos y `pnpm qa:lab https://mgalvan.dev .qa/prod 3` sin regresiones.

**5. Formulario.** Un único envío sintético autorizado desde `https://mgalvan.dev/es/?service=partnership#contact` (mensaje «TEST de publicación mgalvan.dev — prueba única autorizada, no responder»). Criterios: estado de éxito en pantalla; correo recibido con asunto «Nueva consulta: Colaboraciones tecnológicas» y `replyTo` del remitente; registro correspondiente en Resend. No repetir el envío.

**6. Search Console, Analytics y Speed Insights.** En la propiedad del dominio: *Sitemaps* → enviar o actualizar `sitemap-index.xml` y confirmar el estado «Correcto» con 12 páginas descubiertas; *Inspección de URL* → «Solicitar indexación» para las 8 URL nuevas (colaboraciones ES/EN, software, automatización y desarrollo web en ES y luego en EN; respetar la cuota diaria) y volver a rastrear `/` y `/es/`; inspeccionar `/cv/es/`, `/cv/en/` y los PDF (excluidos por `noindex`). En Vercel: comprobar visitas a las rutas nuevas en Analytics y la ausencia de errores en el panel de Speed Insights (los datos tardan en acumularse); en Firewall, ver si la regla de la Action registra bloqueos; en Resend, el consumo diario durante la primera semana. Revisar Search Console a los 3, 7 y 14 días.

### Procedimiento de rollback (no ejecutado)

**Criterios de rollback (defecto crítico):** una página comercial responde 4xx/5xx o con `noindex`; canonical o hreflang incorrectos; el formulario falla en el envío autorizado o el correo no llega; la Action acepta una petición de origen ajeno; errores de JavaScript en una página comercial; desbordes o solapes que impidan leer o contactar. Si el fallo es solo del formulario, los canales de correo y WhatsApp siguen visibles: puede corregirse hacia adelante.

1. **Inmediato (≈1 minuto):** en Vercel → proyecto → *Production Deployment* → **Instant Rollback** al despliegue anterior (el de `1015cff`). En Hobby solo es posible hacia el despliegue inmediatamente anterior; el rollback no cambia variables de entorno y desactiva la asignación automática de dominios, por lo que los pushes a `main` no se publicarán hasta deshacerlo.
2. **Repositorio, sin force push:**

```sh
git switch main && git pull --ff-only
git revert -m 1 <sha-del-merge>
git push origin main
```

   Vercel construye de nuevo un árbol equivalente al anterior. Después, en *Production Deployment → Manage*, promover ese despliegue para volver a habilitar el despliegue automático.
3. **Verificar** con los smoke tests de producción (el árbol anterior solo contiene las 4 páginas originales; las rutas nuevas devolverán 404) y revisar en Search Console las URL nuevas ya enviadas; si hubiera URL indexadas por error, usar temporalmente la herramienta de eliminaciones.
4. **Corregir en `develop`**, repetir los gates, la validación de staging y volver a fusionar.

### Recomendación

**GO técnico para staging.** Producción: GO una vez cumplidos los tres requisitos previos y aprobado staging. Esta recomendación no es una certificación sobre las condiciones comerciales de Vercel Hobby.

## Quality gates

Ejecutar `pnpm check`, `pnpm test`, `pnpm test:e2e`, `pnpm build`, `pnpm verify:seo` y `git diff --check`. El verificador contrasta rutas registradas y HTML generado, unicidad de metadata indexable, idioma, canonical, robots, alternancias, enlaces y fragmentos, JSON-LD y sitemap. Las pruebas específicas conservan contratos de imágenes sociales, adaptador y páginas existentes.

Las verificaciones estáticas no sustituyen una comprobación HTTP tras un despliegue: revisar redirects, `X-Robots-Tag`, previews, PDF, sitemap y entrega del formulario. El chequeo de enlaces no verifica destinos externos ni la existencia de PDFs. Validar accesibilidad manual y rendimiento real además de pruebas automáticas.

## Medición con presupuesto cero

Mantener Search Console para indexación y tendencias agregadas por consulta, página, país y dispositivo. Vercel Analytics y Speed Insights permanecen sin cambios; en Hobby no se deben asumir eventos personalizados disponibles. El score 100/100 comunicado corresponde a una muestra inicial limitada, no a una garantía futura. GA4 es alternativa gratuita, no implementada: antes de considerarla revisar consentimiento, normativa aplicable, retención y transferencia de datos.

Registrar en Business Operations la fecha, idioma, canal, fuente declarada, landing si se conoce, servicio y etapa. Distinguir clic o intención, Action aceptada por servidor, correo recibido y oportunidad calificada. Los clics en email o WhatsApp no prueban contacto; la respuesta de Resend no prueba entrega a bandeja. No capturar nuevos identificadores, parámetros o datos personales sin aprobación. Confirmar que llegó el envío sintético histórico sin realizar otro envío.

## Hosting: evaluación, no migración

| Opción | Ventaja | Restricción o trabajo |
|---|---|---|
| Vercel Hobby | Implementación actual y analítica existentes | **Decisión temporal del propietario: se mantiene, con riesgo asumido.** Las condiciones de uso comercial del plan no están resueltas ni certificadas; la evaluación y la migración quedan postergadas. Sin Vercel Pro ni otros servicios |
| Cloudflare Workers Free | Candidato principal: Astro documenta soporte de Actions y archivos estáticos; dominio propio y previews posibles | Requiere adaptar proveedor, secretos, redirects, headers, protección de previews, validación Resend y analítica. El límite gratuito publicado es 100.000 invocaciones/día y 10 ms CPU/invocación; los assets estáticos son gratuitos sin límite según la documentación consultada. Superar cuotas puede interrumpir el servicio |
| Netlify Free | Adaptador Astro y dominio propio, Functions y previews | Presupuesto compartido de 300 créditos; ancho de banda, peticiones y despliegues consumen créditos. Confirmar condiciones de uso comercial y compatibilidad exacta antes de decidir |

El adaptador Cloudflare documenta Actions y entorno `workerd`. La Action actual usa `import.meta.env`, `process.env.VERCEL_ENV` y utilidades Node, por lo que hay que probar secretos en runtime, `nodejs_compat`, Resend, idempotencia, origin checks y aislamiento de preview. El archivo `_headers` solo aplica a respuestas estáticas; las respuestas del Worker requieren tratamiento propio. Los previews no deben enviar correo real ni indexarse. La migración puede requerir reemplazar Vercel Analytics/Speed Insights; Cloudflare Web Analytics está disponible en todos los planes, pero no es equivalente automático y requiere evaluación de privacidad.

Resend publica en su plan gratuito 3.000 correos por mes y 100 por día; confirmar la cuota y términos de la cuenta. Los límites y condiciones pueden cambiar. No se ha probado despliegue ni compatibilidad de extremo a extremo en ningún proveedor alternativo.

Fuentes: [Astro Cloudflare](https://docs.astro.build/en/guides/integrations-guide/cloudflare/), [Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/), [Netlify pricing](https://www.netlify.com/pricing/), [Astro Netlify](https://docs.astro.build/en/guides/integrations-guide/netlify/), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Resend pricing](https://resend.com/pricing).

## Roadmap y dependencias

1. Revisar foundations. La entrega real del correo previo está validada por el propietario del estudio (10/12/2026).
2. Validar hipótesis de intención y audiencia, así como mensajes de colaboración.
3. Elegir orden de las ocho páginas y aprobar contenido verificable.
4. Resolver restricciones comerciales del hosting y preparar prueba aislada sin coste ni migración hasta autorización.
5. Implementar progresivamente páginas y enlazado con gates de SEO, accesibilidad y contacto.
6. Medir consultas recibidas y oportunidades calificadas; revisar decisiones con datos suficientes.

Estado actual: los puntos 1 a 3 y 5 están cumplidos (arquitectura comercial completa, Fases 3.1 a 3.4); el punto 4 corresponde a la **Fase 3.5 — Hosting, publicación y validación**, siguiente fase; el punto 6 requiere un entorno publicado.
