import type { Metadata, Viewport } from "next";
import { Amatic_SC, Outfit, Space_Mono } from "next/font/google";
import { Effects } from "@/components/Effects";
import { OG_IMAGE } from "@/lib/seo";
import { IS_INDEXABLE, LOCALE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SITE_VERIFICATION } from "@/lib/site";
import "./globals.css";

const amatic = Amatic_SC({ weight: "700", subsets: ["latin"], display: "swap", variable: "--font-amatic" });
const outfit = Outfit({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], display: "swap", variable: "--font-outfit" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-space-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: "Ragdoll | Estudio UX/UI en Santo Domingo", template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: ["Ragdoll", "Ragdoll estudio", "Ragdoll UX/UI", "estudio UX/UI", "diseño UX/UI", "Santo Domingo", "República Dominicana"],
  authors: [{ name: SITE_NAME, url: "/" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Diseño UX/UI",
  // Las vistas previas no se indexan; solo el build con SITE_ENV=production y SITE_URL.
  robots: IS_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: LOCALE, siteName: SITE_NAME, images: [OG_IMAGE] },
  verification: {
    google: SITE_VERIFICATION.google,
    other: SITE_VERIFICATION.bing ? { "msvalidate.01": SITE_VERIFICATION.bing } : undefined,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#0B0B12", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-DO" className={`${amatic.variable} ${outfit.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar: activa el telón de entrada. Sin JS no se tapa nada. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <div id="progress" aria-hidden="true" />
        <div id="glow" aria-hidden="true" />
        <div id="curtain" className="intro" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorativo, fuera del flujo */}
          <img src="/ragdoll.svg" alt="" width={150} height={106} />
          <span>Ragdoll</span>
        </div>
        {children}
        <button id="toTop" type="button" aria-label="Volver arriba">
          ↑
        </button>
        <Effects />
      </body>
    </html>
  );
}
