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
3. Opcional: en **Settings → Environment Variables**, define `SITE_URL=https://www.ragdollrd.com` para Production. Sin ella se usa el dominio de producción del proyecto, que ahora es ese mismo.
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

### Dominio

Producción: **https://www.ragdollrd.com** (con `www`, es la URL canónica).

- En Vercel → **Settings → Domains**, `ragdollrd.com` (sin `www`) debe estar añadido y redirigir con 308 a `www.ragdollrd.com`.
- En el proveedor de DNS, el registro `A` de `ragdollrd.com` debe apuntar **solo** a Vercel (el valor que muestra Vercel en **Domains**). Borra los registros de reenvío o de página de aparcamiento del registrador: si conviven, parte de las visitas y de los rastreos de Google acaban en una página vacía.
- Comprueba que `https://www.ragdollrd.com/robots.txt` muestra `Allow: /` y `Sitemap: https://www.ragdollrd.com/sitemap.xml`.

## SEO

Búsquedas objetivo: «ragdoll santo domingo», «ragdoll ux ui», «ragdoll estudio» y «ragdoll estudio ux ui». Lo que ya hace el código:

- Título del inicio «Ragdoll | Estudio UX/UI en Santo Domingo» y descripción que empieza por la marca, el servicio y la ciudad. Cada caso y prototipo tiene título y descripción propios terminados en «| Ragdoll».
- Datos estructurados JSON-LD (`src/lib/structured-data.ts`):
  - Inicio: `Organization` + `ProfessionalService` en Santo Domingo, `WebSite` y `WebPage`. `name` es «Ragdoll» y `alternateName` recoge las variantes de búsqueda (`BRAND_ALTERNATE_NAMES` en `src/lib/site.ts`). Google las usa para el nombre del sitio y para relacionar la marca con esas búsquedas.
  - Casos y prototipos: `WebPage`, `BreadcrumbList` y `CreativeWork` firmado por el estudio.
- URL canónicas, Open Graph, `sitemap.xml` con las 12 URL, `robots.txt`, `manifest.webmanifest` e iconos.
- Verificación opcional por etiqueta: `GOOGLE_SITE_VERIFICATION` y `BING_SITE_VERIFICATION` (ver `.env.example`).

«Ragdoll» también es una raza de gato, así que la marca compite con muchos resultados. Lo que más ayuda, fuera del código:

1. **Google Search Console**: verificar el dominio, enviar el sitemap y pedir la indexación (pasos abajo).
2. **Perfil de Empresa de Google** (Google Business Profile): crea la ficha «Ragdoll · Estudio UX/UI» en Santo Domingo, categoría «Diseñador web» o «Consultor de experiencia de usuario», con la web `https://www.ragdollrd.com`, el teléfono y el horario. Es lo que más pesa en búsquedas con ciudad, como «ragdoll santo domingo».
3. **Enlaces hacia la web** con el mismo nombre: biografía de Instagram, LinkedIn de la empresa y de Rosaly, Behance o Dribbble, Clutch, el enlace «About» del repositorio de GitHub y los sitios de los clientes publicados.
4. **Bing Webmaster Tools**: importa la propiedad desde Search Console y envía el mismo sitemap.

## Google Search Console

1. Entra en [Search Console](https://search.google.com/search-console) y añade una propiedad de **Dominio** (`ragdollrd.com`). Verifícala con el registro TXT que te da Google en tu proveedor de DNS. Si prefieres una propiedad de **Prefijo de URL**, usa la etiqueta HTML y pon su valor en `GOOGLE_SITE_VERIFICATION` en Vercel.
2. Envía el sitemap desde **Indexación → Sitemaps**: escribe `sitemap.xml` y pulsa **Enviar**. Contiene solo las 12 URL canónicas.
3. Solicita la indexación del inicio desde **Inspección de URLs**:
   1. Pega `https://www.ragdollrd.com/` en la barra superior.
   2. Pulsa **Probar URL publicada** y confirma que dice que la URL está disponible para Google.
   3. Pulsa **Solicitar indexación**.
   4. Repite el proceso con las páginas de caso más importantes si quieres acelerar su indexación.
4. Revisa en unos días los informes **Páginas** y **Mejoras**. En **Mejoras** aparecen las rutas de navegación (`BreadcrumbList`) de los casos.
5. Prueba los datos estructurados en la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results) y en el [validador de Schema.org](https://validator.schema.org/).

## Estructura

- `src/app/`: layout raíz (`lang="es-DO"`, fuentes, telón y botón para volver arriba), inicio, rutas `caso/[slug]` y `lab/[slug]`, `sitemap.ts`, `robots.ts`, `manifest.ts`, iconos y página 404.
- `src/components/`: cabecera, pies, tarjetas, marcos de dispositivo, galería, plantilla de detalle y `Effects` (efectos con JavaScript).
- `src/content/`: textos e imágenes extraídos del HTML original. `details.ts` contiene las 11 vistas de detalle con su tipo: `publicado`, `conceptual` o `laboratorio`. `seo.ts` contiene los títulos y las descripciones.
- `public/img/`: las 54 imágenes base64 del original, ya como archivos. Las imágenes repetidas comparten archivo. `public/ragdoll.svg` es el logo y la mascota.
- `src/assets/fonts/`: archivos TTF de Amatic SC, Outfit y Space Mono (licencia OFL). Solo los usa `npm run brand-images`. La web carga las fuentes con `next/font`.

El contenido principal se ve sin JavaScript. Las animaciones de aparición y el telón solo se activan con JavaScript, y no se aplican si el sistema tiene activado `prefers-reduced-motion`.
