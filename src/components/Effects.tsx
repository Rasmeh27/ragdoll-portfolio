"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/** Elementos que aparecen al hacer scroll (mismo selector que el original). */
const REVEAL = "h2, h3, p, li, article, figure, blockquote, img";
const COVER_MS = 460;
const LEAVE_MS = 600;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const node = el.firstChild;
  const txt = el.textContent?.trim() ?? "";
  const m = txt.match(/^([\d.,]+)(.*)$/);
  if (!m || !node || node.nodeType !== Node.TEXT_NODE) return;
  const raw = m[1];
  const suffix = m[2];
  const decimals = (raw.split(".")[1] || "").length;
  const comma = raw.includes(",");
  const target = parseFloat(raw.replace(/,/g, ""));
  const fmt = (v: number) =>
    (comma
      ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : v.toFixed(decimals)) + suffix;
  let t0 = 0;
  const step = (ts: number) => {
    if (!t0) t0 = ts;
    let k = Math.min(1, (ts - t0) / 1400);
    k = 1 - Math.pow(1 - k, 3);
    // Se actualiza el nodo de texto existente para no romper la referencia que guarda React.
    node.nodeValue = k < 1 ? fmt(target * k) : txt;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Efectos de la interfaz que en el original hacía el script: barra de progreso, cabecera con sombra,
 * botón de volver arriba, brillo del cursor, aparición al hacer scroll, contadores y el telón entre páginas.
 * Todo es progresivo: sin JavaScript el contenido se ve completo.
 */
export function Effects() {
  const pathname = usePathname();
  const router = useRouter();
  const pending = useRef(false);

  // Scroll, cursor, volver arriba, intro del telón y transición entre páginas (una sola vez).
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const bar = document.getElementById("progress");
    const glow = document.getElementById("glow");
    const toTop = document.getElementById("toTop");
    const curtain = document.getElementById("curtain");

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        document.body.classList.toggle("scrolled", scrollY > 300);
        ticking = false;
      });
    };
    const onPointer = (e: PointerEvent) => {
      if (!glow) return;
      glow.style.opacity = "1";
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };
    const onTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

    // Telón: cubre, cambia de página y se retira, como el router por hash del original.
    const onClick = (e: MouseEvent) => {
      if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      e.stopPropagation();
      if (!curtain) return router.push(url.pathname + url.search + url.hash);
      curtain.className = "cover";
      pending.current = true;
      window.setTimeout(() => {
        document.documentElement.style.scrollBehavior = "auto";
        router.push(url.pathname + url.search + url.hash);
      }, COVER_MS);
    };

    addEventListener("scroll", onScroll, { passive: true });
    if (!reduce) addEventListener("pointermove", onPointer, { passive: true });
    toTop?.addEventListener("click", onTop);
    document.addEventListener("click", onClick, true);
    onScroll();

    let introTimer = 0;
    if (curtain?.classList.contains("intro")) {
      const end = () => {
        if (curtain.classList.contains("intro")) curtain.className = "";
      };
      curtain.addEventListener("animationend", (e) => e.target === curtain && end());
      introTimer = window.setTimeout(end, 1600);
    }

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onPointer);
      toTop?.removeEventListener("click", onTop);
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(introTimer);
    };
  }, [router]);

  // Cada página nueva: posición, telón de salida, aparición al hacer scroll y contadores.
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const curtain = document.getElementById("curtain");

    if (pending.current) {
      pending.current = false;
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
      else window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = "";
      if (curtain) {
        curtain.className = "leave";
        window.setTimeout(() => {
          if (curtain.className === "leave") curtain.className = "";
        }, LEAVE_MS);
      }
    }
    window.dispatchEvent(new Event("scroll"));

    if (reduce || !("IntersectionObserver" in window)) return;
    const page = document.querySelector<HTMLElement>(".page");
    if (!page) return;

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.classList.contains("count")) {
            countUp(el);
          } else {
            el.style.setProperty("--d", `${n++ * 70}ms`);
            el.classList.add("in");
          }
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const candidates = Array.from(page.querySelectorAll<HTMLElement>(REVEAL)).filter((el) => {
      if (el.closest("header") || el.closest("h1")) return false;
      const parent = el.parentElement?.closest(REVEAL);
      return !(parent && page.contains(parent));
    });
    for (const el of candidates) {
      el.classList.remove("in");
      el.classList.add("rv");
      io.observe(el);
    }
    page.querySelectorAll<HTMLElement>(".count").forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
