# Flujo editorial de mgalvan.dev

El contenido vive en `src/content/blog/` como Markdown (`.md`) o MDX (`.mdx`). La colección de Astro valida el frontmatter al sincronizar, probar o construir el sitio. Las rutas estáticas, las páginas de índice, los feeds y el sitemap solo incluyen entradas con `draft: false`.

## 1. Proponer un artículo

Aitana propone el tema en una rama de trabajo y comparte con Marco:

- problema o pregunta que quiere abordar y para quién;
- categoría, idioma y slug tentativo;
- outline y conclusión que puede sostener con evidencia;
- fuentes primarias, documentación o código que respalden cada afirmación técnica;
- cualquier relación con Marfen u otro producto propio.

La propuesta no se convierte en publicación hasta recibir aprobación explícita de Marco. No se presentan como propios hechos, opiniones, experiencias, resultados ni responsabilidades no verificados.

## 2. Crear un borrador

Crear `src/content/blog/es/<slug>.md` (o `.mdx`). El inglés es opcional y va en `src/content/blog/en/<slug>.md` o `.mdx`. Copiar la plantilla de [`templates/article.md`](./templates/article.md), completar sus campos y dejar `draft: true`.

El `slug` del frontmatter define la URL: `/es/blog/<slug>/` o `/blog/<slug>/`. Usar minúsculas ASCII y guiones. `locale` debe coincidir con el directorio. Las categorías disponibles son:

- `software-engineering` — Ingeniería de software / Software engineering
- `product-building` — Construcción de productos / Product building
- `applied-ai` — Inteligencia artificial aplicada / Applied AI
- `professional-career` — Carrera profesional / Professional career

Para una traducción, usar el mismo `translationKey` en ambos idiomas. Los slugs pueden ser distintos. Sin traducción publicada, el artículo no declara un `hreflang` hacia otra URL.

## 3. Validar técnicamente

Ejecutar `pnpm check`, `pnpm test`, `pnpm build` y `pnpm verify:seo`. Corregir errores de esquema y revisar en la Preview la ruta, el idioma, las imágenes, el código, los enlaces internos y los metadatos. Los borradores se mantienen excluidos en todos los entornos públicos.

En `.mdx` se pueden usar componentes Astro/MDX cuando aporten algo concreto. Mantener el contenido legible como Markdown siempre que alcance.

## 4. Revisar afirmaciones y fuentes

- Verificar nombres, fechas, cargos, tecnologías y funcionalidades contra el repositorio, documentación propia o una fuente primaria enlazada.
- Distinguir hechos actuales, decisiones registradas, hipótesis y trabajo futuro.
- No divulgar clientes, información, código, métricas, arquitectura ni propiedad intelectual de Dam Squad u otros empleadores.
- No convertir datos sintéticos de Marfen en métricas o resultados. Mantener visible el contexto de demostración cuando se usen sus capturas.
- Revisar accesibilidad, enlaces, fragmentos de código, credenciales accidentales, licencias y datos personales.
- No inventar citas, testimonios ni referencias.

## 5. Aprobar y publicar

Marco revisa el contenido completo y la Preview. La publicación requiere su aprobación explícita (por ejemplo, una aprobación o comentario claro en el PR). Antes de publicar, cambiar `draft: true` a `draft: false` y establecer una `publishedAt` real. `updatedAt` solo se añade cuando el artículo recibe una actualización material; no se usa la fecha del build.

Después de la aprobación, integrar el cambio por el flujo acordado y comprobar página, canonical, Open Graph, JSON-LD, RSS y sitemap de producción. Un despliegue Preview por sí solo no constituye aprobación editorial.

## 6. Crear una traducción

Traducir el significado y el tono de forma natural; no traducir literalmente si cambia el sentido. Revisar categorías, etiquetas, SEO, enlaces e imágenes en el idioma destino. Usar la misma `translationKey`, el locale correcto y un slug propio. Mantener `draft: true` hasta que también se apruebe esa versión. La alternancia de idioma solo aparece cuando las dos versiones están publicadas.

## 7. Preparar distribución en X y LinkedIn

Después de publicar, preparar por separado un texto breve para cada canal, una idea principal y la URL canónica del artículo. No añadir afirmaciones que el artículo no respalde ni datos de empleadores. Comprobar la tarjeta social y el recorte de imagen; incluir texto alternativo en el metadato si hay imagen propia. Marco aprueba el texto de distribución antes de publicarlo.
