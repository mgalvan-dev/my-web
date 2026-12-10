# Arquitectura de información SEO (propuesta, no implementada)

> Registro histórico: el mapa aprobado vigente está en [organic-growth-v1.md](organic-growth-v1.md).

**Estado:** diseño para revisión. No se crea ninguna página, blog ni ruta nueva en esta fase. Cualquier implementación requiere aprobar antes la estrategia y validar las hipótesis de `keyword-strategy.md` con datos de Search Console.

## 1. Principios

1. **Una intención por URL.** Cada página de servicio responde a una necesidad concreta; la home sigue siendo la página de marca y de presentación del estudio.
2. **Equivalentes recíprocos ES/EN** con `hreflang` y canonical autorreferencial, como las páginas actuales. El inglés es el mercado secundario: se publica la versión inglesa de un servicio **solo cuando existe la española** y hay contenido equivalente de calidad.
3. **Evidencia antes que volumen.** Una página sin evidencia propia (caso, proceso, criterio) no se publica; los textos genéricos no se agregan «para buscadores».
4. **El formulario y sus protecciones no cambian.** Los CTA siguen apuntando a `#contact` con preselección de servicio.
5. **Sin precios públicos ni plazos universales** (política comercial vigente).

## 2. Mapa propuesto

```
/                                   Home EN                       (existe)
/es/                                Home ES                       (existe)
/work/marfen/  ↔  /es/trabajos/marfen/                            (existen)

/es/servicios/desarrollo-web/                     ↔ /services/web-development/
/es/servicios/software-a-medida/                  ↔ /services/custom-software/
/es/servicios/automatizacion-e-integraciones/     ↔ /services/automation-integrations/
/es/servicios/inteligencia-artificial/            ↔ /services/applied-ai/

/es/colaboraciones/                              ↔ /partnerships/            (Fase 3.4, implementada localmente)

(condicional) /es/estudio-de-software-santiago-del-estero/        (ver sección 5)
(futuro)      /es/recursos/<articulo>/  ↔  /resources/<article>/   (ver content-roadmap.md)
```

Decisiones de estructura:

- **Sin página índice `/es/servicios/`** en la primera ola: la sección «Servicios» de la home ya cumple ese papel y evitaría una página delgada. Se reevalúa si hay más de cuatro servicios.
- **Un nombre de carpeta por idioma** (`servicios` / `services`, `trabajos` / `work`), siguiendo el patrón actual de los casos de estudio.
- **Mantenimiento y evolución** se mantiene como capacidad transversal (sección dentro de cada servicio y opción del formulario), no como página propia.
- **Orden de publicación (decidido):** software a medida → desarrollo web → automatización e integraciones → inteligencia artificial → equivalentes en inglés.

## 3. Reglas técnicas para todas las páginas nuevas

| Tema | Regla |
|---|---|
| Canonical | Autorreferencial, dominio productivo, barra final. |
| hreflang | `es` ↔ `en` recíprocos, `x-default` según la decisión F8 de la auditoría. Además, en el sitemap (ya se genera). |
| Datos estructurados | `WebPage` + `BreadcrumbList` (Inicio › Servicios › nombre) + `Service` con `provider` = Organization, **sin `Offer`** ni precios. Para ello habrá que actualizar `verify-services-v1-seo-output.mjs`, que hoy prohíbe `Service`. |
| Enlaces internos | Desde la home (sección Servicios y CTA contextual), desde otras páginas de servicio relacionadas y desde el caso de estudio. Texto de anclaje descriptivo, sin repetir exactamente la misma frase. |
| Títulos | ≤ 65 caracteres, marca al final separada por `\|`, sin repetir palabras (criterio de Google contra el relleno de palabras clave). |
| Contenido mínimo | Extensión determinada por la utilidad, no por un número de palabras. Referencia observada: los competidores relevantes publican 600–2.100 palabras; no se buscará igualar esa cifra con relleno. |
| Imágenes | Capturas o gráficos propios con `alt` descriptivo; sin banco de imágenes. |
| Pruebas | Extender `seo-regression.test.mjs` con longitudes, hreflang recíproco, canonical y prohibición de `Offer`. |

## 4. Especificación por página (versión española; la inglesa es su equivalente)

### 4.1 Software a medida — `/es/servicios/software-a-medida/` ↔ `/services/custom-software/`

| Campo | Definición |
|---|---|
| Intención principal | Transaccional: «desarrollo de software a medida» (Argentina). |
| Palabras clave secundarias (hipótesis) | software a medida para pymes; sistema de gestión a medida; sistemas personalizados para empresas; desarrollo de MVP (como sección). |
| Title propuesto | `Desarrollo de software a medida para empresas \| mgalvan.dev` (≈ 59) |
| H1 propuesto | «Software a medida para empresas que ya no caben en una planilla» (a validar con el fundador; no usar cifras). |
| Estructura editorial | 1) Cuándo conviene (y cuándo no) un desarrollo a medida frente a una herramienta existente; 2) tipos de solución: sistemas de gestión, portales, herramientas internas; 3) cómo se trabaja: diagnóstico, alcance acordado, entregables, titularidad; 4) evidencia: Marfen; 5) mantenimiento y evolución; 6) preguntas frecuentes reales (alcance, titularidad, mantenimiento); 7) CTA. |
| Problemas que resuelve | Información dispersa en planillas; procesos manuales con doble carga; herramientas estándar que no encajan. |
| Evidencia disponible | Marfen (producto propio con arquitectura documentada). **No existen** clientes, testimonios ni métricas publicables: no se inventan. |
| CTA | «Contanos tu caso» → `#contact` con servicio `software` preseleccionado. |
| Enlaces internos | Home → servicio; servicio → caso Marfen, automatización e integraciones, IA; servicio → artículos de «software a medida o de mercado» y «qué incluye una propuesta». |
| Relación | Es la página principal de intención transaccional; cualquier otro servicio la enlaza como alternativa. |
| Riesgo de canibalización | **Medio con la home** (ambas apuntan a «software a medida»): la home mantiene el posicionamiento de estudio y marca; la página de servicio concentra la intención específica. Evitar el mismo `title` y `h1`. |

### 4.2 Automatización e integraciones — `/es/servicios/automatizacion-e-integraciones/` ↔ `/services/automation-integrations/`

| Campo | Definición |
|---|---|
| Intención principal | Mixta: «automatización de procesos para pymes». |
| Secundarias | integración de sistemas; digitalización de procesos; automatización de tareas repetitivas. |
| Title | `Automatización e integraciones para empresas \| mgalvan.dev` (≈ 58) |
| H1 | «Conectá tus herramientas y dejá de repetir tareas» (a validar). |
| Estructura | 1) Señales de que conviene automatizar; 2) qué se conecta (ejemplos genéricos reales, sin nombrar clientes); 3) cómo se decide qué automatizar primero (criterio); 4) límites (no todo debe automatizarse); 5) continuidad; 6) FAQ; 7) CTA. |
| Problemas | Tareas manuales entre herramientas; datos duplicados; reportes armados a mano. |
| Evidencia | Hoy no hay caso de automatización publicable. **Prerrequisito:** documentar al menos un caso real autorizado antes de publicar, o limitar la página a criterio y proceso sin afirmar resultados. |
| CTA | `#contact` con `automation`. |
| Enlaces | A software a medida, a IA («no recomendamos IA cuando una solución convencional es más adecuada») y al artículo de integración sin reemplazar sistemas. |
| Canibalización | **Bajo-medio con IA** («automatización empresarial con IA»): la página IA debe centrarse en casos de uso de IA, y esta en flujos deterministas. |

### 4.3 Desarrollo web — `/es/servicios/desarrollo-web/` ↔ `/services/web-development/`

| Campo | Definición |
|---|---|
| Intención principal | Transaccional: «desarrollo de páginas web para empresas». |
| Secundarias | sitios institucionales; landing pages; plataformas web. «Diseño web profesional» solo en menciones naturales (el estudio no se presenta como agencia de diseño). |
| Title | `Desarrollo de sitios web para empresas \| mgalvan.dev` (≈ 52) |
| H1 | «Sitios web que explican tu oferta y facilitan la consulta» (a validar). |
| Estructura | 1) Qué necesita una web de empresa para generar consultas (sin prometer ventas ni posicionamiento); 2) tipos: institucional, landing, plataforma; 3) proceso y entregables; 4) rendimiento, accesibilidad y SEO técnico como parte del trabajo (evidencia: este mismo sitio, con sus métricas de laboratorio); 5) mantenimiento; 6) FAQ; 7) CTA. |
| Evidencia | El propio sitio mgalvan.dev (métricas verificables). No hay clientes publicables. |
| CTA | `#contact` con `web`. |
| Canibalización | **Medio con «diseño web Santiago del Estero»** si se crea la página local: ver sección 5. |

### 4.4 Inteligencia artificial aplicada — `/es/servicios/inteligencia-artificial/` ↔ `/services/applied-ai/`

| Campo | Definición |
|---|---|
| Intención principal | Mixta: «soluciones de IA para pymes». |
| Secundarias | automatización con IA; asistentes para empresas; clasificación de información. |
| Title | `Inteligencia artificial aplicada para empresas \| mgalvan.dev` (≈ 59) |
| H1 | «IA cuando aporta valor, y una solución convencional cuando no» (a validar). |
| Estructura | 1) Criterio de decisión (cuándo usar IA y cuándo no); 2) casos de uso concretos y acotados; 3) riesgos (datos, privacidad, calidad); 4) cómo se valida una solución antes de ampliarla; 5) FAQ; 6) CTA. |
| Evidencia | Sin caso público de IA: **no publicar** la página hasta contar con un ejemplo real o un prototipo propio demostrable. |
| CTA | `#contact` con `ai`. |
| Canibalización | **Medio con automatización** (ver 4.2). |

### 4.5 Versiones inglesas

Cada página inglesa se publica con el mismo contenido útil, título y H1 adaptados (no traducidos literalmente) y enlaces a su equivalente española. Títulos propuestos: `Custom software development for businesses`, `Automation and integrations for businesses`, `Web development for businesses`, `Applied AI for businesses`, todos con `\| mgalvan.dev`. Mercado secundario: no se priorizan antes de tener las españolas.

## 5. Página local: Santiago del Estero

**Recomendación: no crearla ahora.** Se crea solo si se cumplen **todas** estas condiciones:

1. Existe contenido genuinamente diferenciado que no sirva para otra ciudad: por ejemplo, al menos un caso o contexto local real y autorizado, información práctica sobre trabajar con un estudio local (modalidad presencial/remota, atención) y preguntas reales de empresas de la zona.
2. Search Console muestra impresiones para consultas locales o hay evidencia de demanda local.
3. El contenido supera claramente a las páginas observadas (Zetta ≈ 1.100 palabras con identidad de empresa local; Dominio Sur ≈ 200 palabras de plantilla).
4. Se acepta no replicar la página para otras ciudades cambiando solo el nombre.

**Mientras tanto** (ya implementado o de bajo riesgo): mención natural de Santiago del Estero en la descripción, el hero («Estudio de software · Argentina»), el pie y el JSON-LD (`address`, `areaServed`). **Palanca local recomendada:** crear y verificar un perfil de empresa en Google (modalidad «servicio a domicilio / área de servicio», sin publicar dirección si el fundador prefiere privacidad); es una acción externa al sitio y requiere la decisión del fundador.

**Si se crea**, URL propuesta `/es/estudio-de-software-santiago-del-estero/`, enlazada desde el pie y desde la página de software a medida; title `Estudio de software en Santiago del Estero \| mgalvan.dev`; riesgo de canibalización **alto con la home** (ambas mencionan la ciudad): la home conserva el alcance nacional y esta página el local.

## 6. Matriz de canibalización

| Consulta | Página designada | Páginas que podrían competir | Mitigación |
|---|---|---|---|
| estudio de software / software a medida (marca + categoría) | Home | Software a medida | Home = marca y estudio; servicio = intención específica. |
| software a medida Santiago del Estero | Local (si existe) | Home, software a medida | Contenido local único; enlazado explícito; no repetir títulos. |
| automatización con IA | Automatización (flujos) o IA (casos de uso), según la consulta | Ambas | Delimitar el alcance de cada una y enlazarlas entre sí con anclajes distintos. |
| Marfen / sistema de gestión para comercios | Caso de estudio | Artículo de Marfen | El artículo cuenta decisiones; el caso describe el producto. Enlace del artículo al caso. |

## 7. Secuencia de adopción

1. Publicar `main` con las cuatro páginas institucionales y enviar el sitemap.
2. Desarrollar de inmediato las dos primeras páginas (software a medida y desarrollo web), sin espera previa; revisar las hipótesis con los datos que vayan llegando.
3. Publicar software a medida con evidencia de Marfen y criterio verificable.
4. Publicar desarrollo web con evidencia propia (este sitio y su metodología).
5. Añadir las equivalentes en inglés de los servicios que ya muestren tracción.
6. Evaluar la página local solo si se cumplen las condiciones de la sección 5.

## Decisiones estratégicas registradas (2 de diciembre de 2026)

Aprobadas por el responsable del sitio; sustituyen a las recomendaciones anteriores que las contradigan.

1. **Prioridad de servicios:** 1) software a medida, 2) desarrollo web, 3) automatización e integraciones, 4) inteligencia artificial aplicada.
2. **Calendario:** las dos primeras páginas comerciales (software a medida y desarrollo web) se desarrollan **después del lanzamiento institucional**, sin esperar 4–6 semanas de datos previos.
3. **Ritmo editorial:** **dos artículos mensuales**, priorizando calidad y experiencia propia.
4. **Mercado:** Argentina principal; Santiago del Estero como foco local; se mantienen las versiones bilingües.
5. **`x-default`:** se conserva el actual (home inglesa) hasta disponer de datos suficientes.
6. **Evidencia:** no se exige un caso comercial para publicar una página de servicio; se admite evidencia propia (Marfen, este sitio), metodología y criterio verificable. Sigue prohibido inventar clientes, resultados o métricas.
7. No se implementan nuevas páginas ni se realiza otra investigación SEO en esta etapa.
