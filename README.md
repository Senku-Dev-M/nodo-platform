# NODO

Plataforma educativa pública e independiente que conecta conceptos, código y práctica mediante seis rutas de programación, redes, ingeniería de software, calidad y robótica. Está construida con Next.js, TypeScript, App Router y contenido MDX.

## Desarrollo

```bash
npm install
npm run dev
```

La aplicación abre en `http://localhost:3000`.

## Verificación

```bash
npm run check:content
npm run typecheck
npm run lint
npm run test:run
npm run test:e2e
npm run build
```

`check:content` valida 6 cursos, 62 lecciones MDX y 48 experiencias interactivas, además de slugs y referencias.

## Organización

- `src/content/courses`: una lección MDX por archivo.
- `src/content/legacy-courses.json`: contenido educativo estructurado migrado.
- `src/components/lesson`: lector y primitivas educativas.
- `src/components/simulations`: shell interactivo compartido.
- `src/app/cursos`: catálogo, syllabus y rutas de lección.
- `scripts`: generación y validación de contenido.

## Despliegue

Copia `.env.example` a la configuración del proveedor y define `NEXT_PUBLIC_SITE_URL` con la URL pública final. La plataforma no necesita API, base de datos ni autenticación.

El portafolio asociado utiliza `VITE_ACADEMY_URL` para enlazar esta aplicación. Esa variable debe configurarse con la misma URL pública antes del despliegue del portafolio.
