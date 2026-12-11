// Genera las imágenes de marca estáticas (Open Graph 1200×630 e icono Apple 180×180)
// con las fuentes y el logo originales. Uso: npm run brand-images
// Se guardan como PNG estáticos (public/opengraph-image.png y src/app/apple-icon.png).
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const root = process.cwd();
const font = (f) => readFile(join(root, "src/assets/fonts", f));
const [amatic, outfit, mono, logo] = await Promise.all([
  font("AmaticSC-Bold.ttf"),
  font("Outfit-Medium.ttf"),
  font("SpaceMono-Regular.ttf"),
  readFile(join(root, "public/ragdoll.svg"), "base64"),
]);
const logoSrc = `data:image/svg+xml;base64,${logo}`;
const fonts = [
  { name: "Amatic SC", data: amatic, weight: 700, style: "normal" },
  { name: "Outfit", data: outfit, weight: 500, style: "normal" },
  { name: "Space Mono", data: mono, weight: 400, style: "normal" },
];

const og = h(
  "div",
  {
    style: {
      width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 56, padding: "0 80px",
      background: "#0B0B12", color: "#F5F0E6", fontFamily: "Outfit",
    },
  },
  h(
    "div",
    { style: { display: "flex", flexDirection: "column", gap: 22, flex: 1 } },
    h("div", { style: { fontFamily: "Space Mono", fontSize: 20, letterSpacing: 2, color: "#F5C518" } }, "ESTUDIO DE DISEÑO UX/UI · SANTO DOMINGO, RD"),
    h("div", { style: { fontFamily: "Amatic SC", fontSize: 96, lineHeight: 0.95 } }, "Diseñamos productos digitales que la gente entiende a la primera."),
    h("div", { style: { fontFamily: "Amatic SC", fontSize: 64, color: "#F5C518", marginTop: 8 } }, "Ragdoll"),
  ),
  h(
    "div",
    { style: { display: "flex", alignItems: "center", justifyContent: "center", width: 380, height: 380, borderRadius: 48, background: "#F5C518" } },
    h("img", { src: logoSrc, width: 320, height: 227, alt: "" }),
  ),
);

const icon = h(
  "div",
  { style: { width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F5C518" } },
  h("img", { src: logoSrc, width: 150, height: 106, alt: "" }),
);

const render = async (el, size, file, opts = {}) => {
  const res = new ImageResponse(el, { ...size, ...opts });
  await writeFile(join(root, file), Buffer.from(await res.arrayBuffer()));
  console.log("✓", file);
};
await render(og, { width: 1200, height: 630 }, "public/opengraph-image.png", { fonts });
await render(icon, { width: 180, height: 180 }, "src/app/apple-icon.png");
