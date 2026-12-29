"use client";

import { useEffect } from "react";
import { hourOf } from "@/lib/hour";

/** Troca a luz do cenário para quem fica com a página aberta de uma hora para outra. */
export function SceneHour() {
  useEffect(() => {
    const update = () => {
      document.documentElement.dataset.hour = hourOf(new Date().getHours());
    };
    const timer = setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return null;
}
