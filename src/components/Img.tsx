import Image from "next/image";
import { IMAGES } from "@/content/images";
import type { ImageRef } from "@/content/types";

type Props = {
  image: ImageRef;
  className?: string;
  /** Imágenes del primer pantallazo: se cargan sin diferir y con prioridad alta. */
  eager?: boolean;
  sizes?: string;
};

/** Imagen extraída del original. width/height reales evitan saltos de diseño; las de abajo se cargan en diferido. */
export function Img({ image, className, eager, sizes }: Props) {
  const asset = IMAGES[image.key];
  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={image.alt}
      className={className}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
