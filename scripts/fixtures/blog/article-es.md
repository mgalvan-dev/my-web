---
title: "Una fixture de lectura editorial"
description: "Contenido temporal para validar la página bilingüe, el índice y los bloques de código."
slug: qa-lectura-fixture
publishedAt: 2026-01-10
updatedAt: 2026-01-13
locale: es
category: software-engineering
tags: [fixture, accesibilidad]
draft: false
socialImage: /social/og-marco-galvan-v1.png
socialImageAlt: "Tarjeta social temporal de QA"
translationKey: qa-reading-fixture
seoTitle: "Metadatos de fixture | mgalvan.dev"
seoDescription: "Metadatos temporales utilizados únicamente por pruebas automatizadas."
---

Este archivo se copia de forma temporal a la colección durante las pruebas de navegador. No afirma experiencias personales ni hechos de empleadores, productos o clientes.

> Este bloque verifica el estilo de citas.

## Una sección para la tabla de contenidos

La primera sección brinda un enlace estable al encabezado y un párrafo breve para revisar la lectura.

### Un subtítulo anidado

Este subtítulo verifica un segundo nivel en la tabla de contenidos.

## Código, tablas y listas

El bloque comprueba el resaltado de sintaxis integrado.

```ts
const ruta = (slug: string) => `/es/blog/${slug}/`;
```

| Elemento | Expectativa de QA |
| --- | --- |
| Código | Resaltado |
| Enlace | Fragmento estable |

- Fixture de prueba
- Sin contenido editorial real
