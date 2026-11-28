import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

/**
 * Stickers con físicas: se arrastran y lanzan con inercia dentro de su tablero.
 * El botón [data-throw-reset] los devuelve a la cuadrícula con rebote.
 */
export function initPhysics(): () => void {
  const boards = gsap.utils.toArray<HTMLElement>("[data-throw-board]");
  const disposers: Array<() => void> = [];
  const clampRotation = gsap.utils.clamp(-18, 18);

  boards.forEach((board) => {
    const items = gsap.utils.toArray<HTMLElement>("[data-throwable]", board);
    const scope = board.closest("section") ?? board.parentElement;
    const reset = scope?.querySelector<HTMLButtonElement>("[data-throw-reset]") ?? null;
    const hint = scope?.querySelector<HTMLElement>("[data-throw-hint]") ?? null;
    const restRotation = () => gsap.utils.random(-3.5, 3.5);

    gsap.set(items, { rotation: restRotation, cursor: "grab" });

    const draggables = Draggable.create(items, {
      type: "x,y",
      bounds: board,
      inertia: true,
      edgeResistance: 0.7,
      zIndexBoost: true,
      onPress() {
        gsap.to(this.target, { scale: 1.06, duration: 0.25, ease: "back.out(3)", overwrite: "auto" });
        (this.target as HTMLElement).style.cursor = "grabbing";
      },
      onDrag() {
        gsap.to(this.target, { rotation: clampRotation(this.deltaX * 1.6), duration: 0.35, overwrite: "auto" });
      },
      onRelease() {
        (this.target as HTMLElement).style.cursor = "grab";
        gsap.to(this.target, {
          scale: 1,
          rotation: restRotation(),
          duration: 1.1,
          ease: "elastic.out(1.1, 0.35)",
          overwrite: "auto",
        });
      },
    });

    const onReset = () => {
      gsap.to(items, {
        x: 0,
        y: 0,
        rotation: restRotation,
        duration: 1.2,
        ease: "magnetBounce",
        stagger: { each: 0.06, from: "random" },
        overwrite: "auto",
      });
    };

    if (reset) {
      reset.hidden = false;
      reset.addEventListener("click", onReset);
    }
    if (hint) hint.hidden = false;

    disposers.push(() => {
      draggables.forEach((draggable) => draggable.kill());
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: "transform,cursor,zIndex,touchAction,userSelect" });
      if (reset) {
        reset.hidden = true;
        reset.removeEventListener("click", onReset);
      }
      if (hint) hint.hidden = true;
    });
  });

  return () => disposers.forEach((dispose) => dispose());
}
