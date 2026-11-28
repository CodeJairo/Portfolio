import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Reemplazo de AOS: entrada dura (clip de abajo hacia arriba) solo para
 * titulares y bloques clave marcados con [data-reveal].
 */
export function initReveal(): () => void {
  const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  if (!elements.length) return () => {};

  gsap.set(elements, { autoAlpha: 0, y: 48, clipPath: "inset(-10% -10% 110% -10%)" });

  const triggers = ScrollTrigger.batch(elements, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(-10% -10% -10% -10%)",
        duration: 0.9,
        ease: "brutalSnap",
        stagger: 0.12,
        overwrite: true,
        onComplete() {
          gsap.set(this.targets(), { clearProps: "clipPath,transform" });
        },
      }),
  });

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    gsap.killTweensOf(elements);
    gsap.set(elements, { clearProps: "opacity,visibility,clipPath,transform" });
  };
}
