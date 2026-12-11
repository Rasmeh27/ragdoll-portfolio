import type { LabCard as LabCardData, ProjectCard as ProjectCardData } from "@/content/home";
import { Img } from "./Img";
import { SmartLink } from "./SmartLink";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <article className="project-card panel card">
      <div className={`project-media${project.phone ? " project-media--phone" : ""}`}>
        <Img image={project.image} sizes={project.phone ? "120px" : "(max-width: 760px) 100vw, 400px"} />
      </div>
      <div className="project-body">
        <span className="meta">{project.meta}</span>
        <h3>{project.name}</h3>
        <p>{project.text}</p>
        <div className="project-links">
          <SmartLink href={project.path}>Ver caso →</SmartLink>
          <SmartLink href={project.external.href}>{project.external.label}</SmartLink>
        </div>
      </div>
    </article>
  );
}

export function LabCard({ item }: { item: LabCardData }) {
  return (
    <article className="lab-card panel card">
      <Img image={item.image} sizes="(max-width: 760px) 100vw, 590px" />
      <div className="lab-body">
        <h3>{item.name}</h3>
        <p>{item.text}</p>
        <SmartLink href={item.path} className="text-link">
          Ver el prototipo →
        </SmartLink>
      </div>
    </article>
  );
}

type Pill = { label: string; color: string };

/** Encabezado de capítulo del inicio: número, título y, si lo hay, resumen con etiquetas. */
export function ChapterHead({
  chapter,
  title,
  id,
  intro,
  pills,
}: {
  chapter: string;
  title: string;
  id: string;
  intro?: React.ReactNode;
  pills?: Pill[];
}) {
  return (
    <div className={`chapter-head${intro ? "" : " chapter-head--plain"}`}>
      <div className="title-group">
        <span className="eyebrow eyebrow--orange">{chapter}</span>
        <h2 id={id} className="chapter-title">
          {title}
        </h2>
      </div>
      {intro ? (
        <div className="chapter-intro">
          <p>{intro}</p>
          {pills ? (
            <ul aria-label="Resumen" className="pills">
              {pills.map((p) => (
                <li key={p.label}>
                  <span aria-hidden="true" className="dot" style={{ background: p.color }} />
                  {p.label}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
