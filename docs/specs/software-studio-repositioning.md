# mgalvan.dev — Especificación de reposicionamiento como estudio de software

**Estado:** estrategia y dirección C refinada aprobadas; implementación completa autorizada. Publicación y despliegue requieren aprobación posterior.

**Decisiones finales de implementación:** isotipo 03 Puente, fotografía `founder.webp` a color, caso Marfen bilingüe y capturas reales del entorno demo autorizado. El fundador autoriza su uso externo sujeto a revisión final de privacidad y procedencia. Las cifras en las capturas son datos sintéticos, no resultados de clientes. Las rutas CV y archivos se conservan y desindexan.

**Auditoría:** 2 de diciembre de 2026.

**Lectura de estados:** **Aprobado** = establecido en el encargo; **Recomendación** = propuesta sujeta a aprobación; **Pendiente** = requiere decisión o comprobación.

## 1. Resumen ejecutivo

**Aprobado.** mgalvan.dev pasa de presentar a Marco Galván como consultor independiente a presentar un estudio de software dirigido por su fundador, que presta servicios empresariales y desarrolla productos propios. Marfen es la principal evidencia disponible: un producto propio en producción, no un trabajo para un cliente del estudio.

**Recomendación.** Conservar la base Astro, el bilingüismo, el contacto existente y los elementos útiles de identidad. Reordenar la página para mostrar primero una propuesta institucional clara, luego Marfen, servicios, proceso, fundador y contacto. Unificar «proyectos» y «productos» en «Nuestro trabajo» hasta contar con otros casos publicables. Sustituir la prueba social inexistente por evidencia verificable: producto real, alcance explícito y decisiones de ingeniería confirmadas.

**Decisión previa obligatoria:** aprobar la dirección visual definitiva antes de construir componentes de producción. La fase 2 autoriza prototipos aislados y contenido, no cambios de producción.

### Decisiones aprobadas para la fase 2

- Mantener Astro, TypeScript, arquitectura, despliegue, rutas públicas y versiones ES/EN.
- Marca institucional mgalvan.dev, fundador Marco Galván y fotografía actual; sin años de experiencia sin confirmación.
- Retirar del portfolio trabajos de empleadores y productos no lanzados; destacar Marfen como producto propio.
- Crear casos bilingües en `/work/marfen/` y `/es/trabajos/marfen/`, con afirmaciones y capturas verificadas.
- Conservar rutas y archivos CV; desindexar HTML y PDF y retirar las rutas CV del sitemap durante la implementación futura.
- Mantener canales actuales hasta verificar el correo institucional; máximo cuatro FAQ comerciales.
- Explorar tres direcciones y solicitar aprobación expresa antes de implementar; no desplegar ni modificar el formulario o Marfen durante esta fase.

## 2. Auditoría del estado actual

### 2.1 Método y límites

- Lectura del repositorio, configuración, rutas, contenido ES/EN, formularios, estilos y pruebas.
- Chromium con JavaScript en `https://mgalvan.dev/`, `https://mgalvan.dev/es/`, `https://axusanalytics.com/` y `https://marfen.com.ar/`, a 1440 × 900 y 390 × 900. Se observaron carga, encabezados, capturas y desbordamiento horizontal; no es una auditoría exhaustiva de accesibilidad, rendimiento o todas las interacciones.
- Lectura pública adicional de robots, sitemap y referencias enlazadas. No se enviaron consultas ni se verificaron bandejas o credenciales.
- `pnpm test`: 98 pruebas aprobadas. `pnpm test:e2e`: 21 aprobadas, incluyendo accesibilidad y formulario simulado local. `pnpm check`: cero errores y un hint. No se ejecutaron build, verificación SEO generada, mediciones reales de Core Web Vitals ni pruebas de entrega real.
- La búsqueda web disponible devolvió error; las referencias adicionales se consultaron directamente por URL. Sus observaciones son de contenido, no de inspección visual interactiva.

### 2.2 Arquitectura y rutas

| Área | Evidencia actual | Consecuencia |
|---|---|---|
| Stack | `package.json`, `astro.config.mjs`: Astro 7, TypeScript, CSS Modules, salida estática y adaptador Vercel; Node 22. | Mantener stack; no justificar dependencias nuevas por defecto. |
| Páginas | `src/pages/index.astro`, `src/pages/es/index.astro`: `/` EN y `/es/` ES. `/en/` redirige a `/`. | Mantener URLs, barras finales y redirección. |
| CV | `src/pages/cv/{en,es}.astro`, `src/data/cv/`, PDF en `public/`. No enlazados desde la home, pero presentes en sitemap público. | Conservar rutas y archivos, desindexarlos y retirar rutas CV del sitemap en implementación. |
| Infraestructura | `@astrojs/vercel` sirve el límite dinámico de Actions; páginas prerenderizadas. README indica que Docker/nginx no soporta esta configuración. | No asumir que una exportación estática simple conserva el formulario. |
| Composición | `src/pages/index.astro` y su equivalente ES ensamblan hero, resultados, servicios, proyectos, productos, proceso, fundador, FAQ y contacto. | Cambiar orden/contenido en fase posterior; mantener paridad de rutas. |
| Componentes | `header`, `navbar`, `hero`, `problem`, `capabilities`, `professional-work`, `product-card`, `featured`, `marfen-case`, `process`, `experience-summary`, `faq`, `contact-cta`, `footer`, `analytics`. | Reutilizar según encaje, no conservar abstracciones por obligación. |

### 2.3 Diseño, recursos y contenido

- `src/layouts/Layout.astro` define Geist Sans, fondo `#0a0a0a`, texto `#fafafa`, verde `#4ade80`, contenedor de 1120 px, superficies, radios y espaciado. CSS Modules por componente; hero tipográfico, botones y cuadrículas. Entrada CSS de 320 ms, estados hover y soporte global de movimiento reducido. Existe enlace para saltar contenido y foco visible.
- Las homes públicas abren en oscuro, con marca «Marco Galván», titular de beneficios y navegación a servicios, proyectos, productos, sobre mí y contacto. En la comprobación puntual no hubo desbordamiento horizontal en 1440 o 390 px; esto no garantiza ausencia de problemas en otras dimensiones.
- `public/` contiene `profile.jpg`, favicons, imágenes sociales PNG/SVG, logos sociales y CV PDF; **no contiene capturas de Marfen**. El componente `src/components/marfen-case/marfen-case.astro` solo incluye texto y lista.
- El sitio oficial [Marfen](https://marfen.com.ar/) publica una captura de rentabilidad en `/marketing/screenshots/reports-profitability.png` y describe ventas, stock, caja, compras, clientes, sucursales y reportes. Hay también representaciones explícitamente ilustrativas: no deben presentarse como capturas reales. Verificar derechos de reutilización, vigencia y ausencia de datos sensibles antes de incorporar cualquier imagen.

| Conservar o adaptar | Eliminar o reformular |
|---|---|
| Propuesta de resolver problemas empresariales; cuatro áreas de servicio; proceso con alcance acordado y alternativas a desarrollo; soporte; contacto y enlaces profesionales. | Marca personal predominante, títulos «independent consulting», «socio tecnológico independiente», «sobre mí» y primera persona singular institucional. |
| Marfen como producto propio en producción, con enlace oficial y capacidades verificadas. | `professional-work` y contenidos de Dam Squad, Helmcode y otros empleadores; etiquetas y stacks asociados. No atribuirlos al estudio. |
| Retrato actual aprobado; Santiago del Estero; LinkedIn, GitHub y X. | Producto de consultorios en desarrollo como elemento del portfolio; no insinuar lanzamiento. |
| FAQ sobre propiedad, plazos o soporte solo si resuelve objeciones reales. | Bloque genérico de resultados si duplica servicios, proceso o propuesta; evitar prueba social inventada. |

### 2.4 Internacionalización

`src/dictionaries/en.json` y `es.json` comparten contrato en `src/models/dictionary.model.ts`; identificadores de servicios compartidos en `src/data/service-ids.mjs`. Las dos páginas se ensamblan separadamente; el selector intenta conservar el fragmento de sección. Las pruebas `scripts/dictionary-parity.test.mjs` validan forma, identificadores y contenido. El español usa voseo argentino; preservar naturalidad y coherencia sin convertir el inglés en traducción literal.

**Riesgo:** modificar anclas sin mapa puede romper enlaces externos y la conservación de sección entre idiomas. Conservar `#services`, `#about`, `#contact` y, cuando sea viable, alias para `#projects` y `#products`; definir y probar la migración antes de cambiar IDs.

### 2.5 Contacto

`src/components/contact-cta/contact-cta.astro`, `src/actions/index.ts` y `src/actions/contact-input.mjs` implementan:

- Nombre, correo y mensaje obligatorios; empresa y servicio opcionales. Validación cliente y servidor localizada; límites de longitud y esquema estricto.
- Estados de envío, éxito y error; errores por campo con `aria-invalid`/`aria-describedby`, foco, región `role=status`, conservación de valores y alternativa de correo ante error.
- Astro Action con Resend, `replyTo`, honeypot, UUID y clave de idempotencia; cuerpo limitado a 32 KB y protección de origen de Astro. Credenciales `RESEND_API_KEY` y `RESEND_FROM_EMAIL` del lado servidor.
- Correo actual `elmacro11@gmail.com`, WhatsApp y enlaces profesionales definidos en `src/consts.ts`. Privacidad visible menciona Resend. Analítica registra eventos sin contenido de formulario según `README.md`; disponibilidad de eventos personalizados depende del plan Vercel.

**Limitaciones:** las pruebas locales simulan éxito o usan honeypot; no demuestran entrega real, configuración de credenciales, disponibilidad de WhatsApp ni lectura del buzón. No se realizó envío de producción. El formulario depende de JavaScript; evaluar un fallback real sin JS o comunicarlo, manteniendo correo y WhatsApp. No se observa limitación de frecuencia explícita en la Action: evaluar protección antiabuso y costos sin afirmar explotación. Confirmar política de privacidad y tratamiento de datos antes de ampliar recopilación.

### 2.6 SEO actual

- `src/layouts/Layout.astro`: título y descripción localizados, canonical por home, alternates EN/ES y `x-default`, OG y Twitter, imagen compartida 1200 × 630, idioma HTML y JSON-LD `ProfilePage` → `Person`. `og:type=profile`, nombre de sitio y entidad principal todavía son Marco, no el estudio.
- `public/robots.txt` público permite rastreo y enlaza a sitemap. El sitemap público contiene ambas homes **y ambas rutas CV**; las homes tienen alternates en sitemap. El layout CV no declara `noindex`.
- `@astrojs/sitemap` está configurado para locales; las URLs y metadatos públicos deben volver a inspeccionarse después de cualquier despliegue futuro. La imagen OG actual y la documentación `README.md` reflejan la identidad anterior.
- No se observó `Organization` ni `SoftwareApplication` en el layout principal. La presencia de marcado no garantiza resultados enriquecidos.

### 2.7 Tests y riesgos

La suite de Node cubre contrato de copy y orden, diccionarios, SEO, imágenes OG, analytics, esquema de contacto, Action y CV. E2E local cubre navegación, selector de idioma, formulario simulado, accesibilidad de teclado/contraste y movimiento reducido. Son útiles pero muchos contratos fijan explícitamente el posicionamiento y copy anterior: deberán actualizarse junto con los nuevos requisitos, no simplemente eliminarse para que pasen.

| Prioridad | Riesgo | Respuesta recomendada |
|---|---|---|
| Alta | Confundir experiencia laboral con trabajos contratados al estudio. | Retirar esas entradas de la experiencia comercial y verificar todas las atribuciones. |
| Alta | Sobreafirmar resultados de Marfen o presentar un producto propio como cliente. | Etiquetar propiedad/estado y respaldar cada afirmación; no publicar métricas inventadas. |
| Alta | Pérdida de consultas por credenciales, entrega o canales no verificados. | Mantener alternativas y ejecutar prueba controlada solo con autorización posterior; supervisar errores. |
| Media | Anclas, idiomas, sitemap y rutas CV envían señales antiguas o rompen enlaces. | Inventariar destinos, decidir CV, probar equivalencias y SEO por URL. |
| Media | Crecimiento artificial: trabajos, testimonios o estructura que no existen. | Una sola pieza fuerte y estructura extensible sin contenido ficticio. |
| Media | Capturas con datos sensibles, baja resolución o fuera de fecha. | Revisar procedencia y permisos, usar datos seguros y fecha de validación. |
| Media | Animaciones o imágenes comprometen acceso y rendimiento. | Movimiento reducido, visibilidad inmediata, dimensiones reservadas y mediciones reales. |
| Media | Contratos actuales y adaptador Vercel se rompen con una reorganización. | Actualizar pruebas de forma deliberada; preservar Action y configuración de despliegue. |

## 3. Referencias estratégicas y visuales

### AXUS Analytics — referencia principal

[axusanalytics.com](https://axusanalytics.com/) combina una propuesta para empresas, proyectos con imágenes, servicios, producto propio AxusDesk, reseñas, fundador y CTA de WhatsApp. Inspección Chromium de ambas anchuras:

- **Jerarquía y composición:** fondo blanco, Manrope, mucho espacio, texto lateral y símbolo central protagonista en hero; navegación compacta y contacto visible. Presenta los proyectos mediante imágenes grandes y etiquetas de rubro/alcance; el producto tiene un bloque propio con visual y funciones.
- **Fundador y conversión:** sección «Detrás de AXUS» con retrato y relato breve; contacto directo persistente y cierre comercial. Demuestra que marca y persona pueden convivir.
- **Movimiento y responsive:** intro oscura animada observada antes de mostrar el hero; al cabo de unos segundos aparece el contenido. En móvil se simplifica la navegación y los proyectos se apilan; el texto lateral del hero es pequeño y el elemento flotante puede competir con el contenido.
- **Aplicación:** adoptar claridad de oferta, evidencia visual y relación estudio/producto/fundador. Evitar copiar marca, textos, imágenes, escenas o composición; evitar intro bloqueante, tipografía pequeña, carruseles o decoración sin función. Sus clientes y reseñas no son transferibles.

### Referencias adicionales

Revisión de contenido público, no auditoría visual en navegador; no se extrapolan sus cifras ni escala.

| Estudio | Observación útil | Límite |
|---|---|---|
| [ustwo](https://ustwo.com/) | Propuesta de producto explícita, casos con imágenes y organización clara entre trabajo y enfoque. | Su escala y validación comercial no representan a mgalvan.dev. |
| [thoughtbot](https://thoughtbot.com/) | Caso destacado, servicios y proceso comercial; distingue su producto propio de servicios. | No replicar testimonios ni lenguaje de grandes equipos. |
| [10Clouds](https://www.10clouds.com/) | Explica problemas empresariales y cuatro etapas de entrega; integra plataforma propia con servicios. | Su posicionamiento financiero y volumen de contenido no son equivalentes. |
| [Netguru](https://www.netguru.com/) | Tarjetas de casos con contexto, disciplina y resultado; servicios vinculados a necesidades. | No copiar métricas, especialización ni complejidad de navegación empresarial. |

## 4. Posicionamiento y público

**Aprobado:** marca **mgalvan.dev**; descriptor **Software Studio / Estudio de software**; fundador **Marco Galván — Founder & Software Engineer**; Santiago del Estero, Argentina; foco inicial Argentina y Latinoamérica; español e inglés. Voz institucional plural cuando corresponda, sin inventar personas, departamentos o escala. No es un sitio de búsqueda laboral.

**Recomendación de posicionamiento:** estudio de software que diseña, construye y evoluciona soluciones digitales para empresas, y aplica esa misma práctica a productos propios. Propuesta de valor: traducir necesidades comerciales y operativas en software útil, con criterio de producto y acompañamiento durante su evolución. No prometer resultados cuantificados sin evidencia.

**Público prioritario propuesto:** dueños y responsables de empresas y comercios que necesitan presencia web, procesos conectados o herramientas a medida; fundadores y responsables de producto que requieren construir o evolucionar software. Mercado hispanohablante primero, inglés para alcance internacional. No afirmar especialización sectorial exclusiva sin validación.

## 5. Arquitectura de información propuesta

**Recomendación:** home institucional bilingüe, sin bloques vacíos:

| Orden | Sección y objetivo | Acción o evidencia |
|---|---|---|
| 1 | Header: identificar marca, descriptor y navegación simple. | Trabajo, servicios, estudio, contacto e idioma; contacto visible. |
| 2 | Hero: explicar qué hace el estudio y para quién. | CTA principal a consulta; secundario a trabajo si aporta. |
| 3 | Nuestro trabajo: evidencia concreta antes de promesas. | Marfen identificado como producto propio en producción, captura real y enlace al producto o caso. |
| 4 | Servicios: web, software a medida, automatización/integraciones e IA aplicada solo cuando corresponda. | Vínculos contextuales a contacto; mantenimiento, infraestructura y evolución como capacidad transversal. |
| 5 | Enfoque: diagnóstico, definición, construcción y evolución. | Aclarar alcance, revisiones y condiciones acordadas; no garantizar plazos. |
| 6 | Detrás del estudio: fundador como vínculo humano y credibilidad. | Retrato aprobado, breve experiencia verificable, enlaces profesionales. |
| 7 | FAQ opcional: resolver objeciones concretas no cubiertas. | Mantener solo preguntas útiles, por ejemplo propiedad y soporte; no incluir precios públicos. |
| 8 | Contacto comercial. | Formulario y canales actuales, expectativas realistas de respuesta. |
| 9 | Footer institucional. | Marca, navegación, ubicación, idiomas y redes pertinentes. |

La propuesta elimina la duplicación actual de Marfen entre proyectos y productos y evita abrir páginas de servicios o un catálogo vacío sin contenido suficiente. Definir los anchors y su compatibilidad antes de implementación.

## 6. Portfolio y caso Marfen

**Aprobado:** Marfen es producto propio en producción; eliminar empleadores anteriores del portfolio; no presentar productos en desarrollo como terminados.

**Aprobado:** destacar Marfen en la home y crear el caso bilingüe en `/work/marfen/` y `/es/trabajos/marfen/`. Estructura: contexto de operación comercial, problema, propuesta de valor, capacidades verificadas, recorrido visual con capturas reales, decisiones de ingeniería justificadas y verificadas, estado, rol del estudio, enlace oficial y CTA comercial diferenciado. La evidencia específica requiere validación.

No afirmar tecnologías, decisiones arquitectónicas, resultados ni uso por clientes sin respaldo. La web oficial permite describir funcionalidades públicas, pero no demuestra por sí sola sus detalles internos. Las capturas deben evitar datos de clientes reales y representar fielmente el estado actual. No reutilizar precios de Marfen como precios del estudio.

Para futuros casos, usar un modelo editorial extensible con tipo (`producto propio` o `proyecto comercial`), estado, problema, alcance y atribución, evidencia visual autorizada, decisiones verificadas, idioma y enlaces. No crear páginas de ejemplo ni nombres ficticios.

## 7. Dirección visual preliminar

**Recomendación, no aprobación de diseño:** identidad editorial sobria y contemporánea; marca institucional y tipografía expresiva, jerarquía amplia, espacios intencionales y contraste legible. Priorizar capturas auténticas grandes frente a ilustraciones genéricas, tarjetas repetitivas o decoración tecnológica. Valorar conservar Geist y el acento verde como punto de partida; explorar fondo oscuro existente frente a una alternativa clara o mixta antes de elegir.

En desktop, mostrar producto con suficiente tamaño y contexto; en móvil, lectura en una columna y capturas legibles sin depender de pequeños detalles. Movimiento breve y funcional, sin bloquear contenido, con `prefers-reduced-motion`; interacciones visibles para teclado y puntero. Evitar una intro a pantalla completa, contadores decorativos y pruebas sociales ficticias. Definir una propuesta visual concreta y obtener aprobación explícita antes de implementar componentes.

## 8. Contenido e idiomas

- **Aprobado:** marca en primer plano; Marco como fundador, no CV; voz plural institucional sin fingir equipo; no años de experiencia sin evidencia o confirmación.
- **Recomendación ES:** voseo coherente, lenguaje empresarial específico y directo. **EN:** copy natural y equivalente en intención, sin calcos. Mantener los nombres de servicio y mensajes de formulario consistentes entre diccionarios, Action y correo.
- Mantener contenido equivalente en ambas rutas, títulos y descripciones localizados, alternancia de idioma con ancla equivalente y una alternativa clara cuando no exista traducción de un caso.
- Revisar mensajes de éxito, privacidad, WhatsApp y emails transaccionales para la nueva voz, sin prometer una respuesta o disponibilidad que no se haya acordado.

## 9. SEO y descubrimiento

**Recomendación:** preservar `/` EN, `/es/` ES, `/en/` redirect y sus canonicals; mantener hreflang recíproco con `x-default` explícito y verificar respuestas reales. Actualizar títulos, descripciones, H1, OG/Twitter y arte social a «mgalvan.dev» y oferta empresarial. Ejemplos sujetos a revisión: ES «mgalvan.dev | Estudio de software para empresas»; EN «mgalvan.dev | Software Studio for Businesses».

Modelar `WebSite` y `Organization` con identificadores estables y `founder` enlazado a `Person`; usar solo propiedades reales y visibles, sin inventar entidad legal, dirección física ni número institucional. Evaluar `SoftwareApplication` para Marfen donde el contenido y sus propiedades estén respaldados, evitando precios o valoraciones no comprobadas. No depender de FAQ rich results.

Mantener robots y sitemap verificables; incluir solo URLs canónicas y elegibles para indexación. **Aprobado:** conservar CV y PDF, desindexarlos con `noindex` accesible al crawler en HTML o cabecera para PDF y retirar rutas CV del sitemap; no bloquear en robots antes de procesar. Verificar cabeceras reales en el despliegue futuro.

Temas de búsqueda candidatos —no investigación de volumen—: desarrollo de software a medida para empresas, desarrollo web empresarial, automatización e integraciones en Argentina y sus equivalentes EN. Mapear intención a cada URL, evitar páginas locales duplicadas y medir con herramientas reales antes de prometer adquisición orgánica.

## 10. Conversión y medición

**Recomendación:** una acción principal «Hablemos de tu proyecto / Discuss your project» hacia contacto; CTA contextual desde servicios con preselección existente. Diferenciar el enlace comercial del estudio del enlace externo a Marfen. Mantener correo y WhatsApp actuales hasta validar alternativas; no publicar `hello@mgalvan.dev` sin configurar y comprobar recepción.

Conservar el esquema mínimo de campos, mensajes de privacidad, feedback accesible y fallback por correo. Revisar eventos de CTA, producto y resultado de formulario sin datos personales; verificar plan Vercel antes de depender de ellos. Para medir evolución, registrar consultas reales y su origen con consentimiento y procesos adecuados; no establecer objetivos numéricos sin línea de base.

## 11. Decisiones pendientes

| Decisión | Recomendación | Responsable / validación |
|---|---|---|
| Dirección visual | Explorar oscuro evolucionado y claro/mixto; elegir una dirección antes de componentes. | Marco aprueba propuesta visual. |
| Caso Marfen | Rutas bilingües aprobadas; reunir material real y decisiones verificadas. | Marco confirma evidencia y capturas. |
| Capturas y fundador | Foto actual aprobada; capturas seguras del entorno aislado. | Marco valida capturas y vigencia. |
| CV y PDFs | Conservación y desindexación aprobadas. | Validar cabeceras y sitemap durante implementación futura. |
| FAQ | Máximo cuatro, únicamente objeciones útiles. | Marco valida preguntas y condiciones. |
| Contacto | Mantener canales actuales; comprobar operatividad solo mediante prueba posterior autorizada. | Marco confirma buzón, WhatsApp y expectativas de respuesta. |
| Correo institucional | Evaluar `hello@mgalvan.dev` después de configurar dominio y recepción. | Marco confirma antes de publicarlo. |
| Servicios y mercado | Confirmar ejemplos ofertables, alcance de soporte e inglés comercial. | Marco valida capacidad y condiciones. |
| Experiencia | No publicar años ni detalles técnicos no respaldados. | Marco confirma datos concretos. |

## 12. Alcance y exclusiones

La fase 2 entrega dirección visual, contenido y prototipos aislados. No incluye componentes de producción, dependencias, envío de consultas, despliegues, configuración de correo ni modificación de Marfen. No crea casos ficticios, testimonios, métricas, clientes, empleados, precios ni promesas de resultados. Conserva CV y PDF.

## 13. Criterios de aceptación para una futura implementación

- [ ] Marca y descriptor institucionales son protagonistas en ES/EN; fundador aparece como persona real, sin cronología laboral ni señales orientadas a recruiters en la experiencia comercial.
- [ ] Las cuatro áreas de servicio se entienden; mantenimiento y evolución son transversales; IA se presenta según necesidad empresarial; no hay precios del estudio.
- [ ] Marfen se identifica inequívocamente como producto propio en producción, con visual real y datos seguros, capacidades verificadas y enlace oficial; sin resultados inventados.
- [ ] Trabajos de empleadores y productos no lanzados no aparecen como portfolio terminado; el modelo admite futuros casos sin secciones vacías.
- [ ] `/`, `/es/`, redirect `/en/`, idiomas y anclas acordadas funcionan; equivalencias de contenido y navegación se prueban en ambos idiomas.
- [ ] Metadata, OG, canonicals, hreflang, sitemap, robots y marcado estructurado reflejan la identidad y decisiones aprobadas; las URLs CV/PDF siguen la política elegida.
- [ ] Formulario accesible valida, conserva datos ante errores, anuncia éxito únicamente tras respuesta válida y conserva canales alternativos; la entrega real se prueba solo con autorización explícita.
- [ ] Se verifican teclado, foco, contraste WCAG AA, zoom 200 %, movimiento reducido, tamaños táctiles y responsive incluyendo 320, 390, 768, 1024 y 1440 px.
- [ ] Tests de contrato, E2E, `pnpm check`, build y verificación SEO actualizados pasan; mediciones de rendimiento incluyen LCP, CLS, peso y experiencia móvil, sin declarar INP real a partir de laboratorio.
- [ ] No hay cambios de producción sin aprobación de publicación.

## 14. Fases posteriores propuestas

1. **Decisiones y evidencia:** recoger capturas seguras y hechos técnicos verificables; decisiones estratégicas aprobadas arriba.
2. **Contenido y dirección visual:** redactar ES/EN, mapa de anclas, estructura de caso y explorar alternativas visuales; revisión y aprobación explícita antes de componentes.
3. **Implementación institucional:** ajustar composición y diccionarios, conservar Action y accesibilidad, actualizar contratos y pruebas. Mantener stack y evitar nuevas dependencias salvo justificación.
4. **Caso y SEO:** implementar el caso aprobado tras aprobar dirección visual; actualizar metadata, datos estructurados, sitemap y política CV; verificar output generado.
5. **Verificación y publicación separada:** pruebas automatizadas, responsive, accesibilidad, rendimiento y revisión manual; prueba de entrega únicamente con autorización. Preparar un despliegue sujeto a aprobación independiente y revisar resultados tras publicar.

**Punto de control:** implementación autorizada; no publicar ni desplegar sin aprobación explícita adicional.
