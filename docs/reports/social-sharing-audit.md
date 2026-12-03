# Social sharing & Open Graph

**Estado:** los tres artes recibieron aprobación visual y se integran con las etiquetas correspondientes. Las rutas absolutas descritas aquí son las de producción.

## Auditoría de producción

Revisadas el 2 de diciembre de 2026: `/`, `/es/`, `/work/marfen/` y `/es/trabajos/marfen/`.

Las cuatro páginas ya exponen `og:title`, `og:description`, `og:image`, dimensiones `1200 × 630`, `og:image:alt`, `og:url`, `og:locale`, y los campos `twitter:card`, `twitter:title`, `twitter:description` y `twitter:image`. La tarjeta de X ya es `summary_large_image`. Los títulos, descripciones, URL y locale no se cambian.

| Ruta | `og:title` / `twitter:title` | `og:description` / `twitter:description` | Imagen | `og:image:alt` actual | `og:url` · `og:locale` |
|---|---|---|---|---|---|
| `/` | Custom software studio in Argentina \| mgalvan.dev | Software studio based in Santiago del Estero, Argentina. Websites, custom software, automation and integrations, and applied AI for businesses. | `https://mgalvan.dev/social/og-software-studio-v2.png` · 1200 × 630 · PNG | mgalvan.dev — Software Studio, Puente mark and concentric arches | `https://mgalvan.dev/` · `en_US` |
| `/es/` | Estudio de software a medida en Argentina \| mgalvan.dev | Estudio de software en Santiago del Estero, Argentina. Sitios web, software a medida, automatización e integraciones e IA aplicada para empresas. | La misma institucional | mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos | `https://mgalvan.dev/es/` · `es_AR` |
| `/work/marfen/` | Marfen case study: retail management software \| mgalvan.dev | Marfen brings sales, inventory, cash management and reporting together for retail businesses. A case study of an own product: capabilities, experience and documented architecture. | `https://mgalvan.dev/social/og-marfen-en-v1.png` · 1200 × 630 · PNG | Marfen retail management case study with a real product interface | `https://mgalvan.dev/work/marfen/` · `en_US` |
| `/es/trabajos/marfen/` | Marfen: caso de estudio de software para comercios \| mgalvan.dev | Marfen reúne ventas, stock, caja y reportes para comercios. Caso de estudio de un producto propio: capacidades, experiencia y arquitectura documentada. | `https://mgalvan.dev/social/og-marfen-es-v1.png` · 1200 × 630 · PNG | Marfen, caso de estudio de gestión para comercios con una interfaz real del producto | `https://mgalvan.dev/es/trabajos/marfen/` · `es_AR` |

La imagen vigente es un PNG de `public/og-image.png`, 1200 × 630 y 18,025 bytes. Es una composición verde oscura con el isotipo/marca en verde salvia y el nombre centrado; no incorpora la captura de Marfen ni el sistema de arcos concéntricos. El SVG fuente está en `public/og-image.svg`.

### Referencias de identidad anterior

La descripción institucional de JSON-LD se actualizó a “Software Studio” / “Estudio de software”. Las denominaciones anteriores permanecen solo en documentación histórica que documenta decisiones o capturas del estado anterior; no se emiten en las páginas ni en sus metadatos públicos.

## Dirección y propuestas

Se prepararon tres artes a 1200 × 630, en PNG:

1. **Institucional universal** — `public/social/og-software-studio-v2.png`. Marca mgalvan.dev como titular principal; descriptor secundario **SOFTWARE STUDIO**, isotipo Puente, paleta Arcos, arcos concéntricos y referencia geográfica.
2. **Marfen ES** — `public/social/og-marfen-es-v1.png`. Composición aprobada, subtítulo «Gestión para comercios», captura real del producto y aviso de interfaz/datos de demostración.
3. **Marfen EN** — `public/social/og-marfen-en-v1.png`. Composición localizada, subtítulo “Retail management”, captura real del producto y aviso “Real interface · demo data”.

El isotipo se toma de `public/studio/bridge.svg`; tipografía Geist de la dependencia ya instalada; paleta de `src/styles/arcos.css`. El generador reproducible es `scripts/generate-social-sharing-proposal.mjs`. No se agregan imágenes de stock, se modifica el diseño web ni se cambian canonical, hreflang o la estrategia SEO.

**Simulación:** `docs/reports/social-sharing-proposal/preview.html` presenta las tres variantes con sus metadatos localizados. La legibilidad también se comprobó a tamaño reducido (~300 × 158 px): el nombre institucional permanece dominante, el título Marfen y sus subtítulos siguen legibles y las etiquetas de demostración permanecen identificables. LinkedIn y X pueden recortar según cliente y dispositivo.

## Metadatos propuestos

Mantener las etiquetas de título, descripción, URL canónica social y locale actualmente listadas arriba. Usar la imagen institucional para ambas homes y las variantes localizadas solo en las URLs del caso.

| Página | `og:image` y `twitter:image` propuestos | `og:image:alt` y `twitter:image:alt` propuestos |
|---|---|---|
| `/` | `https://mgalvan.dev/social/og-software-studio-v2.png` | mgalvan.dev — Software Studio, Puente mark and concentric arches |
| `/es/` | La misma imagen institucional | mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos |
| `/work/marfen/` | `https://mgalvan.dev/social/og-marfen-en-v1.png` | Marfen retail management case study with a real product interface |
| `/es/trabajos/marfen/` | `https://mgalvan.dev/social/og-marfen-es-v1.png` | Marfen, caso de estudio de gestión para comercios con una interfaz real del producto |

En las cuatro rutas se conservan `og:image:width=1200`, `og:image:height=630`, `twitter:card=summary_large_image`, y los títulos, descripciones, `og:url` y `og:locale` aprobados. El generador reproducible es `scripts/generate-social-sharing-proposal.mjs`; utiliza activos del repositorio y la tipografía Geist ya instalada. Los diseños son los aprobados, sin cambios posteriores.
