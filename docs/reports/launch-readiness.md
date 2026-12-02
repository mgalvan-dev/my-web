# Launch readiness — mgalvan.dev

**Fecha:** 2 de diciembre de 2026 · **Rama:** `develop` · **Commit de SEO Foundation:** `7e92011` (`feat: establish SEO foundation and organic growth strategy`), sobre `be3bfdf` (Arcos). Publicado en `origin/develop`. **Sin merge a `main`, sin despliegue a producción.**

## 1. Estado de staging (`https://dev.mgalvan.dev/`)

Desplegado con el commit `7e92011` (visible ≈ 1 minuto después del push).

| Comprobación | Resultado |
|---|---|
| HTTP 200 en `/`, `/es/`, `/work/marfen/`, `/es/trabajos/marfen/` | Correcto |
| Titles | Nuevos, en las cuatro páginas (ej. «Estudio de software a medida en Argentina \| mgalvan.dev») |
| Canonical | Dominio productivo, autorreferencial |
| hreflang | `en`, `es` y `x-default` recíprocos (home y caso) |
| Datos estructurados | `Organization`, `WebSite`, `Person`, `SoftwareApplication`, `WebPage` y `PostalAddress`; `BreadcrumbList` en los casos |
| `PostalAddress` | Solo ciudad, provincia y país; **sin calle ni código postal** (no expone el domicilio del fundador) |
| `X-Robots-Tag` y meta robots | `noindex, nofollow, noarchive` en las cuatro páginas |
| `/index.html`, `/es/index.html`, `/work/marfen/index.html`, `/es/trabajos/marfen/index.html` | 308 a su forma con barra |
| `robots.txt` | `Allow: /`, `Disallow: /_actions/`, `Sitemap` de producción |
| `sitemap-index.xml` y `sitemap-0.xml` | Cuatro URLs comerciales de producción; **sin CV** |
| CV (`/cv/en/`, `/cv/es/`) | `noindex, follow` |
| PDF de CV | 200 con `X-Robots-Tag: noindex, nofollow, noarchive` |
| Documentos internos | `/docs/…`, `/scripts/…`, `/package.json`, `/.git/config` y el ZIP de Search Console: 404 (los dos con redirección de barra final terminan en 404) |

## 2. Pruebas locales

`pnpm check` 0 errores · `pnpm test` 102/102 · `pnpm test:e2e` 38/38 · `pnpm build` correcto · `pnpm verify:seo` correcto · `git diff --check` limpio. Separación Preview/Producción verificada en el build: con `VERCEL_ENV=preview` las páginas salen `noindex`; sin ella, indexables y con los CV en `noindex, follow`.

El commit excluyó `mgalvan.dev-Performance-on-Search-2026-12-02.zip` (regla específica en `.gitignore`; el archivo local se conserva), grabaciones, temporales y credenciales.

## 3. Estado de los puntos de lanzamiento

| Punto | Estado | Evidencia / límite |
|---|---|---|
| Formulario seguro en staging | **Correcto** | La Action devuelve éxito sin llamar a Resend cuando `VERCEL_ENV=preview` (prueba de código). Verificado en staging en la entrega anterior. |
| Resend por entorno | **No verificado** | No hay acceso al panel de Vercel desde aquí. La documentación del repositorio indica que `RESEND_API_KEY` y `RESEND_FROM_EMAIL` deben existir en *Production*. |
| Entrega real de correo | **No probada en producción** | Requiere un único envío sintético autorizado tras publicar. |
| Idempotencia | Correcta | `submissionId` (UUID obligatorio y validado) se usa como clave de idempotencia en el envío; se renueva tras un fallo del servidor. |
| Antiabuso | **Parcial** | Honeypot, validación estricta, límite de 32 KB y comprobación de origen (403 cruzado). **No hay limitación de frecuencia.** |
| Datos personales en analytics | Correcto | Solo `locale`, `placement`, `service_id`, `channel` con filtro de valores; pruebas lo cubren. |
| Navegación y transiciones | Correcto con reservas | Funciona con reduced-motion; las transiciones entre páginas no pudieron verse en un navegador de escritorio normal (el Chromium automatizado deja de producir frames incluso en un par de páginas mínimas). |
| Separación staging/producción | Correcta en código y cabeceras | `noindex` por host y por entorno de build; producción hoy sirve la versión anterior. |

## 4. Bloqueos para publicar producción

1. **Confirmar `RESEND_API_KEY` y `RESEND_FROM_EMAIL` en el entorno Production de Vercel** (sin ellas el formulario falla en producción).
2. **Confirmar que `mgalvan.dev` es el único dominio asignado al entorno Production** y que `dev.mgalvan.dev` sigue en Preview (si no, el modo seguro y el `noindex` no se activarían correctamente).
3. **Prueba de entrega real** con un envío sintético autorizado inmediatamente después de publicar, y confirmar la recepción.

## 5. Pueden resolverse después del lanzamiento

- Limitación de frecuencia de la Action (riesgo medio; mitigar con reglas de Vercel Firewall o similar).
- Confirmar el plan de Vercel Analytics (eventos personalizados: Pro/Enterprise) y filtrar por entorno.
- Revisar la transición entre páginas en Chrome y Safari reales.
- Imagen social propia del caso; página 404 propia; probar Safari real y móviles físicos.
- Páginas de servicio, plan editorial y revisión de `x-default` (decisiones en `docs/seo/`).

## 6. Checklist de lanzamiento

1. [ ] Bloqueos 1–2 resueltos en Vercel.
2. [ ] Merge `develop` → `main` (acción del fundador).
3. [ ] Esperar el despliegue de producción y comprobar: 200 en las cuatro páginas; sin `X-Robots-Tag` ni `noindex` en ellas; títulos nuevos.
4. [ ] `https://mgalvan.dev/sitemap-0.xml`: solo 4 URLs; `robots.txt` con `Disallow: /_actions/`.
5. [ ] `/index.html` → 308; `/cv/en/` y `/cv/es/` con `noindex, follow`; PDF con `noindex`.
6. [ ] Envío sintético autorizado del formulario y confirmación de recepción (bloqueo 3).
7. [ ] Enviar el sitemap en Search Console; inspeccionar y solicitar indexación de las cuatro URLs.
8. [ ] Verificar `noindex` de CV y PDF en la inspección de URL.
9. [ ] Revisar Vercel Analytics: vistas y eventos en el entorno de producción.
10. [ ] Comenzar el desarrollo de las páginas de software a medida y desarrollo web.

## 7. Rollback

- **Rápido (recomendado):** en Vercel → proyecto → *Deployments* → seleccionar el último despliegue de producción anterior correcto → *Promote to Production* (o *Instant Rollback*). No requiere cambios en Git.
- **Por Git:** `git revert -m 1 <merge de main>` (o `git revert 7e92011 be3bfdf` en `develop`) y publicar; verificar después con la checklist.
- **Tras el rollback:** volver a comprobar sitemap, `robots` y `noindex` de CV/PDF; si Google ya procesó el sitemap nuevo, reenviar el anterior solo si cambió.
- El rollback no afecta a Search Console ni a Resend; los correos ya enviados no se revierten.

## 8. Acciones manuales del fundador

**Vercel**
1. Revisar *Settings → Environment Variables*: `RESEND_API_KEY` y `RESEND_FROM_EMAIL` en Production (y confirmar si Preview tiene credenciales; el código no las usa).
2. *Settings → Domains*: `mgalvan.dev` en Production; `dev.mgalvan.dev` en la rama `develop` (Preview).
3. Confirmar el plan y activar el filtro de entorno en Analytics.
4. Opcional: *Firewall* con regla de límite de frecuencia sobre `/_actions/contact/`.

**Search Console** (tras publicar `main`)
1. Propiedad de dominio `mgalvan.dev` (ya configurada).
2. *Sitemaps* → `sitemap-index.xml` → Enviar; esperar «Correcto» con 4 páginas.
3. *Inspección de URL* de las cuatro páginas → *Solicitar indexación*.
4. Inspeccionar `/cv/en/`, `/cv/es/` y los dos PDF → «Excluida por la etiqueta noindex».
5. No actuar sobre las 7 URLs «excluidas por redirección».
6. Revisar el informe de páginas a los 3, 7 y 14 días.

**Decisiones abiertas:** perfil de empresa en Google, página local, y qué evidencia propia respaldará las páginas de servicio.
