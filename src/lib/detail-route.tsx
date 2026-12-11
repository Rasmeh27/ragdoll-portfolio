import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailView } from "@/components/DetailView";
import { JsonLd } from "@/components/JsonLd";
import { detailsIn, findDetail } from "@/content/details-index";
import { DETAIL_SEO } from "@/content/seo";
import type { DetailPage } from "@/content/types";
import { pageMetadata } from "./seo";
import { detailJsonLd } from "./structured-data";

type Section = DetailPage["section"];
type Props = { params: Promise<{ slug: string }> };

/** Rutas, metadatos y página de /caso/[slug] y /lab/[slug], generados en el build. */
export function detailRoute(section: Section) {
  return {
    generateStaticParams: () => detailsIn(section).map((d) => ({ slug: d.slug })),
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const { slug } = await params;
      const seo = DETAIL_SEO[`${section}/${slug}`];
      if (!seo) return {};
      return pageMetadata({ ...seo, path: `/${section}/${slug}` });
    },
    async Page({ params }: Props) {
      const { slug } = await params;
      const page = findDetail(section, slug);
      const seo = DETAIL_SEO[`${section}/${slug}`];
      if (!page || !seo) notFound();
      return (
        <>
          <JsonLd data={detailJsonLd(page, seo)} />
          <DetailView page={page} />
        </>
      );
    },
  };
}
