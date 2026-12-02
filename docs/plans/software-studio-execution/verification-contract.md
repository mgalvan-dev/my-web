# Contrato de verificación

Aplicar al código implementado, sin consultas reales ni despliegues.

1. Rutas `/`, `/es/`, `/work/marfen/` y `/es/trabajos/marfen/`: HTTP 200 local, un H1 por página, contenido equivalente, alternates y navegación entre páginas equivalentes. Comprobar anclas históricas y `#contact`.
2. En ambas homes, para cada servicio `web`, `software`, `automation`, `ai`, activar su CTA y verificar `select[name=service]`, cambio posterior del usuario y ausencia de peticiones de envío. Ejercitar validación y estados existentes mediante mocks.
3. Comprobar respuestas HTML de CV con `noindex`, exclusión de sitemap y cabeceras PDF en output Vercel; mantener rutas y archivos accesibles. Verificar canonical y hreflang recíprocos, robots y JSON-LD.
4. Chromium 320, 390, 768, 1024 y 1440 para las cuatro rutas: desbordamiento horizontal, imágenes rotas, un H1, anclas, errores JS y capturas desktop/móvil. Examinar pantalla del reporte con aviso claro de datos sintéticos.
5. Teclado y foco, labels, contraste medido, zoom, navegación móvil y `prefers-reduced-motion`; no afirmar WCAG completo sin evaluación suficiente.
6. Ejecutar `pnpm check`, `pnpm test`, `pnpm test:e2e`, `pnpm build`, `pnpm verify:seo` y el lint si el proyecto lo define. Ajustar tests obsoletos preservando cobertura contractual equivalente.
7. Registrar condiciones, resultados, fallas, comandos y rutas de evidencia. Las mediciones de laboratorio no prueban INP real ni entrega de correo.

## Notas de integración SEO

- `vercel.json` ya declara `X-Robots-Tag` para ambos PDF; conservar y verificar su presencia en la configuración generada de Vercel. No alcanza con comprobar los archivos locales.
- El plugin sitemap tiene localización automática para homes; las rutas del caso no son prefijos simétricos. Comprobar que cada alternancia del sitemap corresponda a una URL real y tenga la pareja correcta; nunca generar `/es/work/marfen/` ni `/trabajos/marfen/`.
- El selector del caso debe enlazar a la página equivalente, no simplemente a la home; los anchors de la home conservan compatibilidad.
- `robots.txt` debe permitir el rastreo de CV para que `noindex` pueda descubrirse; no eliminar las rutas.

## Verificación preliminar de integración

El principal comprobó en Chromium contra `http://127.0.0.1:4327` las cuatro rutas a 390 px: sin desbordamiento y todas las imágenes decodificadas después de desplazarse a ellas. Una comprobación inicial sin desplazamiento marcó imágenes `loading=lazy` como no cargadas; no se trató como fallo de carga. En ambas homes, los CTA `web`, `software`, `automation` y `ai` establecieron el valor correspondiente del selector. No se envió ningún formulario. Estas comprobaciones no sustituyen QA final.
