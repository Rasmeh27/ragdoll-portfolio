import type { Metadata } from "next";
import { DetailFooter } from "@/components/Footers";
import { SiteHeader } from "@/components/SiteHeader";
import { SmartLink } from "@/components/SmartLink";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="page">
      <SiteHeader variant="detail" />
      <main id="contenido" className="container detail-hero-inner" style={{ minHeight: "50vh" }}>
        <span className="eyebrow eyebrow--yellow">Error 404</span>
        <h1 className="detail-title">Esta página no existe</h1>
        <p className="detail-lead">Puede que el enlace esté roto o que la página haya cambiado de lugar.</p>
        <div className="btn-row">
          <SmartLink href="/" className="btn btn--lg btn--yellow">
            Volver al inicio
          </SmartLink>
          <SmartLink href="/#proyectos" className="btn btn--lg btn--ghost">
            Ver proyectos
          </SmartLink>
        </div>
      </main>
      <DetailFooter />
    </div>
  );
}
