"use client";

import { useEffect } from "react";
import { reducedMotion } from "@/lib/motion";

/** Diz se há um quadro ou botão entre o dedo e o cenário. */
function covered(target: Element) {
  for (let el: Element | null = target; el && el !== document.body; el = el.parentElement) {
    if (el.matches("a, button, input, label, dialog")) return true;
    if (getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)") return true;
  }
  return false;
}

function react(face: Element) {
  const scene = face.closest("[data-scene]");
  const moon = face.matches("[data-face=moon]");
  const eyelid = (moon ? face : scene)?.querySelector("[data-blink]");
  eyelid?.animate([{ opacity: 1 }, { opacity: 1 }], { delay: moon ? 250 : 100, duration: 450 });
  if (moon) {
    face.animate(
      [{ rotate: "0deg" }, { rotate: "-9deg" }, { rotate: "5deg" }, { rotate: "0deg" }],
      { duration: 1100, easing: "ease-in-out" },
    );
    return;
  }
  // Soma-se ao giro lento, que usa transform.
  scene
    ?.querySelector('[data-layer="rays"]')
    ?.animate([{ rotate: "0deg" }, { rotate: "180deg" }], {
      duration: 1800,
      easing: "cubic-bezier(0.3, 0, 0.15, 1)",
    });
}

/** O sol e a lua respondem ao toque. Eles ficam atrás da página, então o toque é medido aqui. */
export function SceneLife() {
  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    const press = ({ clientX: x, clientY: y }: PointerEvent) => {
      start = { x, y };
    };
    const release = ({ clientX: x, clientY: y, target }: PointerEvent) => {
      if (!start || Math.hypot(x - start.x, y - start.y) > 10) return;
      if (reducedMotion() || document.documentElement.hasAttribute("data-scene-paused")) return;
      const face = [...document.querySelectorAll("[data-face]")].find((el) => {
        const box = el.getBoundingClientRect();
        const reach = box.width / 2;
        return reach > 0 && Math.hypot(x - box.left - reach, y - box.top - reach) < reach;
      });
      if (face && target instanceof Element && !covered(target)) react(face);
    };
    document.addEventListener("pointerdown", press);
    document.addEventListener("pointerup", release);
    return () => {
      document.removeEventListener("pointerdown", press);
      document.removeEventListener("pointerup", release);
    };
  }, []);

  return null;
}
