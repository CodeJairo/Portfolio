import { gsap } from "gsap";
import "gsap/ScrollTrigger";

/** Margen extra del recorte para no cortar sombras brutalistas ni bordes. */
const BLEED = 24;
/** Burbujas que saltan al terminar cada barrido. */
const BUBBLES = 7;

/**
 * Barrido tipo limpiavidrios (Higinex): [data-wipe] se revela con un barrido ligado al scroll.
 * El recorte avanza de izquierda a derecha y un hijo [data-wipe-bar] (la escobilla) viaja
 * pegado al borde. Al completar el barrido saltan unas burbujas.
 * El estado oculto solo existe aquí: sin JS o con reduced motion el contenido se ve completo.
 * Devuelve una función de limpieza (se llama en astro:before-swap o al cambiar matchMedia).
 */
export function initWipe(): () => void {
  const panels = gsap.utils.toArray<HTMLElement>("[data-wipe]");
  if (!panels.length) return () => {};

  const tweens: gsap.core.Tween[] = [];
  const bubbles = new Set<HTMLElement>();
  const bars: HTMLElement[] = [];

  const popBubbles = (panel: HTMLElement) => {
    const rect = panel.getBoundingClientRect();
    const random = gsap.utils.random;

    for (let i = 0; i < BUBBLES; i++) {
      const size = random(6, 18, 1);
      const bubble = document.createElement("span");
      bubble.setAttribute("aria-hidden", "true");
      Object.assign(bubble.style, {
        position: "absolute",
        left: `${rect.right + window.scrollX - random(8, 48)}px`,
        top: `${rect.top + window.scrollY + random(0.15, 0.85) * rect.height}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        border: "2px solid #00B8C8",
        background: "radial-gradient(circle at 30% 30%, rgb(250 253 255 / 0.9), rgb(0 184 200 / 0.25))",
        pointerEvents: "none",
        zIndex: "30",
      });
      document.body.appendChild(bubble);
      bubbles.add(bubble);

      gsap.fromTo(
        bubble,
        { scale: 0, autoAlpha: 1 },
        {
          scale: 1,
          x: random(-24, 36),
          y: -random(30, 110),
          autoAlpha: 0,
          duration: random(0.7, 1.3),
          delay: i * 0.04,
          ease: "power2.out",
          onComplete: () => {
            bubble.remove();
            bubbles.delete(bubble);
          },
        },
      );
    }
  };

  panels.forEach((panel) => {
    const bar = panel.querySelector<HTMLElement>(":scope > [data-wipe-bar]");
    if (bar) bars.push(bar);

    const state = { p: 0 };
    let width = panel.offsetWidth;
    let popped = false;

    const render = () => {
      const p = state.p;
      // Borde visible: va de -BLEED (nada) a width + BLEED (todo).
      const edge = -BLEED + p * (width + BLEED * 2);
      const right = Math.max(-BLEED, width - edge);
      // Completo: sin recorte, para no cortar inclinaciones 3D ([data-tilt]) de los hijos.
      if (p >= 1) panel.style.removeProperty("clip-path");
      else panel.style.clipPath = `inset(${-BLEED}px ${right}px ${-BLEED}px ${-BLEED}px)`;

      if (bar) {
        const visibility = gsap.utils.clamp(0, 1, Math.min(p * 14, (1 - p) * 14));
        bar.style.opacity = String(visibility);
        bar.style.transform = `translateX(${Math.min(edge, width)}px)`;
      }

      if (p >= 0.985 && !popped) {
        popped = true;
        popBubbles(panel);
      } else if (p < 0.5) {
        popped = false;
      }
    };

    render();

    const tween = gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: panel,
        start: "top 88%",
        end: "top 38%",
        scrub: 0.6,
        onRefresh: () => {
          width = panel.offsetWidth;
          render();
        },
      },
    });

    tweens.push(tween);
  });

  return () => {
    tweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    bubbles.forEach((bubble) => {
      gsap.killTweensOf(bubble);
      bubble.remove();
    });
    bubbles.clear();
    panels.forEach((panel) => panel.style.removeProperty("clip-path"));
    bars.forEach((bar) => {
      bar.style.removeProperty("opacity");
      bar.style.removeProperty("transform");
    });
  };
}
