import type { CSSProperties } from "react";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { ChapterHead, LabCard, ProjectCard } from "@/components/Cards";
import { HomeFooter } from "@/components/Footers";
import { Img } from "@/components/Img";
import { Logo } from "@/components/Logo";
import { SiteHeader } from "@/components/SiteHeader";
import { SmartLink } from "@/components/SmartLink";
import { INDUSTRIES, LAB, PROCESS, PROJECTS, SERVICES, VALUES } from "@/content/home";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, CONTACT, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Ragdoll | Estudio UX/UI en Santo Domingo",
  absoluteTitle: true,
  description:
    "Estudio de diseño UX/UI en Santo Domingo. Investigamos, prototipamos y probamos con personas reales antes de escribir código, para banca, fintech, comercios y software.",
  path: "/",
});

const SPARKS: { style: CSSProperties; size: number; fill: string; opacity: number }[] = [
  { style: { top: 70, left: "6%" }, size: 26, fill: "#F5C518", opacity: 0.8 },
  { style: { top: 420, left: "44%" }, size: 14, fill: "#F5F0E6", opacity: 0.5 },
  { style: { top: 110, right: "8%" }, size: 18, fill: "#F46A1F", opacity: 0.9 },
  { style: { bottom: 90, right: "34%" }, size: 12, fill: "#F5C518", opacity: 0.7 },
];

/** Datos de la organización que constan en el sitio original. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Ragdoll",
  legalName: "RAGDOLL, E.I.R.L.",
  description:
    "Estudio de diseño UX/UI en Santo Domingo. Investigamos, prototipamos y probamos con personas reales antes de que se escriba una línea de código.",
  url: absoluteUrl("/"),
  logo: absoluteUrl("/ragdoll.svg"),
  image: absoluteUrl("/opengraph-image.png"),
  email: CONTACT.email,
  telephone: "+1-849-495-2308",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santo Domingo",
    addressCountry: "DO",
  },
  areaServed: ["DO", "US"],
  knowsAbout: ["Diseño UX/UI", "Investigación de usuarios", "Prototipado", "Design systems"],
  founder: {
    "@type": "Person",
    name: "Rosaly Lebrón",
    jobTitle: "Ingeniera en Sistemas y gerente de productos digitales",
    sameAs: [CONTACT.instagram],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+1-849-495-2308",
    email: CONTACT.email,
    availableLanguage: ["es"],
  },
  sameAs: [CONTACT.instagram],
};

function IndustryItems({ hidden }: { hidden?: boolean }) {
  return (
    <>
      {INDUSTRIES.map((name, i) => (
        <span key={name} style={{ display: "contents" }}>
          {i > 0 ? (
            <span aria-hidden="true" className="industry-sep">
              ✦
            </span>
          ) : null}
          <span className="industry" aria-hidden={hidden || undefined}>
            {name}
          </span>
        </span>
      ))}
    </>
  );
}

export default function HomePage() {
  return (
    <div className="page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader variant="home" />
      <main id="contenido">
        {/* PORTADA */}
        <section id="inicio" className="hero">
          {SPARKS.map((s, i) => (
            <svg
              key={i}
              aria-hidden="true"
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              className="hero-spark spark"
              style={{ ...s.style, "--sd": `${i * 0.7}s` } as CSSProperties}
            >
              <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill={s.fill} opacity={s.opacity} />
            </svg>
          ))}
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow eyebrow--yellow">Estudio de diseño UX/UI · Santo Domingo, RD</span>
              <AnimatedTitle className="hero-title" text="Diseñamos productos digitales que la gente entiende a la primera." />
              <p className="hero-lead">
                Investigamos, prototipamos y probamos con personas reales antes de que se escriba una línea de código. Para
                bancos, fintech, comercios y empresas de software del Caribe y EE. UU. Construimos con socios técnicos de
                confianza.
              </p>
              <div className="btn-row">
                <SmartLink href={CONTACT.whatsappDiagnostico} className="btn btn--lg btn--yellow">
                  Agenda un diagnóstico UX
                </SmartLink>
                <a href="#proyectos" className="btn btn--lg btn--ghost">
                  Ver proyectos
                </a>
              </div>
            </div>
            <div className="hero-art">
              <Logo alt="Mascota de Ragdoll: muñeca de trapo con botones por ojos" className="mascot float" eager />
              <figure className="hero-quote">
                <blockquote>“El fracaso de un producto rara vez es técnico. Casi siempre es humano.”</blockquote>
                <figcaption>— Rosaly Lebrón</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* INDUSTRIAS */}
        <section aria-label="Industrias" className="industries">
          <div className="container industries-inner">
            <span className="eyebrow eyebrow--muted">Diseñamos para</span>
            {/* Lista fija para movimiento reducido; marquesina animada en el resto de casos. */}
            <div className="industries-static">
              <IndustryItems />
            </div>
            <div className="marquee">
              <div className="marquee-track">
                <IndustryItems />
                <span aria-hidden="true" className="industry-sep">
                  ✦
                </span>
                <span aria-hidden="true" style={{ display: "contents" }}>
                  <IndustryItems hidden />
                </span>
                <span aria-hidden="true" className="industry-sep">
                  ✦
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CASO DESTACADO */}
        <section aria-labelledby="caso-title" className="container featured">
          <div className="featured-card panel">
            <div className="featured-media">
              <Img
                image={{
                  key: "appagon/escritorio-inicio",
                  alt: "Pantalla de inicio de Appagón en escritorio: factura del mes, alerta de cobro alto y accesos a apagones y lecturas",
                }}
                sizes="(max-width: 760px) 100vw, 760px"
              />
            </div>
            <div className="featured-body">
              <span className="eyebrow eyebrow--yellow">Caso destacado · Producto propio</span>
              <h2 id="caso-title">Appagón</h2>
              <p>
                Una app móvil y web para que cualquier persona revise su factura de luz, registre apagones y presente un
                reclamo a su distribuidora en 6 pasos.
              </p>
              <ul className="check-list">
                {[
                  "Más de 90 pantallas entre móvil y escritorio",
                  "Estados vacíos, errores y avisos diseñados uno a uno",
                  "Librería de componentes propia",
                ].map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" className="sparkle">
                      ✦
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="featured-actions">
                <SmartLink href="/caso/appagon" className="btn btn--md btn--yellow">
                  Ver el caso completo
                </SmartLink>
                <SmartLink href="https://appagon.com.do" className="text-link">
                  Visitar appagon.com.do →
                </SmartLink>
              </div>
            </div>
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="proyectos" aria-labelledby="proy-title" className="container chapter">
          <ChapterHead
            chapter="Capítulo 1"
            title="Proyectos"
            id="proy-title"
            intro={
              <>
                Sitios, tiendas en línea y apps, <span>cada uno con su página y su proceso.</span>
              </>
            }
            pills={[
              { label: "1 propio", color: "#F5C518" },
              { label: "2 clientes", color: "#F46A1F" },
              { label: "4 conceptuales", color: "#CFC9BC" },
            ]}
          />
          <div className="project-grid">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.path} project={p} />
            ))}
          </div>
        </section>

        {/* LABORATORIO */}
        <section id="laboratorio" aria-labelledby="lab-title" className="container chapter">
          <ChapterHead
            chapter="Capítulo 2"
            title="Laboratorio"
            id="lab-title"
            intro={
              <>
                Problemas de todos los días en RD, <span>resueltos en un prototipo que se puede tocar.</span>
              </>
            }
            pills={[
              { label: "4 prototipos", color: "#F5C518" },
              { label: "Nacen en Instagram", color: "#F46A1F" },
              { label: "Datos ficticios", color: "#CFC9BC" },
            ]}
          />
          <div className="lab-grid">
            {LAB.map((item) => (
              <LabCard key={item.path} item={item} />
            ))}
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" aria-labelledby="serv-title" className="container chapter">
          <ChapterHead
            chapter="Capítulo 3"
            title="Servicios"
            id="serv-title"
            intro={
              <>
                Cotizamos por resultado, no por hora: <span>sabes cuánto y cuándo desde el día uno.</span>
              </>
            }
            pills={[
              { label: "Precio fijo", color: "#F5C518" },
              { label: "Fecha de entrega", color: "#F46A1F" },
              { label: "Sin cobro por hora", color: "#CFC9BC" },
            ]}
          />
          <div className="service-grid">
            {SERVICES.map((s) => (
              <article key={s.name} className={`service-card card${s.badge ? " service-card--featured" : ""}`}>
                {s.badge ? <span className="badge">{s.badge}</span> : null}
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <span className="price">{s.price}</span>
              </article>
            ))}
          </div>
          <article className="continuo card">
            <div className="continuo-copy">
              <span className="eyebrow">Suscripción mensual</span>
              <h3>Ragdoll Continuo</h3>
              <p>
                Tu equipo de diseño por una cuota fija al mes. Una solicitud activa a la vez, entregas cada 2 o 3 días
                hábiles. Pausa o cancela cuando quieras.
              </p>
            </div>
            <SmartLink href={CONTACT.whatsappContinuo} className="btn btn--lg btn--dark">
              Consultar disponibilidad
            </SmartLink>
          </article>
        </section>

        {/* CÓMO TRABAJAMOS */}
        <section id="proceso" aria-labelledby="proc-title" className="container chapter">
          <ChapterHead chapter="Capítulo 4" title="Cómo trabajamos" id="proc-title" />
          <ol className="process">
            {PROCESS.map((step) => (
              <li key={step.n}>
                <span className="step-number">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* NOSOTROS */}
        <section id="nosotros" aria-labelledby="nos-title" className="container chapter chapter--last">
          <div className="about">
            <div className="about-copy">
              <span className="eyebrow eyebrow--orange">Capítulo 5</span>
              <h2 id="nos-title" className="chapter-title">
                Hola, somos Ragdoll
              </h2>
              <p>
                Ragdoll lo dirige Rosaly Lebrón, ingeniera en Sistemas y gerente de productos digitales. Viene del diseño
                gráfico y hoy combina tecnología, UX/UI y mejora de procesos para crear productos que le hagan la vida más
                fácil a la gente.
              </p>
              <p>
                Lo visible es solo la superficie. Lo esencial es la estructura que lo sostiene: por eso investigamos,
                probamos e iteramos hasta que cada pieza encuentra su lugar.
              </p>
              <SmartLink href={CONTACT.instagram}>Sigue a Rosaly en Instagram · @rosaly.angelina →</SmartLink>
            </div>
            <div className="values">
              {VALUES.map((v) => (
                <div key={v.title} className="value panel">
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="cta-title" className="contact">
          <div className="container contact-inner">
            <Logo className="contact-logo" />
            <div className="contact-copy">
              <h2 id="cta-title">¿Tu app o tu sitio confunde a la gente?</h2>
              <p>
                Empieza con un diagnóstico UX de 2 semanas a precio fijo. Te decimos qué arreglar primero y cuánto cuesta.
              </p>
              <div className="btn-row">
                <SmartLink href={CONTACT.whatsappDiagnostico} className="btn btn--lg btn--dark">
                  Escríbenos por WhatsApp
                </SmartLink>
                <SmartLink href={`mailto:${CONTACT.email}`} className="btn btn--lg btn--outline-dark">
                  {CONTACT.email}
                </SmartLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
