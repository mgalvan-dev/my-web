# mgalvan.dev — Website Specification

**Versión:** 1.1 · 30 de noviembre de 2026\
**Estado:** Revisión funcional posterior al benchmark; propuesta para implementación tras revisión del plan\
**Dependencias:** `BUSINESS_STRATEGY.md`, `SERVICES.md`, `POSITIONING.md` (documentos internos, fuera de este repositorio público)\
**Responsable:** Marco Galván\
**Copia versionada:** se omitieron las metas comerciales internas (§7) y las verificaciones legales personales (§9); se conservan en los documentos internos.

## 0. Referencias y decisiones de la revisión 1.1

Benchmark discutido y aprobado como dirección general: [SoloBuild](https://solobuild.dev/) (orientación a resultados), [Mariano Gendra](https://marianogendra.com/) (servicios y productos), [Marius Builds](https://mariusbuilds.com/) (evaluar alternativas antes de construir) y [mgalvan.dev](https://mgalvan.dev/) (identidad visual propia). Son referencias editoriales, no plantillas a copiar ni evidencia de rentabilidad. No se realizó una nueva auditoría visual en esta revisión. Esta versión sustituye el copy web de POSITIONING.md cuando difiera; no modifica la estrategia ni las condiciones comerciales aprobadas. Los textos nuevos son propuestas pendientes de validación comercial.

## 1. Objetivo y alcance

Transformar el sitio existente en un canal de adquisición de clientes para consultoría tecnológica independiente, sin perder identidad profesional ni visibilidad de productos propios. Priorizar conversaciones comerciales calificadas, no tráfico ni estética como fines en sí mismos. Mercado inicial Argentina y Latinoamérica; español prioritario, inglés completo.

V1: actualizar navegación, jerarquía editorial, contenido, CTAs, contacto, metadata y medición mínima. Reutilizar diseño, tipografía, componentes, infraestructura, rutas y funcionalidades existentes cuando sean adecuados. No incorporar en V1 un blog nuevo, CMS, ecommerce, reservas automáticas, chatbot, páginas por industria, pricing público, nueva marca ni dependencias de diseño sin justificación. No modificar Marfen.

## 2. Arquitectura de información

| Orden | Sección | ID lógico | Finalidad |
|---|---|---|---|
| 1 | Hero | home | Entender propuesta y contactar |
| 2 | Problemas que resuelvo | outcomes | Reconocer necesidades |
| 3 | Servicios | services | Explorar soluciones |
| 4 | Proyectos y experiencia | projects | Evaluar evidencia |
| 5 | Productos propios | products | Conocer Marfen |
| 6 | Cómo trabajo | process | Reducir incertidumbre |
| 7 | Sobre mí | about | Generar confianza |
| 8 | Preguntas frecuentes | faq | Resolver objeciones comerciales |
| 9 | Contacto | contact | Iniciar conversación |

Los IDs son referencias funcionales, no rutas obligatorias. Navegación ES: Servicios · Proyectos · Productos · Sobre mí · Contacto. EN: Services · Projects · Products · About · Contact. Logo/nombre lleva a home. Preservar selector de idioma y URLs existentes; si cambian, mapear redirecciones permanentes y actualizar enlaces internos. Si existen páginas independientes, mantenerlas con contenido coherente y enlaces desde home. Codex determinará la estructura efectiva tras inspeccionar el repositorio. No duplicar páginas con contenido idéntico.

## 3. Copy bilingüe — Home

### Hero

| Campo | ES | EN |
|---|---|---|
| Etiqueta | Socio tecnológico independiente | Independent technology partner |
| H1 | Más oportunidades de negocio. Menos trabajo manual. | More business opportunities. Less manual work. |
| Subtítulo | Desarrollo sitios web, automatizo procesos y construyo software a medida para empresas que quieren vender mejor y simplificar sus operaciones. | I build websites, automate workflows, and develop custom software for businesses that want to improve sales processes and simplify operations. |
| CTA principal | Hablemos de tu proyecto | Let's talk about your project |
| CTA secundario | Explorar servicios | Explore services |
| Confianza | Trato directo, soluciones a medida y acompañamiento desde el diagnóstico hasta la entrega. | Direct collaboration, tailored solutions, and guidance from discovery through delivery. |

El CTA principal lleva a contacto; el secundario a servicios. No afirmar disponibilidad inmediata ni resultados garantizados.

### Problemas que resuelvo

Título ES: Tecnología al servicio de tu negocio. EN: Technology that works for your business.

| ES | EN |
|---|---|
| Vender mejor — Presentá tu oferta con claridad y facilitá el contacto de potenciales clientes. | Improve sales processes — Present your offering clearly and make it easier for potential customers to reach you. |
| Ahorrar tiempo — Reducí tareas manuales y conectá herramientas que hoy funcionan por separado. | Save time — Reduce manual tasks and connect tools that currently work in isolation. |
| Operar mejor — Organizá información y procesos con herramientas adaptadas a tu operación. | Simplify operations — Organize information and processes with tools tailored to your business. |

### Servicios

Título ES: Soluciones para las necesidades de tu empresa. EN: Solutions for your business needs.

| ID | Título ES | Descripción ES | Title EN | Description EN |
|---|---|---|---|---|
| web | Sitios web y landing pages | Presentá tu negocio con claridad y facilitá que potenciales clientes se pongan en contacto. | Websites and landing pages | Present your business clearly and make it easier for potential customers to get in touch. |
| automation | Automatización e integraciones | Conectá tus herramientas y reducí las tareas manuales que ocupan tiempo de tu equipo. | Automation and integrations | Connect your tools and reduce manual tasks that take up your team's time. |
| software | Software a medida | Construí sistemas de gestión, portales y herramientas internas adaptados a tus procesos. | Custom software | Build management systems, portals, and internal tools tailored to your processes. |
| ai | Inteligencia artificial aplicada | Incorporá asistentes y flujos inteligentes cuando aporten valor real a tu operación. | Applied artificial intelligence | Introduce assistants and intelligent workflows where they add real value to your operations. |
| maintenance | Mantenimiento y evolución | Mantené tus soluciones actualizadas y acompañá nuevas necesidades con soporte acordado. | Maintenance and evolution | Keep your solutions up to date and address new needs with agreed support. |

Señales de necesidad para enriquecer las tarjetas sin duplicar la sección de resultados. Presentarlas como situaciones ilustrativas, no como diagnósticos de clientes reales:

| Servicio | ES | EN |
|---|---|---|
| web | Tu negocio depende de las redes sociales para mostrar su oferta. | Your business relies on social media to showcase its offering. |
| automation | Tu equipo copia datos entre herramientas. | Your team copies data between tools. |
| software | Las planillas ya no alcanzan para organizar tus procesos. | Spreadsheets no longer meet your operational needs. |
| ai | Procesás muchas consultas o documentos manualmente. | You manually process large volumes of inquiries or documents. |
| maintenance | Necesitás mantener y evolucionar tus sistemas. | You need to maintain and improve your systems. |

Ejemplos ES/EN por tarjeta: landing comercial / business landing page; integración de APIs / API integration; portal de clientes / customer portal; clasificación de documentos / document classification; actualizaciones y mejoras / updates and improvements. CTA de sección: Consultar por un proyecto / Discuss a project. CTA contextual opcional: Consultar por este servicio / Discuss this service, con preselección del servicio si el formulario existente lo permite. No publicar precios, plazos genéricos, garantía de ventas ni soporte ilimitado. Web y automatización primero, mantenimiento último.

### Proyectos y experiencia

Título ES: Experiencia aplicada a problemas reales. EN: Experience applied to real-world problems.

Intro ES: Diseño y desarrollo soluciones de software con foco en su uso real, desde la definición del problema hasta la implementación. EN: I design and build software around real-world use, from defining the problem to implementation.

Cada caso elegible incluye nombre, contexto, rol real, problema, solución, estado y enlace público cuando exista. Añadir resultado observado cuando esté respaldado; si no existe medición, describir el alcance implementado sin afirmar impacto. Usar capturas propias o autorizadas sin datos personales. Marfen puede ser el primer caso con enlace a su ficha de producto, evitando contenido duplicado. No presentar demos como contratos comerciales. Resultados cuantitativos solo con evidencia. Diferenciar producto propio, demo y colaboración profesional. Marfen puede aparecer como enlace contextual a la sección de productos, sin repetir una tarjeta extensa. Si no hay casos autorizados adicionales, usar esta sección como resumen breve de experiencia verificable, sin inventar proyectos ni dejar tarjetas vacías. Consultorio únicamente con estado real y autorización cuando corresponda. No exponer datos ni activos de DamSquad ni atribuirse trabajo colectivo.

### Productos propios

Título ES: Productos que construyo y evoluciono. EN: Products I build and evolve.

Marfen — Software de gestión para comercios que centraliza ventas, stock y caja. / Retail management software that brings sales, inventory, and cash register management together.
CTA: Conocer Marfen / Explore Marfen → https://marfen.com.ar/ . Verificar destino antes de publicar. No añadir métricas, precios o funcionalidades no validadas. Otros productos solo si están listos y autorizados.

### Cómo trabajo

Título ES: Del problema a una solución concreta. EN: From problem to practical solution.

| Paso | ES | EN |
|---|---|---|
| 1 | Entendemos tu negocio — Conversamos sobre tus procesos, problemas y objetivos. | Understand your business — We discuss your processes, challenges, and goals. |
| 2 | Encontramos la solución adecuada — Evalúo integrar herramientas existentes, automatizar o desarrollar software; defino alcance, inversión y criterios de aceptación. | Find the right solution — I evaluate existing tools, automation, or custom development and define scope, investment, and acceptance criteria. |
| 3 | Construimos e implementamos — Trabajo directamente con vos, con alcance y revisiones acordadas. | Build and implement — I work directly with you within an agreed scope and review process. |
| 4 | Evolucionamos la solución — Entrego la solución y documentación; podemos acordar mantenimiento continuo. | Evolve the solution — I deliver the solution and documentation, with optional ongoing maintenance. |

No insinuar que todo discovery es gratuito ni que el mantenimiento está incluido.

### Sobre mí

ES: Soy Marco Galván, desarrollador de software y creador de productos. Trabajo de manera independiente con empresas para entender sus necesidades y construir soluciones tecnológicas que tengan sentido para su negocio. Vas a tratar directamente conmigo durante el diagnóstico, la implementación y la entrega.

EN: I'm Marco Galván, a software developer and product builder. I work independently with businesses to understand their needs and build technology solutions that make sense for them. You'll work directly with me throughout discovery, implementation, and delivery.

Preservar enlaces profesionales y trayectoria verificable existentes, subordinados al CTA comercial. No publicar años, cargos, certificados o clientes no comprobados.

### Preguntas frecuentes

Título ES: Preguntas frecuentes. EN: Frequently asked questions.

| Pregunta ES | Respuesta ES | Question EN | Answer EN |
|---|---|---|---|
| ¿Cuánto cuesta un proyecto? | Depende del alcance y la complejidad. Después de conocer tu necesidad, preparo una propuesta con inversión y entregables definidos. | How much does a project cost? | It depends on scope and complexity. After understanding your needs, I prepare a proposal with defined pricing and deliverables. |
| ¿Cuánto demora? | Defino el cronograma según el alcance, las dependencias y mi disponibilidad, antes de comenzar. | How long does it take? | I agree on a timeline based on scope, dependencies, and availability before starting. |
| ¿Necesito desarrollar todo desde cero? | No. Primero evalúo si una herramienta existente o una integración puede resolver el problema. | Do I need to build everything from scratch? | No. I first evaluate whether an existing tool or integration can solve the problem. |
| ¿De quién es el software? | La propuesta establece los derechos sobre los entregables, el código y los componentes de terceros o reutilizables. | Who owns the software? | The proposal defines rights to deliverables, source code, and third-party or reusable components. |
| ¿Ofrecés mantenimiento? | Sí, podemos acordar soporte y evolución con alcance y condiciones definidos. | Do you offer maintenance? | Yes, we can agree on ongoing support and improvements with a defined scope and terms. |

FAQ breve, preferentemente reutilizar componentes existentes; si se usan acordeones, garantizar teclado y semántica. No añadir precios internos ni compromisos no aprobados.

### Contacto

Título ES: Hablemos de tu negocio. EN: Let's talk about your business.
Texto ES: Contame qué necesitás resolver. Podemos conversar sobre tu situación y evaluar qué solución tiene sentido para tu empresa. EN: Tell me what you need to solve. We can discuss your situation and evaluate what solution makes sense for your business.
CTA formulario: Enviar consulta / Send inquiry.
Footer: nombre, enlaces profesionales y navegación existente pertinente; enlaces de privacidad según tratamiento real. No inventar dirección, teléfono ni disponibilidad.

## 4. Conversión y formulario

Flujo principal: landing/home → servicio o evidencia → contacto → confirmación de recepción → gestión manual del lead. Permitir contacto directo desde hero y navegación sin exigir recorrer todas las secciones.

| Campo | ES / EN | Regla propuesta |
|---|---|---|
| name | Nombre / Name | Obligatorio, 2–100 caracteres |
| email | Correo electrónico / Email | Obligatorio, formato válido, máximo 254 |
| company | Empresa / Company | Opcional, máximo 120 |
| service | Servicio de interés / Service of interest | Opcional; cinco IDs del catálogo + other/unsure |
| message | ¿Qué necesitás resolver? / What do you need to solve? | Obligatorio, 10–2000 caracteres |

No pedir presupuesto, teléfono, CUIT ni datos sensibles como requisito inicial. Mantener canal de contacto existente si funciona; WhatsApp solo si hay número comercial confirmado. Reutilizar entrega y validación actuales si son seguras. Validar en servidor, controlar spam y abuso, proteger secretos, limitar tamaños y evitar duplicados por doble envío. No introducir proveedor pago sin aprobación. Preservar valores ante error; estados idle, submitting, success, error; accesibles mediante anuncios de estado. Confirmar éxito solo cuando el backend confirme recepción efectiva, no al pulsar botón. No prometer plazo de respuesta no acordado.

Éxito ES: Recibí tu consulta. Gracias por contarme sobre tu proyecto. EN: I've received your inquiry. Thanks for telling me about your project.
Error ES: No se pudo enviar tu consulta. Intentá nuevamente. EN: Your inquiry couldn't be sent. Please try again. Mostrar alternativa de contacto verificada cuando exista.

Aviso de privacidad junto al envío: informar finalidad y tratamiento real, enlace a política cuando corresponda; no enviar PII a analytics ni incluir mensajes en URLs. Revisar obligaciones aplicables antes de publicar; no generar una política ficticia.

## 5. Diseño y experiencia

Conservar identidad visual y sistema de diseño existente. Priorizar jerarquía tipográfica, contraste, espacios y CTA visible. No imponer nuevos colores, animaciones, componentes o fuentes sin auditoría. Usar primera persona singular, voseo profesional y lenguaje inglés natural. Evitar bloques decorativos, carousels de testimonios inventados, logos sin autorización y jerga técnica innecesaria. Responsive desde 320 px; comprobar 375, 768, 1024 y 1440 px. No scroll horizontal, solapamientos ni CTA inaccesibles. Respetar reduced motion y navegación por teclado. Mantener selector ES/EN funcional, preservar preferencia según implementación actual y evitar redirigir URLs localizadas explícitas.

## 6. SEO y descubrimiento

Propuesta title ES: Marco Galván | Consultoría tecnológica y desarrollo de software. EN: Marco Galván | Independent Software Consulting.
Description ES: Desarrollo sitios web, automatizo procesos y creo software a medida para empresas. Trabajá directamente conmigo desde el diagnóstico hasta la entrega.
EN: I build websites, automate workflows, and develop custom software for businesses, working directly with you from discovery through delivery.

Un H1 por página; headings semánticos; metadata localizada, canonical y hreflang recíproco según rutas reales, sitemap y robots coherentes; verificar Open Graph, enlaces y previews. Conservar indexabilidad y URLs posicionadas; redirecciones permanentes si corresponde. No prometer posicionamiento ni introducir datos estructurados no verificables. Evitar nuevas páginas SEO de baja calidad.

## 7. Medición comercial

Reutilizar analytics existente si está configurado conforme al tratamiento de datos; si no, proponer alternativa mínima sin desplegar proveedor por defecto. Eventos lógicos: service_view (solo si existe vista real diferenciada), service_cta_click, contact_cta_click, contact_submit_success, contact_submit_error, external_contact_click, product_click. Parámetros permitidos: locale, service_id, placement, channel; nunca nombre, email, mensaje ni teléfono. Registrar éxito una vez por envío confirmado; deduplicar reintentos. No confundir clic con consulta.

Capturar atribución UTM únicamente si es compatible con privacidad y flujo existentes. Pipeline manual: fuente, oferta, conversación, reunión, propuesta, cierre. Las metas comerciales se definen en los documentos internos. No atribuir todos los cierres al sitio ni asumir tasas sin datos. Revisar semanalmente.

## 8. Calidad y criterios de aceptación

- AC01: hero y navegación reflejan posicionamiento aprobado; CTA principal llega a contacto y secundario a servicios en ES y EN.
- AC02: cinco servicios visibles en orden acordado, copy localizado, sin precios internos ni promesas no respaldadas.
- AC03: experiencia, productos y sobre mí conservan identidad; evidencia real y autorizada; enlaces externos válidos.
- AC04: rutas y enlaces existentes funcionan o tienen redirecciones comprobadas; selector de idioma no pierde contexto cuando sea viable.
- AC05: formulario valida cliente y servidor, prueba envío real controlado, muestra éxito/error correctos y evita doble envío; secretos no expuestos.
- AC06: teclado, foco visible, labels, semántica, contraste WCAG 2.2 AA y reduced motion verificados mediante pruebas automáticas y revisión manual. No declarar certificación por un escaneo.
- AC07: responsive en tamaños indicados y sin regresiones visuales relevantes respecto al baseline.
- AC08: metadata, canonical, hreflang, sitemap, robots y preview revisados según arquitectura real.
- AC09: medición comprobada sin PII y sin duplicación; si analytics no existe, documentar brecha y propuesta antes de decidir incorporación.
- AC10: ejecutar scripts existentes de lint, typecheck, tests y build; registrar resultados, fallos previos y nuevos. Añadir pruebas dirigidas a navegación, locales, contacto y medición según stack existente.
- AC11: medir baseline y versión candidata en iguales condiciones. Objetivo orientativo Lighthouse móvil performance >=90 en entorno representativo, sin regresión material; Core Web Vitals de campo cuando haya datos (LCP <=2.5 s, INP <=200 ms, CLS <=0.1 al percentil 75). No equiparar métricas de laboratorio con datos reales.
- AC12: validar comprensión con 3–5 personas próximas al ICP; identificar qué se ofrece, para quién y cómo contactar sin ayuda. Registrar fricciones y ajustar copy si necesario. No inventar resultados de entrevistas.
- AC13: preview/staging revisado y aprobación explícita antes de deploy; documentar rollback y verificar contacto tras publicación con prueba controlada.

- AC14: FAQ completa en ambos idiomas y accesible; casos muestran evidencia verificable o un fallback honesto; metodología explica alternativas a construir desde cero.

## 9. Auditoría previa y decisiones pendientes

Codex debe inspeccionar repositorio, AGENTS.md, rutas, locales, componentes, tokens, contenido, formulario, proveedor de envío, analytics, metadata, scripts, tests y deployment. Registrar estado Git sin alterar cambios ajenos; identificar archivos exactos y baseline. No asumir stack por antecedentes. Entregar `docs/plans/IMPLEMENTATION_PLAN.md` con cambios por tarea, riesgos, dependencias, criterios de aceptación trazables y checkpoints; no implementar en fase de auditoría.

Pendientes: canal primario real, casos autorizados, capacidad de atención, verificaciones legales, privacidad y facturación, disponibilidad de analytics y baseline técnico. El copy es propuesta lista para revisión, no evidencia de validación de mercado. No bloquear planificación por pendientes que admitan fallback; sí bloquear publicación de afirmaciones no verificadas y lanzamiento si el contacto no funciona. No publicar sin autorización.
