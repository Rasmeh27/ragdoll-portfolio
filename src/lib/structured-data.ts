import type { DetailPage } from "@/content/types";
import { absoluteUrl, BRAND_ALTERNATE_NAMES, CONTACT, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

/**
 * Datos estructurados (schema.org, JSON-LD). Solo usan datos que constan en el sitio,
 * más los nombres con los que la gente busca el estudio (BRAND_ALTERNATE_NAMES).
 */
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PHONE = "+1-849-495-2308";

/** El estudio: organización y servicio profesional con sede en Santo Domingo. */
const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: BRAND_ALTERNATE_NAMES,
  legalName: "RAGDOLL, E.I.R.L.",
  description: SITE_DESCRIPTION,
  slogan: "Diseñamos productos digitales que la gente entiende a la primera.",
  url: absoluteUrl("/"),
  logo: { "@type": "ImageObject", url: absoluteUrl("/ragdoll.svg"), width: 1170, height: 830 },
  image: absoluteUrl("/opengraph-image.png"),
  email: CONTACT.email,
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santo Domingo",
    addressCountry: "DO",
  },
  areaServed: [
    { "@type": "City", name: "Santo Domingo" },
    { "@type": "Country", name: "República Dominicana" },
    { "@type": "Country", name: "Estados Unidos" },
  ],
  knowsAbout: [
    "Diseño UX/UI",
    "Experiencia de usuario (UX)",
    "Diseño de interfaces (UI)",
    "Investigación de usuarios",
    "Prototipado",
    "Pruebas de usabilidad",
    "Design systems",
    "Diseño de productos digitales",
  ],
  founder: {
    "@type": "Person",
    name: "Rosaly Lebrón",
    jobTitle: "Ingeniera en Sistemas y gerente de productos digitales",
    sameAs: [CONTACT.instagram],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: PHONE,
    email: CONTACT.email,
    areaServed: ["DO", "US"],
    availableLanguage: ["es"],
  },
  sameAs: [CONTACT.instagram],
};

/** El sitio web: el nombre y los alternativos son los que Google usa como «nombre del sitio». */
const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absoluteUrl("/"),
  name: SITE_NAME,
  alternateName: BRAND_ALTERNATE_NAMES,
  description: SITE_DESCRIPTION,
  inLanguage: "es-DO",
  publisher: { "@id": ORG_ID },
};

export function homeJsonLd(title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl("/")}#webpage`,
        url: absoluteUrl("/"),
        name: title,
        description,
        inLanguage: "es-DO",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: absoluteUrl("/opengraph-image.png"),
      },
    ],
  };
}

/** Caso o prototipo: la página, su ruta de navegación y el trabajo, firmado por el estudio. */
export function detailJsonLd(page: DetailPage, seo: { title: string; description: string }) {
  const url = absoluteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${seo.title} | ${SITE_NAME}`,
        description: seo.description,
        inLanguage: "es-DO",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#work` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: seo.title },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: seo.title,
        description: seo.description,
        url,
        inLanguage: "es-DO",
        genre: page.section === "caso" ? "Caso de estudio UX/UI" : "Prototipo de laboratorio UX/UI",
        creator: { "@id": ORG_ID },
      },
    ],
  };
}
