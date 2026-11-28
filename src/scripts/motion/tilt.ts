import { gsap } from "gsap";

const MAX_TILT = 14;

/**
 * Tarjetas con inclinación 3D: rotan hacia el cursor, separan sus capas
 * ([data-depth]) en Z y al soltarse oscilan con un resorte elástico.
 */
export function initTilt(): () => void {
  const cards = gsap.utils.toArray<HTMLElement>("[data-tilt]");
  const disposers: Array<() => void> = [];
  const toTilt = gsap.utils.mapRange(0, 1, -MAX_TILT, MAX_TILT);

  cards.forEach((card) => {
    const intensity = Number.parseFloat(card.dataset.tilt ?? "") || 1;
    const layers = Array.from(card.querySelectorAll<HTMLElement>("[data-depth]"));
    const glare = card.querySelector<HTMLElement>("[data-glare]");
    let rect = card.getBoundingClientRect();

    gsap.set(card, { transformPerspective: 900, transformStyle: "preserve-3d" });

    const onEnter = () => {
      rect = card.getBoundingClientRect();
      layers.forEach((layer) => {
        gsap.to(layer, {
          z: Number.parseFloat(layer.dataset.depth ?? "0"),
          duration: 0.6,
          ease: "back.out(2.5)",
          overwrite: "auto",
        });
      });
      if (glare) gsap.to(glare, { opacity: 1, duration: 0.3, overwrite: "auto" });
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const px = gsap.utils.clamp(0, 1, (event.clientX - rect.left) / rect.width);
      const py = gsap.utils.clamp(0, 1, (event.clientY - rect.top) / rect.height);

      gsap.to(card, {
        rotationY: toTilt(px) * intensity,
        rotationX: -toTilt(py) * intensity,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (glare) {
        glare.style.setProperty("--gx", `${px * 100}%`);
        glare.style.setProperty("--gy", `${py * 100}%`);
      }
    };

    const onLeave = () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        duration: 1.8,
        ease: "elastic.out(1, 0.32)",
        overwrite: "auto",
      });
      gsap.to(layers, { z: 0, duration: 1.4, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
      if (glare) gsap.to(glare, { opacity: 0, duration: 0.4, overwrite: "auto" });
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);

    disposers.push(() => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([card, ...layers]);
      gsap.set([card, ...layers], { clearProps: "transform,transformStyle,transformPerspective" });
      if (glare) gsap.set(glare, { clearProps: "opacity" });
    });
  });

  return () => disposers.forEach((dispose) => dispose());
}
