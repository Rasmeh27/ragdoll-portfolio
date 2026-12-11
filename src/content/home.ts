// Contenido del inicio, tomado de «Nueva web ragdoll (1).html».
import type { ImageRef } from "./types";

export type ProjectCard = {
  name: string;
  meta: string;
  text: string;
  path: string;
  image: ImageRef;
  /** Captura de app móvil: se muestra completa y centrada en lugar de recortada. */
  phone?: boolean;
  external: { label: string; href: string };
};

export const PROJECTS: ProjectCard[] = [
  {
    name: "GreenServices+",
    meta: "Sitio y tienda en línea · Cliente",
    text: "Tienda en línea, inmobiliaria y turismo en una sola plataforma, con un asesor por WhatsApp en cada servicio.",
    path: "/caso/greenservices",
    image: { key: "greenservices/inicio-de-greenservices-mensaje-principal", alt: "Inicio del sitio de GreenServices+" },
    external: { label: "Sitio en línea", href: "https://www.greenservicesrd.com/" },
  },
  {
    name: "NachOS Software & AI",
    meta: "Sitio web · Software e IA",
    text: "Sitio para una empresa de software y automatización, con un mensaje claro y un llamado a agendar diagnóstico.",
    path: "/caso/nachos",
    image: { key: "home/nachos-software-ai", alt: "Portada del sitio de NachOS Software & AI" },
    external: { label: "Sitio en línea", href: "https://www.nachossoftware.com/" },
  },
  {
    name: "Farmacia Carol",
    meta: "E-commerce · Rediseño conceptual",
    text: "Tienda en línea con búsqueda, categorías y el programa de lealtad a la vista desde el inicio.",
    path: "/caso/carol",
    image: { key: "home/farmacia-carol", alt: "Inicio de la tienda en línea de Farmacia Carol" },
    external: {
      label: "Prototipo en Figma",
      href: "https://www.figma.com/proto/CFOcXvPJBPD6nZGItf64m6/Sin-t%C3%ADtulo?page-id=0%3A1&node-id=3-2",
    },
  },
  {
    name: "Cuesta Libros",
    meta: "E-commerce · Rediseño conceptual",
    text: "Librería en línea pensada para descubrir títulos, ver los más vendidos y comprar en pocos toques.",
    path: "/caso/cuesta-libros",
    image: { key: "home/cuesta-libros", alt: "Inicio rediseñado de la librería en línea Cuesta Libros" },
    external: {
      label: "Prototipo en Figma",
      href: "https://www.figma.com/proto/CX1mg7xrleRnOujtdM3aZl/Sin-t%C3%ADtulo?page-id=0%3A1&node-id=1-3",
    },
  },
  {
    name: "La Sirena",
    meta: "App móvil · Rediseño conceptual",
    text: "Acceso, ofertas y compra en la app de un supermercado, con menos pasos para llegar al carrito.",
    path: "/caso/la-sirena",
    image: { key: "la-sirena/acceso", alt: "Pantalla de inicio de sesión de la app de Sirena" },
    phone: true,
    external: { label: "Prototipo en Figma", href: "https://www.figma.com/proto/pRpExX6EK1jwUatJYFs6GZ/Sirena?node-id=29-1367" },
  },
  {
    name: "Arca Petshop",
    meta: "App móvil · Rediseño conceptual",
    text: "Las mascotas en el centro: su estado, sus servicios y el hotel con precio por noche.",
    path: "/caso/arca",
    image: { key: "arca/acceso-con-la-marca-de", alt: "Pantalla de acceso de la app de Arca Petshop" },
    phone: true,
    external: { label: "Prototipo en Figma", href: "https://www.figma.com/proto/htHUD98hFSwZeMLFuW1umB/Arca?node-id=9-227" },
  },
];

export type LabCard = { name: string; text: string; path: string; image: ImageRef };

export const LAB: LabCard[] = [
  {
    name: "Factura de luz",
    text: "¿Tu factura cuadra con lo que marcó tu contador? Escanea, compara y reclama.",
    path: "/lab/factura-de-luz",
    image: { key: "home/factura-de-luz", alt: "Prototipo Factura de luz: escaneo del contador con la cámara" },
  },
  {
    name: "¿Ya Llegó?",
    text: "Mira si tu doctor ya llegó y cuál es tu turno real antes de salir de la casa.",
    path: "/lab/ya-llego",
    image: { key: "home/ya-llego", alt: "Prototipo ¿Ya Llegó?: cita médica y estado del doctor" },
  },
  {
    name: "Garantía en Mano",
    text: "Guarda la factura, entiende qué cubre la garantía y sabe a quién le toca, por escrito.",
    path: "/lab/garantia-en-mano",
    image: { key: "home/garantia-en-mano", alt: "Prototipo Garantía en Mano: factura guardada de una nevera y días de garantía" },
  },
  {
    name: "Mi Silla",
    text: "La agenda real del salón, el precio completo antes de ir y una hora con candado.",
    path: "/lab/mi-silla",
    image: { key: "home/mi-silla", alt: "Prototipo Mi Silla: agenda real del salón con horas libres y ocupadas" },
  },
];

export const SERVICES = [
  {
    name: "Diagnóstico UX",
    text: "Revisamos tu app o sitio, lo probamos con 5 usuarios y te entregamos las mejoras ordenadas por impacto.",
    price: "2 semanas · precio fijo",
    badge: "Empieza aquí",
  },
  {
    name: "Sprint de producto",
    text: "De la idea al prototipo probado: flujos, pantallas y una UI lista para que el equipo la construya.",
    price: "4–6 semanas · precio fijo",
  },
  {
    name: "Design system",
    text: "Componentes, colores y tipografía en Figma, documentados para que diseño y código hablen igual.",
    price: "6–8 semanas · precio fijo",
  },
  {
    name: "Diseño + construcción",
    text: "Sitios, tiendas en línea y apps listas para usar. Nosotros diseñamos y dirigimos; construimos con socios de desarrollo.",
    price: "Según alcance · precio fijo",
  },
];

export const PROCESS = [
  { n: "01", title: "Entender", text: "Hablamos con tus usuarios y revisamos tus datos para encontrar dónde se traban." },
  { n: "02", title: "Prototipar", text: "Diseñamos el flujo y lo probamos con personas reales antes de invertir en código." },
  { n: "03", title: "Diseñar y entregar", text: "UI final, componentes y especificaciones claras para el equipo que construye." },
  { n: "04", title: "Construir y mejorar", text: "Lo lanzamos con nuestros socios de desarrollo y seguimos afinándolo cada mes." },
];

export const VALUES = [
  { title: "Empatía primero", text: "Escuchamos para comprender, no para responder." },
  { title: "Lógicos", text: "Cada píxel tiene un propósito." },
  { title: "Centrados en el usuario", text: "Diseñamos para personas, no para pantallas." },
  { title: "Detallistas", text: "La magia vive en las pequeñas cosas." },
];

export const INDUSTRIES = ["Banca y fintech", "Software para pymes", "Comercio y e-commerce", "Servicios al ciudadano"];
