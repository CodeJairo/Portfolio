import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Sello institucional (ESP Contrata): [data-stamp] cae y rebota al entrar en viewport.
 * El estado oculto inicial solo se aplica aquí: sin JS o con movimiento reducido,
 * el sello se ve completo por CSS. Al impactar, la sección contenedora
 * ([data-stamp-scope] o la <section> más cercana) tiembla como si recibiera el golpe.
 * Devuelve una función de limpieza (se llama en astro:before-swap o al cambiar matchMedia).
 */
export function initStamp(): () => void {
  const stamps = gsap.utils.toArray<HTMLElement>("[data-stamp]");
  if (!stamps.length) return () => {};

  const triggers: ScrollTrigger[] = [];
  const timelines: gsap.core.Timeline[] = [];
  const scopes = new Set<HTMLElement>();

  stamps.forEach((stamp) => {
    const scope = stamp.closest<HTMLElement>("[data-stamp-scope]") ?? stamp.closest<HTMLElement>("section");
    if (scope) scopes.add(scope);

    const tilt = Number.parseFloat(stamp.dataset.stamp ?? "") || -16;

    gsap.set(stamp, { scale: 2.4, rotation: tilt, autoAlpha: 0, transformOrigin: "50% 50%" });

    const tl = gsap.timeline({ paused: true });
    tl.to(stamp, { autoAlpha: 1, duration: 0.12, ease: "none" }, 0)
      .to(stamp, { scale: 1, rotation: 0, duration: 0.85, ease: "magnetBounce" }, 0);

    if (scope) {
      tl.to(
        scope,
        {
          keyframes: [
            { x: -5, y: 3 },
            { x: 4, y: -2 },
            { x: -2, y: 2 },
            { x: 1, y: -1 },
            { x: 0, y: 0 },
          ],
          duration: 0.28,
          ease: "none",
          onComplete: () => {
            gsap.set(scope, { clearProps: "transform" });
          },
        },
        0.22,
      );
    }

    timelines.push(tl);
    triggers.push(
      ScrollTrigger.create({
        // El padre no está escalado: mide la posición real del sello.
        trigger: stamp.parentElement ?? stamp,
        start: "top 75%",
        once: true,
        onEnter: () => {
          tl.play();
        },
      }),
    );
  });

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    timelines.forEach((tl) => tl.kill());
    gsap.killTweensOf([...stamps, ...scopes]);
    gsap.set(stamps, { clearProps: "opacity,visibility,transform,transformOrigin" });
    if (scopes.size) gsap.set([...scopes], { clearProps: "transform" });
  };
}
