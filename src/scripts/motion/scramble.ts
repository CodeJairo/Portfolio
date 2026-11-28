import { gsap } from "gsap";

/**
 * Sustituye la máquina de escribir: rota los roles con ScrambleText.
 * El elemento visual es aria-hidden; los roles se anuncian en un texto sr-only.
 */
export function initScramble(): () => void {
  const elements = gsap.utils.toArray<HTMLElement>("[data-scramble]");
  const timelines: gsap.core.Timeline[] = [];

  elements.forEach((el) => {
    let roles: string[] = [];
    try {
      roles = JSON.parse(el.dataset.scramble ?? "[]") as string[];
    } catch {
      roles = [];
    }
    if (roles.length < 2) return;

    const tl = gsap.timeline({ repeat: -1, delay: 1.2 });
    roles.slice(1).concat(roles[0]).forEach((role) => {
      tl.to(el, {
        duration: 1.1,
        scrambleText: { text: role, chars: "01<>/{}[]#$_", speed: 0.7, revealDelay: 0.25 },
        ease: "none",
      }).to({}, { duration: 1.8 });
    });
    timelines.push(tl);

    // Guardamos el texto inicial para restaurarlo.
    el.dataset.scrambleInitial = roles[0];
  });

  return () => {
    timelines.forEach((tl) => tl.kill());
    elements.forEach((el) => {
      if (el.dataset.scrambleInitial) el.textContent = el.dataset.scrambleInitial;
    });
  };
}
