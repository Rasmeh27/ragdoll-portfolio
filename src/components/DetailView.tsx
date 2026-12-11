import type { DetailPage } from "@/content/types";
import { AnimatedTitle } from "./AnimatedTitle";
import { DeviceShot } from "./DeviceShot";
import { DetailFooter } from "./Footers";
import { Gallery } from "./Gallery";
import { SiteHeader } from "./SiteHeader";
import { SmartLink } from "./SmartLink";

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F5C518"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function BlockHead({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div className="block-head">
      <span className="eyebrow eyebrow--orange">{eyebrow}</span>
      <h2 id={id} className="detail-h2">
        {title}
      </h2>
    </div>
  );
}

/**
 * Plantilla de caso y de prototipo. La diferencia entre publicado, rediseño conceptual y laboratorio
 * sale de los datos: aviso con borde punteado, flujo numerado en lugar de decisiones, enlaces del héroe.
 */
export function DetailView({ page }: { page: DetailPage }) {
  const { challenge, work, details, screens, results } = page;
  return (
    <div className="page" data-status={page.status}>
      <SiteHeader variant="detail" />
      <main id="contenido">
        <section aria-labelledby={`t-${page.key}`} className="detail-hero">
          <div className="container detail-hero-inner">
            <SmartLink href="/#proyectos" className="back-link">
              ← Todos los proyectos
            </SmartLink>
            <div className="detail-hero-row">
              <div className="detail-hero-copy">
                <span className="eyebrow eyebrow--yellow">{page.eyebrow}</span>
                <AnimatedTitle id={`t-${page.key}`} className="detail-title" text={page.title} />
                <p className="detail-lead">{page.lead}</p>
                <div className="btn-row">
                  {page.heroLinks.map((link) => (
                    <SmartLink
                      key={link.href}
                      href={link.href}
                      className={`btn btn--lg ${link.variant === "primary" ? "btn--yellow" : "btn--ghost"}`}
                    >
                      {link.label}
                    </SmartLink>
                  ))}
                </div>
              </div>
              <div className="detail-hero-art">
                <div className={`hero-shot hero-shot--${page.heroShot.kind}`}>
                  <DeviceShot shot={page.heroShot} eager />
                </div>
              </div>
            </div>
            <div className="facts">
              {page.facts.map((f) => (
                <div key={f.label} className="fact">
                  <span className="meta">{f.label}</span>
                  <span className="fact-value">{f.value}</span>
                </div>
              ))}
            </div>
            {page.notice ? (
              <p className="notice">
                <InfoIcon />
                <span>
                  <strong>{page.notice.strong}</strong> {page.notice.text}
                </span>
              </p>
            ) : null}
          </div>
        </section>

        <section aria-label="El reto y lo que hicimos" className="container story">
          <div className="story-row">
            <div className="story-col">
              <span className="eyebrow eyebrow--orange">{challenge.eyebrow}</span>
              <h2 id={challenge.id} className="detail-h2">
                {challenge.title}
              </h2>
              {challenge.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="story-col">
              <span className="eyebrow eyebrow--orange">{work.eyebrow}</span>
              <h2 id={work.id} className="detail-h2">
                {work.title}
              </h2>
              <ul className="bullets">
                {work.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" className="sparkle">
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby={details.id} className="container decisions">
          <BlockHead id={details.id} eyebrow={details.eyebrow} title={details.title} />
          {details.kind === "flow" ? (
            <ol className="tile-list">
              {details.items.map((item) => (
                <li key={item.title} className="tile tile--step panel">
                  <span className="step-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="tile-list">
              {details.items.map((item) => (
                <li key={item.title} className="tile panel">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby={screens.id} className="screens">
          <div className="container screens-inner">
            <div className="screens-head">
              <div className="title-group">
                <span className="eyebrow eyebrow--orange">{screens.eyebrow}</span>
                <h2 id={screens.id} className="detail-h2">
                  {screens.title}
                </h2>
              </div>
              <span className="screens-badge">
                <span aria-hidden="true" className="dot" />
                {screens.badge}
              </span>
              <span className="swipe-hint">
                Desliza para ver más <span aria-hidden="true">→</span>
              </span>
            </div>
            <Gallery shots={screens.shots} />
          </div>
        </section>

        {results ? (
          <section aria-labelledby={results.id} className="container results">
            <BlockHead id={results.id} eyebrow={results.eyebrow} title={results.title} />
            <div className="stats">
              {results.stats.map((s) => (
                <div key={s.label} className="stat panel">
                  <span className="stat-value shine count">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
            {results.paragraphs.map((p) => (
              <p key={p} className="results-text">
                {p}
              </p>
            ))}
            <p className="results-source">{results.source}</p>
          </section>
        ) : null}

        <section aria-label="Siguiente paso" className="container next-step">
          <div className="cta-box">
            <div className="cta-copy">
              <span className="eyebrow">¿Tienes un reto parecido?</span>
              <h2 className="detail-h2">Hablemos 30 minutos</h2>
              <p>Revisamos tu producto contigo y te decimos qué cambiaríamos primero. Sin compromiso.</p>
            </div>
            <div className="cta-actions">
              <SmartLink href={page.contact.calendar} className="btn btn--lg btn--dark">
                Agenda la reunión
              </SmartLink>
              <SmartLink href={page.contact.whatsapp} className="btn btn--lg btn--outline-dark">
                Escríbenos por WhatsApp
              </SmartLink>
            </div>
          </div>
          <SmartLink href={page.next.path} className="next-card card">
            <span className="next-card-text">
              <span className="eyebrow eyebrow--muted">Siguiente proyecto</span>
              <span className="next-card-name">{page.next.name}</span>
            </span>
            <span aria-hidden="true" className="next-card-arrow">
              →
            </span>
          </SmartLink>
        </section>
      </main>
      <DetailFooter />
    </div>
  );
}
