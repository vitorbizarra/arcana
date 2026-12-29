export type Hour = "night" | "dawn" | "day" | "dusk";

/** Hora em que cada luz começa, no relógio do aparelho. */
export const HOURS: [number, Hour][] = [
  [0, "night"],
  [5, "dawn"],
  [7, "day"],
  [17, "dusk"],
  [19, "night"],
];

export const hourOf = (hour: number): Hour =>
  HOURS.reduce((found, [start, name]) => (hour >= start ? name : found), HOURS[0][1]);

/** Roda antes de a página aparecer, para a noite não começar com um clarão de dia. */
export const HOUR_SCRIPT = `(function(){var h=new Date().getHours(),n;${JSON.stringify(HOURS)}.forEach(function(p){if(h>=p[0])n=p[1]});document.documentElement.dataset.hour=n})()`;
