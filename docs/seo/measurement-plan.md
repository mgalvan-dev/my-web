# Plan de medición — Search Console, analítica y conversiones

> Registro histórico: consultar la distinción vigente entre aceptación y entrega en [organic-growth-v1.md](organic-growth-v1.md).

**Principio:** la métrica de negocio es la generación de consultas y oportunidades comerciales desde búsquedas orgánicas. Las visitas, impresiones y clics son indicadores intermedios y no se presentan como resultados.

## 1. Línea base (Search Console, 1/12/2025–30/11/2026)

| Indicador | Valor | Cómo leerlo |
|---|---|---|
| Clics / impresiones / CTR / posición | 9 / 1.365 / 0,66 % / ≈ 20,8 | Corresponde al portfolio personal anterior, no al estudio. |
| Noviembre 2026 | 16 impresiones, 2 clics | Referencia de arranque más cercana. |
| CV en PDF | 1.037 impresiones, 0 clics | Se espera que desaparezca por `noindex`; **no cuenta como pérdida**. |
| Consultas comerciales visibles | 0 | La línea base comercial es cero. |
| Argentina | 41 impresiones, 3 clics | Referencia del mercado principal. |
| Páginas indexadas / excluidas por redirección / por `noindex` | 2 / 7 / 1 | Estado antes del lanzamiento. |
| Sitemap enviado | Ninguno | Primera acción tras publicar. |
| Enlaces externos | 10 desde 4 dominios (7 a Marfen) | Autoridad inicial acotada. |
| Core Web Vitals de campo | Sin datos suficientes | Usar laboratorio hasta que existan. |

Para los informes futuros se **excluyen** de la comparación las impresiones y clics del CV en PDF y se separan consultas de marca y no marca.

## 2. Search Console: procedimiento de lanzamiento

Prerrequisito: publicar `main` con las cuatro páginas institucionales (el sitemap de producción hoy todavía incluye los CV; el nuevo build no).

1. **Propiedad.** Usar la propiedad de dominio ya configurada (`mgalvan.dev`). No añadir `dev.mgalvan.dev`: staging no debe indexarse.
2. **Verificar el sitemap en producción** antes de enviarlo: `https://mgalvan.dev/sitemap-index.xml` responde 200 y `sitemap-0.xml` lista exactamente `/`, `/es/`, `/work/marfen/` y `/es/trabajos/marfen/` (sin `/cv/`).
3. **Enviar el sitemap:** Search Console → *Sitemaps* → escribir `sitemap-index.xml` → *Enviar*. Esperar el estado «Correcto» y 4 páginas descubiertas.
4. **Inspección de URL** de las cuatro páginas: «La URL está en Google» o «La URL se puede indexar»; revisar el canonical elegido por Google (debe coincidir con el declarado) y el idioma alterno. Usar *Solicitar indexación* una vez por página.
5. **Comprobar la desindexación:**
   - `/cv/en/` y `/cv/es/`: «Excluida por la etiqueta noindex».
   - Los dos PDF: «Excluida por la etiqueta noindex» (cabecera `X-Robots-Tag`). Solicitar nuevo rastreo para acelerar; no usar la herramienta de eliminaciones salvo urgencia (es temporal).
6. **No tocar** las 7 URLs «excluidas por redirección»: son redirecciones legítimas (`http`, `www`, `/en`, `/en/`, rutas sin barra final y, desde esta fase, `index.html`).
7. **Revisar el informe de páginas** a los 3, 7 y 14 días: objetivo 4 páginas indexadas, 0 errores de datos estructurados, hreflang sin errores.
8. **Core Web Vitals:** revisar cuando aparezcan datos de campo; entre tanto, se usan las métricas de laboratorio (`pnpm qa:lab`).

Documentación de referencia: *Block Search indexing with noindex* (Google exige no bloquear en `robots.txt` lo que se quiere desindexar) y *Tell Google about localized versions* (hreflang recíproco).

## 3. Cuadro de mando mensual (Search Console)

| Vista | Filtro | Qué se mira |
|---|---|---|
| Rendimiento general | País: Argentina; excluir URLs de CV/PDF | Impresiones, clics, CTR y posición de las cuatro páginas. |
| Consultas de marca | `mgalvan` / `marfen` / `marco galván` | Debe crecer primero; mide reconocimiento. |
| Consultas no marca | Excluir marca (expresión regular) | Señal de descubrimiento comercial; es la base de `keyword-strategy.md`. |
| Páginas | `/es/` frente a `/` | Si el mercado principal ve la versión española. Evaluar F8 (x-default) si no. |
| Países | Argentina, resto de LatAm, otros | Mercado principal y secundario. |
| Dispositivos | Móvil / escritorio | Prioridad móvil. |
| Indexación | Informe de páginas | 4 válidas; CV/PDF excluidos por `noindex`. |

Hipótesis de seguimiento (no son promesas): en los primeros 90 días, aparición de las cuatro URLs en el índice, de las primeras consultas no marca con impresiones y de al menos una consulta de marca que lleve a la home.

## 4. Analítica en el sitio (infraestructura existente)

Solución vigente: **Vercel Web Analytics** y **Speed Insights** (`@vercel/analytics`, `@vercel/speed-insights`), con un único oyente de clics y un reporte de resultado del formulario (`src/components/analytics/`). No se agregan herramientas, cookies ni etiquetas de terceros.

**Privacidad (documentación de Vercel consultada hoy):** no usa cookies de terceros; identifica visitas mediante un hash de la petición descartado a las 24 horas; los datos son agregados; registra URL, referente, parámetros de consulta filtrados, geolocalización aproximada, dispositivo y navegador.

**Condición de plan:** los eventos personalizados están disponibles en los planes Pro y Enterprise. **Hay que confirmar el plan del proyecto;** si fuera Hobby, los eventos no se verían en el panel (las vistas de página y la fuente de tráfico sí).

### 4.1 Eventos y propiedades

Solo propiedades de un conjunto cerrado: `locale`, `placement`, `service_id`, `channel`. Un filtro (`SAFE_VALUE`) descarta cualquier valor fuera de `[a-z_]`, de modo que no pueden viajar nombres, correos, teléfonos ni texto de mensajes.

| Evento | Ubicación (`placement`) | Tipo de señal |
|---|---|---|
| `contact_cta_click` | `nav`, `hero`, `case_nav`, `case_cta` | Intención comercial (clic) |
| `service_cta_click` | `service_card` (+ `service_id`) | Interés por servicio (clic) |
| `external_contact_click` | `contact`, `contact_error`, `footer` (+ `channel`: `email`, `whatsapp`) | Intención comercial (clic en canal directo) |
| `product_click` | `case_study`, `marfen_site`, `marfen_site_case` | Interés por Marfen (clic) |
| `contact_submit_success` | — (+ `service_id` si se eligió) | **Conversión** (la Action confirmó la entrega) |
| `contact_submit_error` | — | Fallo; **nunca** se cuenta como conversión |

### 4.2 Qué se mide y qué no

| Objetivo | Cómo | Limitación |
|---|---|---|
| Consultas enviadas correctamente | `contact_submit_success` | Cuenta el envío confirmado por el servidor; el modo honeypot no cuenta. |
| Clics en WhatsApp y correo | `external_contact_click` por `channel` | **Es intención, no conversión:** no sabemos si el visitante terminó escribiendo. Se reporta aparte. |
| Interés por servicio | `service_cta_click.service_id` y `contact_submit_success.service_id` | El servicio es opcional en el formulario. |
| Visitas a casos de estudio | Vistas de página de `/work/marfen/` y `/es/trabajos/marfen/`, y `product_click` desde la home | Las vistas son automáticas. |
| Fuente de adquisición | Referente y parámetros UTM filtrados del panel de Vercel; Search Console para la búsqueda orgánica | Las visitas desde enlaces sin referente aparecen como directas. |
| Intentos fallidos | `contact_submit_error` | Es un indicador de salud del formulario, no de interés. |

**Distinción de reporte.** Embudo comercial en tres niveles: (1) *Visibilidad* (Search Console: impresiones, clics); (2) *Intención* (clics en CTA, WhatsApp, correo, servicios, Marfen); (3) *Conversión* (`contact_submit_success` y consultas recibidas por WhatsApp o correo registradas manualmente). Solo el nivel 3 se presenta como «consultas».

### 4.3 Separar staging de producción

Los despliegues de staging también envían eventos. Para no contaminar los datos, filtrar el panel por el entorno **Production** (hay que confirmarlo en el panel del proyecto) y no contar las pruebas del formulario. Las pruebas del formulario en staging no envían correo (modo seguro de la Action).

## 5. Del clic a la oportunidad comercial (proceso manual, sin nuevas herramientas)

1. Registrar cada consulta recibida (formulario, WhatsApp, correo) en una hoja con: fecha, canal, servicio, idioma y **«¿cómo nos encontró?»**.
2. En la primera respuesta, preguntar de forma natural cómo llegó; es la única forma fiable de atribuir WhatsApp y correo.
3. Estados: consulta → conversación → diagnóstico/propuesta → cierre (ganada/perdida) con motivo.
4. Revisión mensual: cruzar con Search Console (consultas y páginas de entrada) y con los eventos de intención.

No se añade un campo «¿cómo nos encontraste?» al formulario en esta fase (no se modifica la arquitectura del formulario); queda como mejora para revisión.

## 6. Mejoras de medición evaluadas (no implementadas)

| Opción | Valor | Decisión |
|---|---|---|
| Enviar `contact_submit_success` también desde el servidor (`@vercel/analytics/server`) | Menos pérdida por bloqueadores de scripts; más fiable | Posible a futuro; toca la Action, por lo que requiere revisión de seguridad. |
| Campo «¿cómo nos encontraste?» opcional | Atribución real | Requiere cambiar el formulario; evaluar. |
| GA4 u otra herramienta | Análisis de atribución más detallado | No se justifica hoy: obliga a evaluar cookies y consentimiento, y el volumen no lo requiere. Reevaluar con tráfico orgánico sostenido. |
| Evento de profundidad de scroll / lectura | Calidad de contenido | Innecesario para cuatro páginas. |
| UTM en enlaces propios (perfiles sociales) | Medir tráfico de redes | Útil y de bajo riesgo; documentar la convención `utm_source=linkedin`, `utm_medium=social`, `utm_campaign=<tema>` en los perfiles. |

## 7. Alertas y revisiones

| Frecuencia | Revisión |
|---|---|
| Semanal (primeros 30 días) | Estado de indexación de las cuatro páginas; errores de rastreo; consultas nuevas. |
| Mensual | Cuadro de mando de la sección 3; eventos de intención y conversiones; consultas registradas en la hoja. |
| Trimestral | Revisión de hipótesis de `keyword-strategy.md`, decisión sobre las páginas de servicio y sobre `x-default`. |
| Tras cada despliegue | `pnpm verify:seo` y comprobación de `robots.txt`, sitemap y cabeceras del entorno. |

## Decisiones estratégicas registradas (2 de diciembre de 2026)

Aprobadas por el responsable del sitio; sustituyen a las recomendaciones anteriores que las contradigan.

1. **Prioridad de servicios:** 1) software a medida, 2) desarrollo web, 3) automatización e integraciones, 4) inteligencia artificial aplicada.
2. **Calendario:** las dos primeras páginas comerciales (software a medida y desarrollo web) se desarrollan **después del lanzamiento institucional**, sin esperar 4–6 semanas de datos previos.
3. **Ritmo editorial:** **dos artículos mensuales**, priorizando calidad y experiencia propia.
4. **Mercado:** Argentina principal; Santiago del Estero como foco local; se mantienen las versiones bilingües.
5. **`x-default`:** se conserva el actual (home inglesa) hasta disponer de datos suficientes.
6. **Evidencia:** no se exige un caso comercial para publicar una página de servicio; se admite evidencia propia (Marfen, este sitio), metodología y criterio verificable. Sigue prohibido inventar clientes, resultados o métricas.
7. No se implementan nuevas páginas ni se realiza otra investigación SEO en esta etapa.
