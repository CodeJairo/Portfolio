import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CHARS = "01<>/{}#_";
/** Por encima de esta longitud la línea entra con fundido: el scramble sería ilegible. */
const MAX_SCRAMBLE_LENGTH = 110;

/**
 * Impresión de terminal (Guardrail API): [data-terminal-line] se imprime con ScrambleText al hacer scroll.
 * Las líneas se agrupan por su [data-terminal-block] más cercano; cada bloque se imprime una sola vez
 * al entrar en viewport. [data-terminal-badge] aparece con un rebote ("magnetBounce").
 * El contenido es visible por defecto: el estado oculto solo se aplica aquí.
 * Devuelve una función de limpieza (se llama en astro:before-swap o al cambiar matchMedia).
 */
export function initTerminal(): () => void {
  const lines = gsap.utils.toArray<HTMLElement>("[data-terminal-line]");
  const badges = gsap.utils.toArray<HTMLElement>("[data-terminal-badge]");
  if (lines.length === 0 && badges.length === 0) return () => {};

  const originals = new Map<HTMLElement, string>();
  const triggers: ScrollTrigger[] = [];
  const timelines: gsap.core.Timeline[] = [];

  // Agrupa líneas e insignias por bloque, preservando el orden del documento.
  const blocks = new Map<HTMLElement, HTMLElement[]>();
  const all = gsap.utils.toArray<HTMLElement>("[data-terminal-line], [data-terminal-badge]");
  all.forEach((el) => {
    const block = el.closest<HTMLElement>("[data-terminal-block]") ?? el;
    const group = blocks.get(block) ?? [];
    group.push(el);
    blocks.set(block, group);
  });

  lines.forEach((el) => originals.set(el, el.textContent ?? ""));

  // Estado inicial oculto (solo opacidad: el texto sigue disponible para lectores de pantalla).
  gsap.set(lines, { opacity: 0 });
  gsap.set(badges, { opacity: 0, scale: 0.4 });

  blocks.forEach((items, block) => {
    const tl = gsap.timeline({ paused: true });

    items.forEach((el, index) => {
      const at = index * 0.09;

      if (el.hasAttribute("data-terminal-badge")) {
        tl.to(el, { opacity: 1, scale: 1, duration: 0.55, ease: "magnetBounce" }, at);
        return;
      }

      const text = originals.get(el) ?? "";
      if (text.trim().length === 0 || text.length > MAX_SCRAMBLE_LENGTH) {
        tl.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, at);
        return;
      }

      tl.set(el, { opacity: 1 }, at).to(
        el,
        {
          duration: Math.min(0.9, 0.25 + text.length * 0.012),
          scrambleText: { text, chars: CHARS, speed: 0.9, tweenLength: false },
          ease: "none",
        },
        at,
      );
    });

    timelines.push(tl);
    triggers.push(
      ScrollTrigger.create({
        trigger: block,
        start: "top 88%",
        once: true,
        onEnter: () => tl.play(),
      }),
    );
  });

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    timelines.forEach((tl) => tl.kill());
    originals.forEach((text, el) => {
      el.textContent = text;
    });
    gsap.set([...lines, ...badges], { clearProps: "opacity,transform" });
  };
}
