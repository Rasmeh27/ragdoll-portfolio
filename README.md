# Ragdoll · sitio web

Sitio de Ragdoll, estudio de diseño UX/UI en Santo Domingo. Es una réplica en Next.js (App Router, TypeScript y CSS) de `Nueva web ragdoll (1).html`. Se publica como **exportación estática**: un archivo HTML por ruta en `out/`.

Rutas: `/`, `/caso/{appagon, greenservices, nachos, carol, cuesta-libros, la-sirena, arca}` y `/lab/{factura-de-luz, ya-llego, garantia-en-mano, mi-silla}`.

## Comandos

Requisitos: Node 20.9 o superior y npm.

```powershell
npm install            # instalar dependencias
npm run dev            # desarrollo en http://localhost:3000
npm run lint           # ESLint
npm run typecheck      # tipos de rutas + TypeScript
npm run build          # exportación estática en out/
npm run preview        # sirve out/ en http://localhost:4173
npm run check          # lint + tipos + build
npm run brand-images   # regenera la imagen Open Graph y el icono Apple
```

## Variables de entorno

Se leen durante el build (ver `.env.example`):

| Variable | Uso |
| --- | --- |
| `SITE_URL` | Dominio canónico, sin barra final. Genera las URL canónicas, Open Graph, `sitemap.xml` y `robots.txt`. En Vercel, si no se define, se usa el dominio de producción del proyecto (`VERCEL_PROJECT_PRODUCTION_URL`). |
| `SITE_ENV` | Con `production`, el sitio se puede indexar. Con otro valor, o sin definir, se publica como vista previa: incluye `noindex` y un `robots.txt` que bloquea el rastreo. En Vercel y Netlify se detecta solo. |

El sitio solo se indexa en un build de producción con un dominio real (`SITE_URL` o el dominio de producción de Vercel).

## Publicar en Vercel

La web nueva está en la rama `nuevo_portafolio_web`. Para publicarla:

1. En Vercel, abre el proyecto → **Settings → Environments → Production** (o **Settings → Git**, según la versión del panel) y cambia la rama de producción a `nuevo_portafolio_web`. También puedes fusionar la rama en `main`.
2. En **Settings → Build and Deployment**, deja el preset **Next.js** y los comandos por defecto. Vercel detecta `package-lock.json` y usa `npm install` y `next build`. No hace falta cambiar el directorio de salida.
3. Opcional: en **Settings → Environment Variables**, define `SITE_URL` para Production cuando tengas el dominio propio. Sin ella se usa `https://ragdoll.vercel.app` (o el dominio de producción que tenga el proyecto).
4. Lanza un nuevo despliegue (**Deployments → Redeploy**) y revisa `/robots.txt` y `/sitemap.xml`.

Las vistas previas de Vercel (`VERCEL_ENV=preview`) salen con `noindex` automáticamente.

## Publicar en otro hosting estático

1. Copia `.env.example` a `.env.production.local` (o define las variables en tu hosting) con el dominio definitivo:
   ```
   SITE_URL=https://ragdollrd.com
   SITE_ENV=production
   ```
2. Ejecuta `npm run build` y sube el contenido de `out/` a cualquier hosting estático, como Vercel, Netlify, Cloudflare Pages o GitHub Pages.
3. Las páginas se exportan como `caso/appagon.html`. Esos servicios responden en `/caso/appagon` sin hacer nada más. En Nginx usa `try_files $uri $uri.html $uri/ =404;` y `error_page 404 /404.html;`.

Para cada vista previa, compila sin `SITE_ENV=production`.

### Dominio definitivo

El dominio todavía **no está confirmado**. `.env.example` usa `https://ragdollrd.com`, porque es el dominio del correo del estudio. Cuando esté confirmado:

1. Pon el dominio en `SITE_URL` en el hosting, con `www` o sin él según cuál vaya a ser el canónico.
2. Apunta los DNS al hosting y redirige con 301 la otra variante (`www` o sin `www`) y `http` a la URL canónica.
3. Vuelve a compilar y publicar. Comprueba que `https://TU-DOMINIO/robots.txt` muestra `Allow: /` y que la línea `Sitemap:` usa el dominio correcto.

## Google Search Console

1. Entra en [Search Console](https://search.google.com/search-console) y añade una propiedad de **Dominio** (`ragdollrd.com`). Verifícala con el registro TXT que te da Google en tu proveedor de DNS.
2. Envía el sitemap desde **Indexación → Sitemaps**: escribe `sitemap.xml` y pulsa **Enviar**. Contiene solo las 12 URL canónicas.
3. Solicita la indexación del inicio desde **Inspección de URLs**:
   1. Pega `https://ragdollrd.com/` en la barra superior.
   2. Pulsa **Probar URL publicada** y confirma que dice que la URL está disponible para Google.
   3. Pulsa **Solicitar indexación**.
   4. Repite el proceso con las páginas de caso más importantes si quieres acelerar su indexación.
4. Revisa en unos días los informes **Páginas** y **Mejoras**. En **Mejoras** aparece el JSON-LD `Organization` del inicio.

## Estructura

- `src/app/`: layout raíz (`lang="es-DO"`, fuentes, telón y botón para volver arriba), inicio, rutas `caso/[slug]` y `lab/[slug]`, `sitemap.ts`, `robots.ts`, iconos y página 404.
- `src/components/`: cabecera, pies, tarjetas, marcos de dispositivo, galería, plantilla de detalle y `Effects` (efectos con JavaScript).
- `src/content/`: textos e imágenes extraídos del HTML original. `details.ts` contiene las 11 vistas de detalle con su tipo: `publicado`, `conceptual` o `laboratorio`. `seo.ts` contiene los títulos y las descripciones.
- `public/img/`: las 54 imágenes base64 del original, ya como archivos. Las imágenes repetidas comparten archivo. `public/ragdoll.svg` es el logo y la mascota.
- `src/assets/fonts/`: archivos TTF de Amatic SC, Outfit y Space Mono (licencia OFL). Solo los usa `npm run brand-images`. La web carga las fuentes con `next/font`.

El contenido principal se ve sin JavaScript. Las animaciones de aparición y el telón solo se activan con JavaScript, y no se aplican si el sistema tiene activado `prefers-reduced-motion`.
