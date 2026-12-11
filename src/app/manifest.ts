import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ragdoll · Estudio UX/UI en Santo Domingo",
    short_name: "Ragdoll",
    description: SITE_DESCRIPTION,
    lang: "es-DO",
    start_url: "/",
    display: "browser",
    background_color: "#0B0B12",
    theme_color: "#0B0B12",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
