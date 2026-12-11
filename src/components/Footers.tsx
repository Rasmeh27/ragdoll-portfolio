import { CONTACT } from "@/lib/site";
import { Logo } from "./Logo";
import { SmartLink } from "./SmartLink";

export function HomeFooter() {
  return (
    <footer className="container footer-row">
      <div className="footer-brand">
        <Logo />
        <span>RAGDOLL, E.I.R.L. · Santo Domingo, República Dominicana</span>
      </div>
      <div className="footer-links footer-links--muted">
        <SmartLink href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</SmartLink>
        <SmartLink href={CONTACT.instagram}>Instagram</SmartLink>
        <span>© 2026 Ragdoll</span>
      </div>
    </footer>
  );
}

export function DetailFooter() {
  return (
    <footer className="detail-footer">
      <div className="container footer-row">
        <span>© 2026 Ragdoll · Estudio de diseño UX/UI · Santo Domingo, RD</span>
        <div className="footer-links">
          <SmartLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</SmartLink>
          <SmartLink href={CONTACT.instagram}>Instagram</SmartLink>
        </div>
      </div>
    </footer>
  );
}
