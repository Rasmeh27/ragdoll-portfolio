import { Fragment, type CSSProperties } from "react";

/** H1 con entrada palabra por palabra (solo CSS). El texto completo queda en aria-label y en el HTML inicial. */
export function AnimatedTitle({ text, className, id }: { text: string; className: string; id?: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <h1 id={id} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="w" aria-hidden="true" style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
