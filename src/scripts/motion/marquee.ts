import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cintas marquee infinitas cuya velocidad y dirección siguen al scroll.
 * Estructura: [data-marquee] > [data-marquee-inner] con el contenido duplicado.
 */
export function initMarquee(): () => void {
  const tracks = gsap.utils.toArray<HTMLElement>("[data-marquee]");
  const tweens: gsap.core.Tween[] = [];
  const triggers: ScrollTrigger[] = [];

  tracks.forEach((track) => {
    const inner = track.querySelector<HTMLElement>("[data-marquee-inner]");
    if (!inner) return;
    const duration = Number.parseFloat(track.dataset.marquee ?? "") || 28;
    const reverse = track.dataset.marqueeReverse === "true" ? -1 : 1;

    const tween = gsap.fromTo(
      inner,
      { xPercent: reverse === 1 ? 0 : -50 },
      { xPercent: reverse === 1 ? -50 : 0, duration, ease: "none", repeat: -1 },
    );
    // Arrancamos lejos de 0 para poder invertir la dirección sin detenernos.
    tween.totalTime(duration * 500);
    tweens.push(tween);

    triggers.push(
      ScrollTrigger.create({
        trigger: track,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 300);
          gsap
            .timeline({ overwrite: true })
            .to(tween, { timeScale: self.direction * boost, duration: 0.15 })
            .to(tween, { timeScale: self.direction, duration: 1.2, ease: "power2.out" });
        },
      }),
    );
  });

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    tweens.forEach((tween) => tween.kill());
    tracks.forEach((track) => {
      const inner = track.querySelector<HTMLElement>("[data-marquee-inner]");
      if (inner) gsap.set(inner, { clearProps: "transform" });
    });
  };
}
