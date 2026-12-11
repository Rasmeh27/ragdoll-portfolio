import type { Shot } from "@/content/types";
import { DeviceShot } from "./DeviceShot";

/** Galería de pantallas: en escritorio se reparte en filas; en móvil se desliza en horizontal con scroll-snap. */
export function Gallery({ shots }: { shots: Shot[] }) {
  return (
    <div className="gallery">
      {shots.map((shot) => (
        <DeviceShot key={shot.image.key + shot.caption} shot={shot} />
      ))}
    </div>
  );
}
