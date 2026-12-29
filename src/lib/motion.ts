export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Impulso na roda do arcano anual. Soma-se ao giro lento, que usa transform. */
export function spinWheel() {
  if (reducedMotion() || document.documentElement.hasAttribute("data-scene-paused")) return;
  document
    .querySelector('[data-motion="wheel"]')
    ?.animate([{ rotate: "0deg" }, { rotate: "720deg" }], {
      duration: 2200,
      easing: "cubic-bezier(0.3, 0, 0.15, 1)",
    });
}
