import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

import { createEases } from "./eases";
import { initMagnetic } from "./magnetic";
import { initTilt } from "./tilt";
import { initKinetic } from "./kinetic";
import { initReveal } from "./reveal";
import { initScramble } from "./scramble";
import { initMarquee } from "./marquee";
import { initPhysics } from "./physics";
import { initStamp } from "./stamp";
import { initWipe } from "./wipe";
import { initTerminal } from "./terminal";

gsap.registerPlugin(
  ScrollTrigger,
  SplitText,
  CustomEase,
  CustomBounce,
  Draggable,
  InertiaPlugin,
  ScrambleTextPlugin,
);

const CONDITIONS = {
  fine: "(hover: hover) and (pointer: fine)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 768px)",
};

let mm: gsap.MatchMedia | null = null;

function teardown(): void {
  mm?.revert();
  mm = null;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function init(): void {
  teardown();
  createEases();

  const root = document.documentElement;
  mm = gsap.matchMedia();

  mm.add(CONDITIONS, (context) => {
    const { fine, reduce, desktop } = context.conditions as Record<keyof typeof CONDITIONS, boolean>;

    if (reduce) {
      root.dataset.motion = "off";
      root.dataset.reducedMotion = "true";
      return;
    }

    root.dataset.motion = "on";
    delete root.dataset.reducedMotion;

    const cleanups: Array<() => void> = [
      initReveal(),
      initKinetic(),
      initScramble(),
      initMarquee(),
      // Efectos de identidad por página (solo actúan si existen sus atributos).
      initStamp(),
      initWipe(),
      initTerminal(),
    ];

    if (fine) {
      cleanups.push(initMagnetic(), initTilt());
      if (desktop) cleanups.push(initPhysics());
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  });

  // Recalcula posiciones cuando las fuentes variables terminan de cargar.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// Pausa GSAP mientras corre el círculo de view transition del cambio de tema.
new MutationObserver(() => {
  if (document.documentElement.hasAttribute("data-is-animating")) {
    gsap.globalTimeline.pause();
  } else {
    gsap.globalTimeline.resume();
  }
}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-is-animating"] });

document.addEventListener("astro:page-load", init);
document.addEventListener("astro:before-swap", teardown);
