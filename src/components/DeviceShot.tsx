import type { Shot } from "@/content/types";
import { Img } from "./Img";

/** Pantalla en marco de teléfono o de ventana de escritorio, con su pie de foto. */
export function DeviceShot({ shot, eager }: { shot: Shot; eager?: boolean }) {
  const phone = shot.kind === "phone";
  return (
    <figure className={`shot shot--${shot.kind}`}>
      <div className={`frame frame--${shot.kind}`}>
        {phone ? null : (
          <div className="window-bar" aria-hidden="true">
            <span style={{ background: "#F46A1F" }} />
            <span style={{ background: "#F5C518" }} />
            <span style={{ background: "#CFC9BC" }} />
          </div>
        )}
        <Img
          image={shot.image}
          eager={eager}
          sizes={phone ? "(max-width: 760px) 74vw, 260px" : "(max-width: 760px) 90vw, 760px"}
        />
      </div>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
