import type { MetadataRoute } from "next";
import { ALL_DETAILS } from "@/content/details-index";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Solo las 12 URL canónicas: inicio, 7 casos y 4 prototipos. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...ALL_DETAILS.map((d) => ({
      url: absoluteUrl(d.path),
      changeFrequency: "yearly" as const,
      priority: d.section === "caso" ? 0.8 : 0.6,
    })),
  ];
}
