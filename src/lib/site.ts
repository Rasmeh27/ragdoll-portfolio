/**
 * Configuración del sitio a partir de variables de entorno (se leen en el build).
 *
 * SITE_URL  Dominio canónico de producción, sin barra final. Ej.: https://ragdollrd.com
 *           Si no está definido en Vercel, se usa el dominio de producción del proyecto
 *           (VERCEL_PROJECT_PRODUCTION_URL, p. ej. ragdoll.vercel.app).
 * SITE_ENV  "production" para permitir la indexación. Cualquier otro valor (o ausente)
 *           genera una vista previa con noindex y robots.txt que bloquea todo.
 *           También se acepta VERCEL_ENV=production o CONTEXT=production (Netlify).
 */
const FALLBACK_URL = "http://localhost:3000";

const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

const configuredUrl = process.env.SITE_URL || vercelProductionUrl;

export const SITE_URL = (configuredUrl || FALLBACK_URL).replace(/\/+$/, "");

const deployEnv = process.env.SITE_ENV || process.env.VERCEL_ENV || process.env.CONTEXT || "preview";

/** Solo se indexa un build de producción con un dominio real. */
export const IS_INDEXABLE = deployEnv === "production" && Boolean(configuredUrl);

export const SITE_NAME = "Ragdoll";

/**
 * Cómo busca la gente el estudio. Se usa en los datos estructurados (alternateName)
 * para que Google asocie esas búsquedas con la marca y muestre «Ragdoll» como nombre del sitio.
 */
export const BRAND_ALTERNATE_NAMES = [
  "Ragdoll Estudio UX/UI",
  "Ragdoll Estudio",
  "Ragdoll UX/UI",
  "Ragdoll Santo Domingo",
  "Ragdoll RD",
];

/** Descripción por defecto: marca, servicio y ciudad en la primera frase. */
export const SITE_DESCRIPTION =
  "Ragdoll es un estudio de diseño UX/UI en Santo Domingo, República Dominicana. Investigamos, prototipamos y probamos con personas reales antes de escribir código.";

/** Códigos de verificación de Google Search Console y Bing Webmaster Tools (opcionales). */
export const SITE_VERIFICATION = {
  google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  bing: process.env.BING_SITE_VERIFICATION || undefined,
};
export const LOCALE = "es_DO";

export const absoluteUrl = (path = "/") => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

export const CONTACT = {
  email: "rosalylebron@ragdollrd.com",
  phoneDisplay: "(849) 495-2308",
  phoneHref: "tel:+18494952308",
  instagram: "https://www.instagram.com/rosaly.angelina",
  calendar: "https://calendar-cadence-cove.lovable.app/rosaly",
  whatsappDiagnostico:
    "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20quiero%20agendar%20un%20diagn%C3%B3stico%20UX",
  whatsappContinuo: "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20me%20interesa%20Ragdoll%20Continuo",
} as const;
