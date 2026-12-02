# Software Studio — plan ejecutable

**Objetivo:** implementar la dirección C aprobada y el caso Marfen bilingüe sin desplegar, preservando contacto y rutas existentes.

**Arquitectura:** Astro estático con adaptador Vercel, diccionarios ES/EN, CSS Modules y Action de contacto existente. El estudio usa el isotipo Puente; imágenes demo con procedencia y autorización explícitas. Ningún agente modifica archivos ajenos a su contrato.

**Dependencias:** W0 → A1 y C1 en paralelo → F1 y C2 según contratos → SEO → QA → revisión independiente → informe. Máximo dos subagentes activos.

| ID | Tarea y propiedad de archivos | Responsable/modelo recomendado | Dependencias | Estado y aceptación |
|---|---|---|---|---|
| W0 | Plan, contratos, decisiones; `docs/plans/`, integración transversal | Principal GPT-6.1 Terra | — | Completado: contexto y Git inspeccionados; plan y decisiones persistidos. |
| A1 | Recursos: `public/studio/`, resultado `docs/plans/software-studio-execution/A1.md`; leer carpeta demo y `founder.webp` sin modificarlos. | Asset MiMo V2.6 Flash Free | W0 | Completado: WebP y SVG inspeccionados; procedencia y autorización registradas. |
| C1 | Contenido del caso: `src/data/marfen-case.ts`, resultado `docs/plans/software-studio-execution/C1.md`; no tocar diccionarios home. | Content DeepSeek V4.1 Flash Free high | W0 | Completado; revisión principal añadió prácticas de testing y sus límites. |
| F1 | Home, marca, CSS, cabecera/pie, navegación y presentación de formulario; `src/components/`, `src/pages/index.astro`, `src/pages/es/index.astro`, `src/dictionaries/`, `src/models/`; no modificar acciones, layout ni caso. | Frontend GPT-6.1 Terra medium | Contrato A1 | Completado y validado localmente; principal corrigió imágenes, dimensiones y gráficos. |
| F2 | Caso bilingüe: `src/pages/work/`, `src/pages/es/trabajos/`, `src/components/studio-case/`; consume contrato C1 y assets A1. | Frontend GPT-6.1 Terra medium | C1, contrato A1 | Completado y validado localmente; principal corrigió descriptor ES y marca del footer. |
| S1 | SEO: `astro.config.mjs`, `vercel.json`, `src/layouts/`, recursos OG/favicons, resultado S1. | SEO GPT-6.1 Terra medium | F1,F2 | Completado localmente; cabeceras PDF verificadas en el despliegue actual, pendientes de verificación en uno futuro. |
| C2 | Depuración copy obsoleto: `src/dictionaries/{en,es}.json`, resultado C2. | Content DeepSeek V4.1 Flash Free high | S1 | Completado; paridad y validación verificadas. |
| Q1 | Pruebas y QA: `scripts/` y `docs/plans/software-studio-execution/Q1.md`; no borrar cobertura. | QA DeepSeek V4.1 Flash Free high | F1,F2,S1 | Completado: 20 capturas, contratos actualizados y verificación repetida tras C2. |
| R1 | Revisión independiente de diff: `docs/plans/software-studio-execution/R1.md` únicamente. | Reviewer GPT-6.1 Terra high | F1,F2,S1,C2 | Completado: fallo alto y foco corregidos; riesgo medio de abuso sigue abierto. |
| Z1 | Resolver hallazgos, verificaciones afectadas e informe `docs/reports/software-studio-implementation.md`. | Principal GPT-6.1 Terra | R1 | Completado localmente: 89 unitarios, 38 E2E, check, build y SEO aprobados. Publicación condicionada a controles pendientes. |

## Contratos transversales

- A1 genera rutas estables `public/studio/founder-*.webp`, `public/studio/marfen-report.webp`, `public/studio/marfen-pos.webp`, `public/studio/marfen-inventory.webp`, opcional móvil e isotipo `public/studio/bridge.svg`. Informar nombres y dimensiones exactos.
- C1 entrega `src/data/marfen-case.ts`: export nombrado `marfenCase`, objeto `{ es, en }`, con texto tipado y sin componentes ni marcado HTML. El frontend de caso ajusta su consumo al contrato real comunicado.
- F1 mantiene `src/actions/` intacto, etiquetas y IDs de servicio `web`, `software`, `automation`, `ai`, `maintenance`, `unsure`; conservar la preselección y los mecanismos de validación y seguridad.
- No tocar trabajo no rastreado anterior. No borrar CV, no enviar emails, no modificar Marfen, no desplegar ni hacer push. Sin comentarios nuevos en código.
- Los activos de Marfen fueron autorizados para uso externo por el fundador en la solicitud actual, sujetos a revisión final de privacidad y procedencia. Los valores financieros son sintéticos.
- Cada subagente guarda su resultado con estado, archivos, decisiones, verificaciones, riesgos y pendientes; el principal revisa antes de marcar completado.

## Checkpoints y evidencia

- Baseline previo: auditoría anterior registró 98 unitarios y 21 E2E aprobados; no extrapolar al código nuevo.
- W0: documentos de handoff y estado Git inspeccionados; modelos exactos consultados. Completado.
- A1 completado; `file` confirmó WebP reales y dimensiones. POS e inventario v2 inspeccionados visualmente por principal; datos demo sin información personal aparente. C1 completado; contrato verificado y complementado con testing.
- F1 entregado; principal corrigió imagen principal de Marfen a reporte, incorporó dimensiones y gráficos diferenciados. Falta verificación independiente.
- F2 entregado sobre C1 y contrato estable; principal ajustó marca y descriptor en español.
- S1 entregado. Primera E2E: 8 aprobados y 13 fallidos; contraste del borde corregido por principal y demás fallas requieren revisión. Build Output no muestra cabeceras PDF; `vercel.json` aún las declara y falta comprobar aplicación efectiva.
- Consultas HEAD de solo lectura a ambos PDF en el despliegue actual: HTTP 200 y `X-Robots-Tag: noindex, nofollow, noarchive`. No demuestran el comportamiento de un futuro despliegue.
- C2 entregado con paridad y validaciones conservadas. Q1 adapta pruebas y recoge evidencia; por el solapamiento temporal las ejecuciones se repetirán tras este checkpoint.
- R1 detectó envío GET sin JavaScript; principal añadió fallback visible y POST, y verificó que el formulario se oculta sin JS. También ajustó foco en fondos oscuros. El control de frecuencia no está implementado en el repositorio y requiere evaluación antes de producción.
- Búsqueda web para similitud preliminar del isotipo: herramienta devolvió HTTP 402; no se puede afirmar ausencia de conflictos.
- F1/F2/S1/Q1/R1/Z1: sin iniciar.
