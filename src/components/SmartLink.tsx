import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * Enlace único para todo el sitio:
 * - rutas internas ("/caso/…", "/#proyectos") → next/link, con href real en el HTML;
 * - enlaces externos (http) → pestaña nueva con rel="noopener", como hacía el script original;
 * - anclas, mailto: y tel: → <a> normal.
 */
export function SmartLink({ href, children, ...rest }: Props) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
