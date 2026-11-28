import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Tipografía cinética gigante.
 * - data-kinetic="hero": entrada al cargar + se ensancha/adelgaza al salir del viewport.
 * - data-kinetic (por defecto): las letras se estiran en ola (eje wdth) y la línea
 *   se desliza en horizontal mientras atraviesa el viewport.
 * Además, todo [data-kinetic] se inclina (skewX) según la velocidad del scroll.
 */
export function initKinetic(): () => void {
  const elements = gsap.utils.toArray<HTMLElement>("[data-kinetic]");
  if (!elements.length) return () => {};

  const splits: SplitText[] = [];
  const lateTweens: gsap.core.Tween[] = [];

  elements.forEach((el) => {
    const mode = el.dataset.kinetic || "stretch";
    const direction = el.dataset.kineticDirection === "right" ? 1 : -1;
    const split = SplitText.create(el, { type: "chars", charsClass: "kinetic-char", aria: "auto" });
    splits.push(split);

    if (mode === "hero") {
      // El efecto de scroll se crea al terminar la intro: si ambos tweens
      // compartieran propiedades a la vez, el scrub congelaría las letras a mitad de entrada.
      gsap.from(split.chars, {
        yPercent: 115,
        rotation: () => gsap.utils.random(-25, 25),
        "--wdth": 125,
        duration: 1.1,
        ease: "expo.out",
        stagger: { each: 0.045, from: "start" },
        delay: 0.15,
        onComplete: () => {
          if (!el.isConnected) return;
          lateTweens.push(
            gsap.fromTo(
              split.chars,
              { "--wdth": 75, "--wght": 850, yPercent: 0 },
              {
                "--wdth": 62,
                "--wght": 300,
                yPercent: (i: number) => (i % 2 === 0 ? -18 : 18),
                ease: "none",
                stagger: { each: 0.02, from: "center" },
                immediateRender: false,
                scrollTrigger: { trigger: el, start: "top 15%", end: "bottom top", scrub: 0.6 },
              },
            ),
          );
        },
      });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      defaults: { ease: "none" },
    });

    const wave = { each: 0.03, from: "edges" as const };
    tl.fromTo(el, { xPercent: 6 * -direction }, { xPercent: 10 * direction, duration: 1 }, 0)
      .fromTo(split.chars, { "--wdth": 62, "--wght": 900 }, { "--wdth": 125, "--wght": 420, stagger: wave, duration: 0.45 }, 0)
      .to(split.chars, { "--wdth": 78, "--wght": 860, stagger: wave, duration: 0.45 }, ">");
  });

  // Inclinación por velocidad de scroll.
  const proxy = { skew: 0 };
  const setSkew = gsap.quickSetter(elements, "skewX", "deg");
  const clampSkew = gsap.utils.clamp(-16, 16);

  const velocityTrigger = ScrollTrigger.create({
    onUpdate: (self) => {
      const skew = clampSkew(self.getVelocity() / -260);
      if (Math.abs(skew) > Math.abs(proxy.skew)) {
        proxy.skew = skew;
        gsap.to(proxy, {
          skew: 0,
          duration: 0.8,
          ease: "power3",
          overwrite: true,
          onUpdate: () => setSkew(proxy.skew),
        });
      }
    },
  });

  return () => {
    velocityTrigger.kill();
    lateTweens.forEach((tween) => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
    gsap.killTweensOf(proxy);
    gsap.set(elements, { clearProps: "transform" });
    splits.forEach((split) => split.revert());
  };
}
