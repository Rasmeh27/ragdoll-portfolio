import { CONTACT } from "@/lib/site";
import { Logo } from "./Logo";
import { SmartLink } from "./SmartLink";

/** Cabecera fija. En el inicio enlaza a las secciones de la página; en los detalles, a /#seccion y a la agenda. */
export function SiteHeader({ variant }: { variant: "home" | "detail" }) {
  const home = variant === "home";
  const links = home
    ? [
        ["#proyectos", "Proyectos"],
        ["#laboratorio", "Laboratorio"],
        ["#servicios", "Servicios"],
        ["#proceso", "Cómo trabajamos"],
        ["#nosotros", "Nosotros"],
      ]
    : [
        ["/#proyectos", "Proyectos"],
        ["/#laboratorio", "Laboratorio"],
        ["/#servicios", "Servicios"],
      ];
  return (
    <header className="site-header">
      <nav aria-label="Principal" className="site-nav">
        <SmartLink href={home ? "#inicio" : "/"} className="brand">
          <Logo alt="Logo de Ragdoll" eager />
          <span>Ragdoll</span>
        </SmartLink>
        <div className="nav-links">
          {links.map(([href, label]) => (
            <SmartLink key={href} href={href} className="nav-link">
              {label}
            </SmartLink>
          ))}
          {home ? (
            <SmartLink href={CONTACT.whatsappDiagnostico} className="btn btn--sm btn--yellow">
              Agenda un diagnóstico
            </SmartLink>
          ) : (
            <SmartLink href={CONTACT.calendar} className="btn btn--sm btn--yellow">
              Agenda 30 minutos
            </SmartLink>
          )}
        </div>
      </nav>
    </header>
  );
}
