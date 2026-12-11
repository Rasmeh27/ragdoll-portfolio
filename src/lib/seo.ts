import type { Metadata } from "next";
import { absoluteUrl, LOCALE, SITE_NAME } from "./site";

type PageSeo = { title: string; description: string; path: string; absoluteTitle?: boolean };

/** Imagen de vista previa de la marca (generada con npm run brand-images). */
export const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Ragdoll, estudio de diseño UX/UI en Santo Domingo: la mascota de trapo junto al lema del estudio",
  type: "image/png",
};

/**
 * Metadatos completos por página. openGraph y twitter se declaran enteros (imagen incluida)
 * porque Next fusiona los metadatos de forma superficial y una página los reemplazaría.
 */
export function pageMetadata({ title, description, path, absoluteTitle }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      locale: LOCALE,
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE] },
  };
}
