# Handoff — revisión final de diseño

> **Actualización posterior:** la solicitud de implementación aprobó el isotipo 03 Puente y autorizó el uso externo de las capturas sintéticas del entorno demo, sujeto a revisión de privacidad y procedencia. Se identificó un lote v2 para punto de venta e inventario. La implementación está autorizada; desplegar sigue requiriendo una aprobación independiente. El resto del documento conserva el estado histórico del handoff.

La dirección C refinada está aprobada en composición general, paleta, tipografía, jerarquía y presentación institucional. La implementación y el despliegue siguen pendientes de autorización. Revisar primero la identidad, el retrato y las imágenes de Marfen; las versiones actualizadas de venta e inventario no están identificadas como tales en la entrega consultada.

## Decisiones aprobadas

- mgalvan.dev es un estudio de software dirigido por Marco Galván; Marfen es un producto propio en producción, no un cliente. Se excluyen del portfolio los trabajos de empleadores y productos no lanzados.
- Mantener Astro, TypeScript, arquitectura, rutas públicas, despliegue y versiones en español e inglés. Están acordadas las rutas futuras `/work/marfen/` y `/es/trabajos/marfen/`.
- La dirección C refinada es la propuesta vigente. El retrato seleccionado es `founder.webp`, a color y con proporciones naturales. El isotipo de tres barras del prototipo es provisional y no está aprobado.
- Conservar el formulario y sus protecciones; los CTA de servicios deberán preseleccionar el servicio en la futura implementación. Mantener CV y rutas, con desindexación prevista para esa fase.
- Las decisiones y límites completos están en la [especificación](../../specs/software-studio-repositioning.md), la [dirección de arte](../../design/software-studio-direction.md), el [copy bilingüe](../../content/software-studio-copy.md) y el [caso Marfen](../../content/marfen-case-study.md). El caso indica que su arquitectura editorial y copy son propuestos; no confundirlos con la aprobación de las rutas.

## Decisiones pendientes y bloqueos

1. Elegir Monograma, Pliegue o Puente y validar singularidad, legibilidad y reproducción. Ninguna alternativa está aprobada.
2. Confirmar con Geovanna si existen nuevas capturas de punto de venta e inventario posteriores a la primera entrega. Las copias presentes pertenecen al único lote encontrado, fechado el 2 de diciembre de 2026; sus documentos no identifican número de entrega ni revisión, por lo que no se puede asegurar que sean las actualizadas ni que sean la primera entrega.
3. Revisar y aprobar las imágenes para el portfolio y confirmar permiso de uso externo, privacidad y legibilidad. El inventario de origen indica que la aprobación del fundador para uso externo no está registrada. Los valores del reporte son sintéticos, no resultados de clientes.
4. Revisar con Marco qué decisiones de ingeniería se pueden publicar y sus condiciones comerciales. La documentación recibida aporta evidencia de un snapshot y del entorno demo; no acredita por sí sola el estado de producción ni prueba cada garantía descrita.
5. Validar legal y operativamente el aviso de privacidad propuesto. La implementación real requerirá comprobaciones de responsive, teclado, contraste, idiomas, formulario y SEO.

## Inventario y procedencia

| Entregable | Procedencia y estado |
|---|---|
| [Lámina de isotipos](isotipos.png) | Copia de `docs/design/captures/isotipos.png`, PNG 1440 × 1349. Compara las tres opciones junto al wordmark, en verde y monocromo, y a 16, 32 y 64 px. Las alternativas vectoriales están en [isotipos.html](../../design/prototypes/isotipos.html). |
| [Fundador desktop](fundador-desktop.png) | Sección del [prototipo C refinado](../../design/prototypes/c-refined.html), capturada con Chromium a viewport 1440 × 900, DPR 1. |
| [Fundador móvil](fundador-mobile.png) | Misma sección, Chromium a viewport 390 × 844, DPR 1. |
| [Punto de venta](01-pos-venta-en-curso.png) | Copia PNG original del lote Marfen, 2880 × 1800; revisión actualizada no confirmada. Carrito de demostración sin enviar. |
| [Inventario](03-inventario-existencias.png) | Copia PNG original del lote Marfen, 2880 × 1800; revisión actualizada no confirmada. |
| [Reporte de rentabilidad](05-reporte-rentabilidad.png) | Copia PNG original del lote Marfen, 2880 × 1800; cifras de demostración. |
| [MARFEN_ENGINEERING_OVERVIEW.md](MARFEN_ENGINEERING_OVERVIEW.md) | Copia sin cambios del resumen de ingeniería del lote Marfen. |
| [INVENTORY.md](INVENTORY.md) | Copia sin cambios del inventario del lote Marfen; sus rutas `capturas/` y `source/` se refieren al directorio original, no a esta carpeta. |

Origen de las copias de Marfen: `/home/marco/OpenBot/Shared/marfen-growth/content/deliverables/mgalvan.dev/marfen-portfolio/`. El inventario fecha las capturas el 2026-12-02 y registra runtime `ecc8c45100f5bc33fe3fc7793e92193155c43eff`, paquete `pos-despensa` 0.1.0 (no es versión pública de Marfen), escenario MFC-001 y viewport desktop 1440 × 900 a DPR 2. Los PNG originales tienen fecha de modificación 13:01; también existen WebP optimizados de igual resolución en origen. Los documentos de origen fueron modificados a las 13:04 y 13:06, respectivamente, hora local del sistema.

El prototipo ya referencia `founder.webp` y su regla CSS final elimina el filtro y conserva la relación de aspecto. Chromium cargó la imagen a 1122 × 1402 y no mostró desbordamiento horizontal en los dos anchos capturados. Aunque se llama `.webp`, el archivo contiene PNG; resolver el formato y el tipo de contenido en la implementación futura. Las capturas son revisiones puntuales, no una auditoría integral.

## Estado del repositorio y próxima fase

Al comenzar: rama `main`, seguimiento `origin/main`, HEAD `2452f16`; `docs/content/`, `docs/design/`, `docs/specs/` y `founder.webp` sin seguimiento. No había cambios rastreados informados por Git. Este handoff añade `docs/review/final-design/`; conserva los recursos previos sin modificarlos. No se realizaron commits ni despliegues.

Tras la elección de identidad, la aprobación de recursos y la autorización explícita, la fase prevista es implementar el diseño institucional bilingüe y el caso Marfen respetando las decisiones registradas. El prototipo sigue usando espacios reservados para Marfen y su formulario no está conectado.
