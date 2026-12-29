export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const still = () =>
  reducedMotion() || document.documentElement.hasAttribute("data-scene-paused");

/** Impulso na roda do arcano anual. Soma-se ao giro lento, que usa transform. */
export function spinWheel() {
  if (still()) return;
  document
    .querySelector('[data-motion="wheel"]')
    ?.animate([{ rotate: "0deg" }, { rotate: "720deg" }], {
      duration: 2200,
      easing: "cubic-bezier(0.3, 0, 0.15, 1)",
    });
}

/** Todos os fogos da virada sobem juntos, um logo depois do outro. */
export function launchFireworks() {
  if (still()) return;
  document.querySelectorAll('[data-motion="burst"]').forEach((firework, i) => {
    firework.animate(
      [
        { opacity: 0, transform: "scale(0.1)" },
        { opacity: 1, transform: "scale(1.05)", offset: 0.45 },
        { opacity: 1, transform: "scale(1.1)", offset: 0.8 },
        { opacity: 0, transform: "scale(1.15)" },
      ],
      { duration: 1900, delay: i * 130, easing: "ease-out" },
    );
  });
}
