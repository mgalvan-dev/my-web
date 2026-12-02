# Prototipo creativo — mgalvan.dev (aislado)

Prototipo navegable de la propuesta «Arcos». No forma parte de `src/`, no se despliega y no envía datos.

```bash
cd /home/marco/dev/my-web          # requiere pnpm install (fuentes en node_modules)
python3 -m http.server 8099 --bind 127.0.0.1
```

- ES: http://127.0.0.1:8099/docs/design/prototypes/creative-polish/index.html
- EN: http://127.0.0.1:8099/docs/design/prototypes/creative-polish/index.html?lang=en

Archivos: `index.html` (contenido), `creative.css` (sistema visual y motion), `creative.js` (idioma, revelados, escena de Marfen, servicios). Recursos reales desde `public/studio/`. Sin dependencias.

Qué probar: carga del hero (entrada coordinada y parallax de puntero), scroll por el capítulo de Marfen (tres pasos con lupa; en < 1000 px de ancho se apila), hover/foco en los servicios (el CTA «Consultar» preselecciona el servicio en el formulario), `prefers-reduced-motion` (todo visible, sin parallax), navegación por teclado, y el selector EN/ES.

Documentos: `docs/design/creative-polish-audit.md`, `docs/design/creative-polish-direction.md`, `docs/design/creative-polish-validation.md`.
