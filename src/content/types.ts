import type { ImageKey } from "./images";

export type ImageAsset = { src: string; width: number; height: number };

export type ImageRef = { key: ImageKey; alt: string };

/** Pantalla dentro de un marco de dispositivo: teléfono o ventana de escritorio. */
export type Shot = { kind: "phone" | "desktop"; image: ImageRef; caption: string };

export type LinkItem = { label: string; href: string };

/**
 * publicado: proyecto propio o de cliente que está en línea.
 * conceptual: rediseño propio de Ragdoll, sin participación de la marca.
 * laboratorio: prototipo con datos ficticios.
 */
export type DetailStatus = "publicado" | "conceptual" | "laboratorio";

export type DetailPage = {
  slug: string;
  section: "caso" | "lab";
  path: string;
  status: DetailStatus;
  /** Identificador del original (t-<key>), usado en ids y campañas. */
  key: string;
  docTitle: string;
  eyebrow: string;
  title: string;
  lead: string;
  heroLinks: (LinkItem & { variant: "primary" | "secondary" })[];
  heroShot: Shot;
  facts: { label: string; value: string }[];
  notice?: { strong: string; text: string };
  challenge: { id: string; eyebrow: string; title: string; paragraphs: string[] };
  work: { id: string; eyebrow: string; title: string; items: string[] };
  details: {
    id: string;
    eyebrow: string;
    title: string;
    kind: "decisions" | "flow";
    items: { number?: string; title: string; text: string }[];
  };
  screens: { id: string; eyebrow: string; title: string; badge: string; shots: Shot[] };
  results?: {
    id: string;
    eyebrow: string;
    title: string;
    stats: { value: string; label: string }[];
    paragraphs: string[];
    source: string;
  };
  contact: { calendar: string; whatsapp: string };
  next: { path: string; name: string };
};
