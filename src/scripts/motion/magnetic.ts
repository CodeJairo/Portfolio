import { gsap } from "gsap";

/**
 * Botones magnéticos: siguen el cursor dentro de su área (ampliada con un
 * pseudo-elemento en CSS) y, al salir, regresan con el ease CustomBounce
 * "magnetBounce" mientras se aplastan con "magnetBounce-squash".
 */
export function initMagnetic(): () => void {
  const elements = gsap.utils.toArray<HTMLElement>("[data-magnetic]");
  const disposers: Array<() => void> = [];

  elements.forEach((el) => {
    const strength = Number.parseFloat(el.dataset.magnetic ?? "") || 0.4;
    const inner = el.querySelector<HTMLElement>("[data-magnetic-inner]");
    let hovering = false;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);

      gsap.to(el, {
        x: dx * strength,
        y: dy * strength,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (inner) {
        gsap.to(inner, {
          x: dx * strength * 0.55,
          y: dy * strength * 0.55,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (!hovering) {
        hovering = true;
        gsap.to(el, { scale: 1.08, rotation: dx > 0 ? 2 : -2, duration: 0.35, ease: "back.out(4)", overwrite: "auto" });
      }
    };

    const onLeave = () => {
      hovering = false;
      gsap.to(el, { x: 0, y: 0, rotation: 0, duration: 1.25, ease: "magnetBounce", overwrite: "auto" });
      gsap.fromTo(
        el,
        { scaleX: 1, scaleY: 1 },
        { scaleX: 1.22, scaleY: 0.8, duration: 1.25, ease: "magnetBounce-squash", overwrite: "auto" },
      );
      if (inner) {
        gsap.to(inner, { x: 0, y: 0, duration: 1.25, ease: "magnetBounce", overwrite: "auto" });
      }
    };

    const onDown = () => {
      gsap.to(el, { scale: 0.88, duration: 0.12, ease: "power2.out", overwrite: "auto" });
    };

    const onUp = () => {
      gsap.to(el, { scale: hovering ? 1.08 : 1, duration: 0.9, ease: "elastic.out(1.2, 0.3)", overwrite: "auto" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);

    disposers.push(() => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
      if (inner) {
        gsap.killTweensOf(inner);
        gsap.set(inner, { clearProps: "transform" });
      }
    });
  });

  return () => disposers.forEach((dispose) => dispose());
}
