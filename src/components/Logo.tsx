import Image from "next/image";

/** Logo y mascota de Ragdoll: el SVG que el original asignaba a los img[data-logo]. Proporción 1170 × 830. */
export function Logo({ alt = "", className, eager }: { alt?: string; className?: string; eager?: boolean }) {
  return (
    <Image
      src="/ragdoll.svg"
      width={1170}
      height={830}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
