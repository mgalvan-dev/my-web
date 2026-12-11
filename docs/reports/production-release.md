# Informe de lanzamiento a producción — mgalvan.dev

**Fecha:** 2 de diciembre de 2026 · **Commit publicado en `main`:** `f9a6728` (merge `--no-ff` de `develop`, historial preservado; `develop` no se eliminó; sin force push).
**Contenido:** Software Studio (`29b3917`), identidad Arcos (`be3bfdf`), SEO Foundation (`7e92011`) e informe de lanzamiento (`60a4463`).

## 1. Estado del despliegue

Despliegue automático de Vercel disponible unos 20 segundos después del push; verificado de forma completa un minuto más tarde. **Estado: publicado y verificado.**

## 2. Verificaciones

| Comprobación | Resultado |
|---|---|
| HTTP 200 en `/`, `/es/`, `/work/marfen/`, `/es/trabajos/marfen/` | Correcto |
| Identidad Arcos | Publicada (estructura `ar` en las cuatro; sin desbordamiento horizontal en desktop ni móvil) |
| Titles | `Custom software studio in Argentina`, `Estudio de software a medida en Argentina`, `Marfen case study: retail management software`, `Marfen: caso de estudio de software para comercios`, todos `\| mgalvan.dev` |
| Canonical y hreflang | Dominio productivo; hreflang `en`/`es`/`x-default` recíprocos |
| Datos estructurados | `Organization`, `WebSite`, `Person`, `SoftwareApplication`, `WebPage`, `PostalAddress`; `BreadcrumbList` en los casos |
| Indexabilidad de las cuatro páginas | `index, follow, max-image-preview:large`; sin `X-Robots-Tag` |
| CV | `/cv/en/` y `/cv/es/` con `noindex, follow` |
| PDF | Ambos con `X-Robots-Tag: noindex, nofollow, noarchive` |
| Redirecciones 308 | `index.html` de las cuatro rutas, `/en`, `/en/` y `/es` |
| `robots.txt` | `Allow: /`, `Disallow: /_actions/`, `Sitemap: https://mgalvan.dev/sitemap-index.xml` |
| Sitemap | `sitemap-index.xml` → `sitemap-0.xml` con exactamente las cuatro URLs comerciales; sin CV |
| Archivos internos o privados | `/docs/`, `/scripts/`, `package.json`, `.env`, el ZIP de Search Console y `.git/config`: no accesibles (404, incluida la redirección de barra final) |
| Imágenes, fuentes y recursos | 0 imágenes rotas y 0 respuestas con error en las cuatro páginas (desktop y móvil); Geist cargada |
| Errores de consola | 0 |
| Navegación | `/es/` → caso Marfen → `/es/#projects` correcto (probada con reduced-motion; las transiciones entre páginas no pudieron verse en un navegador de escritorio normal) |
| Sin JavaScript | Titular visible, formulario oculto, `method="post"` |
| Preview | `dev.mgalvan.dev` sigue respondiendo 200 con `X-Robots-Tag` y meta `noindex, nofollow, noarchive` |

## 3. Formulario

Se hizo **un único envío sintético** desde producción, identificado como «PRUEBA DE LANZAMIENTO» / «TEST de lanzamiento de produccion mgalvan.dev – prueba única autorizada, no responder», con servicio «Desarrollo web» y como remitente el propio correo del fundador (sin terceros).

- **Resultado de la Action:** un POST a `/_actions/contact/`; la interfaz mostró «Recibimos tu consulta. Gracias por contarnos sobre tu proyecto.»; la URL no cambió.
- **Esto no prueba la entrega.** La respuesta de la API solo confirma que la Action no devolvió error.
- **Acción requerida:** **el fundador debe confirmar que el correo de prueba llegó a la bandeja** (buscar «PRUEBA DE LANZAMIENTO»). Si no llegó, revisar `RESEND_API_KEY`, `RESEND_FROM_EMAIL` y el dominio remitente en Resend y los registros de la función en Vercel.

**Antiabuso.** El código tiene honeypot, validación estricta, límite de cuerpo de 32 KB, comprobación de origen e idempotencia por `submissionId`. **No incluye limitación de frecuencia.** Si en Vercel Firewall no se configuró una regla para `/_actions/contact/`, esa protección sigue ausente (riesgo medio, no bloqueante; no pude verificar el panel). Se publicó con esa salvedad.

## 4. Estado SEO

- Páginas comerciales indexables; CV y PDF con `noindex`; sitemap definitivo: **`https://mgalvan.dev/sitemap-index.xml`** (referenciado en `robots.txt`).
- Search Console aún sin sitemap enviado: es la primera acción manual (sección 7).
- Estrategia y decisiones: `docs/seo/` y `docs/reports/seo-foundation.md`.

## 5. Incidencias pendientes

| # | Incidencia | Gravedad |
|---|---|---|
| 1 | Recepción del correo de prueba | Resuelta: validada por el propietario del estudio el 10/12/2026 |
| 2 | Limitación de frecuencia de la Action | Mitigada: regla de Vercel Firewall publicada (5 solicitudes por IP cada 10 minutos); vigilar el consumo de Resend |
| 3 | Transición entre páginas sin revisar en Chrome o Safari reales | Baja |
| 4 | Plan de Vercel Analytics (eventos personalizados: Pro/Enterprise) y filtro de entorno | Baja; decidido: se mantiene sin eventos personalizados |
| 5 | Safari real y móviles físicos sin probar (se hará en la validación de staging); imagen social propia del caso; página 404 propia (fuera de alcance por ahora) | Baja |

No hubo incidencias críticas ni se aplicó rollback.

## 6. Referencia para rollback

- **Último commit estable anterior de `main`:** `2452f16` (`docs: record the production release and post-deploy verification`).
- **Commit publicado:** `f9a6728`.
- **Rápido:** Vercel → *Deployments* → el último despliegue de producción anterior al de `f9a6728` → *Promote to Production* / *Instant Rollback*.
- **Por Git (sin force push):** `git checkout main && git revert -m 1 f9a6728 && git push origin main`.
- Después: repetir las verificaciones de la sección 2 (sitemap, `robots`, `noindex` de CV/PDF).

## 7. Acciones manuales posteriores

1. ~~Confirmar la recepción del correo de prueba (sección 3).~~ Hecho: el propietario del estudio confirmó el 10/12/2026 que el correo del formulario llega a su bandeja.
2. **Search Console** (propiedad de dominio): *Sitemaps* → `sitemap-index.xml` → Enviar; *Inspección de URL* de las cuatro páginas → *Solicitar indexación*; inspeccionar `/cv/en/`, `/cv/es/` y los dos PDF → «Excluida por la etiqueta noindex»; no actuar sobre las 7 URLs excluidas por redirección; revisar el informe de páginas a los 3, 7 y 14 días.
3. **Vercel:** regla de limitación de frecuencia en Firewall sobre `/_actions/contact/`; confirmar el plan de Analytics y filtrar por entorno Production.
4. **Revisar la transición** home → caso en un Chrome y un Safari reales.
5. **Siguiente fase** (ya decidida): páginas de software a medida y desarrollo web, y dos artículos mensuales (`docs/seo/`).

## 8. Publicación de Organic Growth V1 (Fase 3.5)

Publicada en producción desde `main` (merge `86a2910`, tag de rollback `pre-organic-growth-v1` sobre `1015cff`), sin staging por decisión del propietario. Incluye las 12 páginas comerciales ES/EN, `astro@7.4.7`, cabeceras de seguridad, la regla de Firewall de limitación de frecuencia de la Action y el identificador de contacto `partnership`. Validación postdeploy completa y detalles en `docs/seo/organic-growth-v1.md` («Publicación en producción»). Un único envío sintético con `partnership` quedó aceptado por la Action; **la recepción está pendiente de confirmación del propietario**. La incidencia 2 de la sección 5 queda mitigada con la regla de Firewall.

## 9. Publicación de Inteligencia artificial aplicada (Fases 3.6 y 3.6.1)

Publicada en producción desde `main` (merge `737d0b3`; tag de rollback `pre-applied-ai-v1` sobre `ea2312b`), sin staging por decisión del propietario, tras una corrida completa de gates (124 unitarias, 114 E2E, build, SEO y capturas sin hallazgos). El sitio pasa a 14 páginas comerciales ES/EN y el sitemap a 14 URL; los CV y sus PDF siguen excluidos. Validación postdeploy completa y sin incidencias: 200 en las 16 páginas, indexabilidad correcta, canonical y hreflang recíprocos, cabeceras de seguridad, 0 errores de consola y CTA `service=ai` con idioma preservado (detalle en `docs/seo/organic-growth-v1.md`). La Action no se modificó y no hubo envíos nuevos; la recepción del correo sintético del 10/12 sigue pendiente de confirmación del propietario. Pendiente: Search Console y revisión en Safari y móviles reales.
