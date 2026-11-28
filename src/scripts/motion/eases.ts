import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";

let created = false;

/**
 * Eases compartidos del sitio.
 * - "magnetBounce": rebote elástico al soltar un botón magnético.
 * - "magnetBounce-squash": generado por CustomBounce; deforma el botón en cada impacto.
 * - "brutalSnap": entrada seca para reveals y presses.
 */
export function createEases(): void {
  if (created) return;
  created = true;

  CustomBounce.create("magnetBounce", {
    strength: 0.62,
    squash: 2.4,
    squashID: "magnetBounce-squash",
  });

  CustomEase.create("brutalSnap", "M0,0 C0.12,0 0.08,1.06 0.38,1.04 0.62,1.02 0.74,1 1,1");

  // Evita que el import se elimine en tree-shaking.
  void gsap;
}
