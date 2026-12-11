import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática: un archivo HTML por ruta en out/.
  output: "export",
  // Sin servidor de Next no hay optimizador de imágenes: se sirven los archivos de public/ tal cual.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
