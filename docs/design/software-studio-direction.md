# Dirección de arte — mgalvan.dev

## Principios vigentes para páginas comerciales

Aplicar desde el inicio de desarrollo web, colaboraciones B2B y futuras páginas:

- El significado precede a la estética y la estética precede a la animación.
- Arcos/Puente es un lenguaje visual de marca, no una obligación de usar solo geometría abstracta.
- Las ilustraciones deben comunicar conceptos funcionales reconocibles y corresponder específicamente al contenido que acompañan.
- Si dos ilustraciones pueden intercambiarse sin perder significado, revisar su dirección conceptual.
- El movimiento debe representar acciones, transformaciones o relaciones significativas, sin alterar animaciones ya aprobadas.
- Mantener alternativas estáticas, accesibilidad y rendimiento.

La revisión humana aprobó la dirección artística de automatización e integraciones, incluido el refinamiento semántico del hero, capacidades y ejemplo práctico. Las propuestas anteriores se conservan a continuación como registro histórico, no como una limitación para nuevas composiciones.

**Estado:** dirección C refinada aprobada en arquitectura visual, composición general, paleta, tipografía, jerarquía y presentación institucional. Isotipo 03 Puente aprobado. El fundador autoriza el uso de capturas sintéticas del entorno demo, sujeto a comprobación de privacidad y procedencia. Implementación autorizada; despliegue no autorizado. Referencias: [AXUS](https://axusanalytics.com/), [ustwo](https://ustwo.com/), [thoughtbot](https://thoughtbot.com/), [10Clouds](https://www.10clouds.com/) y [Netguru](https://www.netguru.com/); no se reproducen sus recursos ni composiciones.

## Ajustes finales — identidad pendiente

[Comparar tres isotipos vectoriales](prototypes/isotipos.html) · [Ver lámina capturada](captures/isotipos.png). La composición de la home permanece aprobada; no se proponen otras alternativas de página.

| Alternativa | Construcción | Consideración |
|---|---|---|
| 01 · Monograma | M sólida con diagonales y proporciones compactas. | Lectura directa; comprobar el contraespacio a 16 px. |
| 02 · Pliegue | Trazo continuo angular que dibuja una M abierta. | Precisión y ligereza; comprobar nitidez de diagonales a tamaños pequeños. |
| 03 · Puente | m minúscula de arcos continuos con terminaciones rectas. | Relación con el wordmark; comprobar que el detalle central se distinga a 16 px. |

Cada opción se presenta junto al wordmark existente en verde y monocromo oscuro/claro, con muestras de 16, 32 y 64 px. Son propuestas, no marcas aprobadas ni favicons finales; validar individualidad y reproducción en navegador real antes de elegir. El isotipo de tres barras del prototipo anterior **no está aprobado** y deberá sustituirse una vez elegida una alternativa.

### Criterios de implementación aprobados

- Cada CTA de servicio dirige al formulario y preselecciona su servicio correspondiente; conservar identificadores compartidos y probar ambos idiomas.
- Servicios en cuatro columnas desktop, dos en tablet y una en móvil; ajustar puntos de quiebre al contenido.
- Conservar el formulario existente, su validación cliente/servidor y mecanismos de seguridad; no modificarlo en esta fase.
- Simplificar el aviso de privacidad sin omitir el tratamiento de datos necesario; texto propuesto en el documento de copy, sujeto a validación legal y operativa.
- Usar `founder.webp` a color, con proporciones originales y sin recortes excesivos. El archivo aportado tiene contenido PNG pese a la extensión `.webp`; resolver formato y tipo de contenido correctamente en implementación.
- Eliminar de la versión de producción todas las etiquetas y notas internas de prototipado. No retirar las advertencias de los prototipos mientras no estén conectados.
- Mantener la arquitectura extensible para casos comerciales futuros, sin mencionarlos como trabajos disponibles en la home actual. No inventar casos.
- No recomendar IA cuando una solución convencional sea más adecuada. Mantener las afirmaciones de servicio aprobadas sin prometer resultados.

## Fase 2.1 — C refinada

[Abrir prototipo refinado](prototypes/c-refined.html). Las propuestas A/B/C anteriores permanecen como registro comparativo; este prototipo es la única propuesta vigente para revisión. El formulario se muestra completo pero está deshabilitado y no envía datos; el enlace del caso apunta a una nota local hasta que exista la página. El inglés está definido en el [copy bilingüe](../content/software-studio-copy.md), no implementado en este prototipo.

**Identidad anterior:** el prototipo contiene provisionalmente tres barras ascendentes en el wordmark y la órbita del hero. Ese isotipo no fue aprobado; las tres alternativas anteriores son la única exploración pendiente. La composición general del hero permanece aprobada.

**Composición:** el hero combina mensaje comercial y geometría orbital estática; el capítulo oscuro separa identidad, estado y enlaces de un escenario de capturas reales etiquetadas. Cuatro composiciones geométricas diferenciadas identifican capacidades sin simular productos. El proceso utiliza una línea segmentada y el fundador conserva su fotografía. El cierre verde presenta canales y todos los campos del formulario actual.

**Movimiento:** únicamente feedback de hover en puntero fino: desplazamiento de 2 px de botones y 3 px en enlaces seleccionados, transición CSS 160 ms; sin intro, autoplay ni scroll vinculado. `prefers-reduced-motion` elimina transiciones y desplazamiento suave. Foco visible independiente del movimiento. Validar tacto y contraste de foco en pruebas posteriores.

**Marfen:** recursos solicitados a Geovanna desde el entorno aislado: punto de venta, inventario, reportes y, si el producto lo admite, móvil. Ver [inventario y condiciones de datos](../content/marfen-case-study.md). Ninguno se representa como captura existente: los tres espacios etiquetados son reservas, y el móvil queda pendiente hasta comprobar disponibilidad. No mostrar datos reales de clientes.

**Capturas:** [desktop completo](captures/c-refined-desktop.png), [hero desktop](captures/c-refined-hero-desktop.png), [trabajo desktop](captures/c-refined-work-desktop.png), [servicios desktop](captures/c-refined-services-desktop.png), [contacto desktop](captures/c-refined-contact-desktop.png), [móvil completo](captures/c-refined-mobile.png), [hero móvil](captures/c-refined-hero-mobile.png).

**Estado de validación:** inspección Chromium en 320, 390, 768, 1024 y 1440 px: sin desbordamiento horizontal en esos anchos; un H1, navegación visible, anclas internas válidas y cinco campos representados. Se revisaron visualmente hero, trabajo y contacto en desktop y hero en móvil. El contraste y los tamaños de texto requieren auditoría instrumental completa; no se verificó WCAG, rendimiento ni experiencia con capturas reales. No hubo envíos.

## Cómo comparar

Abrir [el prototipo](prototypes/index.html) directamente o ejecutar `python3 -m http.server 8080` desde la raíz y visitar `http://localhost:8080/docs/design/prototypes/`. El selector superior cambia de dirección; también se puede abrir `?direction=a`, `?direction=b` o `?direction=c`. Las seis capturas están en `docs/design/captures/`. Las FAQ son desplegables y los enlaces internos llevan a sus secciones; no hay formulario conectado ni selector de idioma funcional: el copy completo de ambos idiomas está en [contenido institucional](../content/software-studio-copy.md).

El rectángulo etiquetado es un espacio reservado, no una interfaz de producto. Se utilizará una captura real del entorno aislado cuando esté disponible y aprobada. El retrato procede de `public/profile.jpg`. Los tres prototipos comparten copy y estructura para comparar la dirección visual, pero cambian composición, jerarquía y ritmo, no solo la paleta. Los títulos ilustran la intención y están sujetos a la aprobación del copy.

## A — Editorial clara: «la página como publicación»

- **Concepto:** fondo marfil y acento vegetal contenido; una propuesta serena con lectura editorial para negocios. Paleta: `#f4f2ec` fondo, `#222721` tinta, `#4e5950` texto secundario, `#c9cec5` líneas.
- **Tipografía:** Geist Sans existente, pesos 400/700, con títulos de gran escala y tracking ajustado. Eyebrows en mayúsculas y texto de cuerpo legible; futura selección tipográfica sujeta a revisión y licencias.
- **Jerarquía y espacio:** hero tipográfico amplio y gran pausa antes del trabajo; contenedor de 1320 px, separación de sección 120 px desktop/78 móvil, gutters 48/20 px.
- **Hero:** título ancho, con bajada y acciones alineadas a la columna derecha en desktop. Móvil en una columna.
- **Marfen:** relato breve a la izquierda, imagen real protagonista a la derecha, con estado de producto propio visible. El patrón admite nuevos casos con sus propios materiales.
- **Servicios:** dos columnas con divisores y numeración discreta. **Fundador:** fotografía y texto en mitades con jerarquía institucional.
- **Interacción:** botón oscuro sólido, enlace subrayado, foco visible y elementos nativos; transición ligera opcional sin retrasar contenido. FAQ con `details`.
- **Ventaja:** claridad, aire y percepción editorial. **Riesgo:** menor continuidad con la identidad oscura actual; hay que evitar que el gran espacio del hero relegue el CTA.

## B — Ingeniería contemporánea: «precisión y continuidad»

- **Concepto:** evolucionar el sitio existente a un lenguaje oscuro, estructurado y técnico sin convertirlo en una terminal. Paleta: `#101512`, `#eef2e9`, `#bac5b9`, `#414f43`, acento `#b8e0b5`.
- **Tipografía y ritmo:** Geist 400/700, títulos grandes, columnas explícitas, etiquetas técnicas discretas y divisores. Misma escala de espaciado base; densidad mayor en servicios.
- **Hero:** etiqueta en un carril izquierdo y título en una columna desplazada; CTA alineado bajo la propuesta. La asimetría cambia el orden de lectura visual respecto de A.
- **Marfen:** área de imagen a la izquierda y narrativa a la derecha; superficie contenida, evitando efectos que parezcan un dashboard ficticio.
- **Servicios:** cuatro columnas desktop que pasan a una en móvil. **Fundador:** retrato monocromo y explicación a escala humana, sin listar historial.
- **Interacción:** CTA verde suave, foco contrastado, navegación y FAQ nativas. Movimiento opcional breve y desactivable.
- **Ventaja:** continuidad cromática y personalidad de ingeniería. **Riesgo:** cuatro columnas y superficies oscuras requieren validar contraste, tamaño de texto y legibilidad de capturas reales.

## C — Identidad mixta: «estudio en claro, producto en profundidad»

- **Concepto:** editorial clara para explicar el estudio y una banda oscura reservada a la evidencia. Paleta: `#f6f4ee`, `#191e1b`, `#505951`, `#c9d0c7`, bloque producto `#15231b`, cierre `#d9e7d9`.
- **Tipografía y espacio:** Geist 400/700; titular de hasta 120 px desktop, bajada y CTA en una franja inferior; misma escala de márgenes para evitar una colección de estilos independientes.
- **Hero:** título como pieza editorial dominante, texto descriptivo abajo a la izquierda y acción a la derecha; ambos se apilan en móvil.
- **Marfen:** bloque oscuro de ancho completo, texto y captura real en columnas. El contraste crea un capítulo de evidencia reconocible y extensible a futuros casos.
- **Servicios:** lista de dos columnas sobre claro; **fundador:** retrato más contenido y bloque narrativo dominante. Cierre de contacto en superficie verde pálida.
- **Interacción:** CTA sólido, anclas directas, FAQ accesible con controles nativos y foco visible. Movimiento solo como feedback, con movimiento reducido.
- **Ventaja:** diferencia con claridad presentación institucional y prueba de producto sin perder legibilidad. **Riesgo:** la alternancia de fondos podría fragmentar la identidad; limitarla a capítulos con intención y verificar el contraste de imágenes.

## Recomendación

**C — Identidad mixta:** composición general e isotipo Puente aprobados. Las capturas demo se pueden utilizar tras comprobación de privacidad y procedencia.

## Validación preliminar

Las capturas de la comparación anterior se hicieron en Chromium full-page a 1440 × 900 y 390 × 844. Se comprobaron un H1, enlaces internos existentes y ancho de documento; el primer ensayo de A encontró desbordamiento móvil en servicios y se corrigió antes de volver a capturar. La validación era preliminar; el placeholder no permite evaluar capturas reales. Estas capturas no son un test completo de accesibilidad o rendimiento.

## Pendiente antes de implementación

1. Comprobar legibilidad del isotipo Puente y sus aplicaciones.
2. Verificar privacidad, procedencia y legibilidad de las capturas demo autorizadas.
3. Confirmar decisiones de ingeniería de Marfen y condiciones comerciales.
4. Verificar responsive, teclado, contraste, idioma, formulario, métricas y SEO sobre la implementación real.
