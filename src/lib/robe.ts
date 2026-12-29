/**
 * Desenho da carta da cor da virada: uma túnica sob fogos, à beira do mar.
 * É texto para servir tanto à página quanto a scripts/banners.mjs.
 */
export const ROBE_SIZE = { width: 240, height: 414 };

const INK = "#17120f";
const PAPER = "#f1e8dc";
const NIGHT = "#29406b";
const SEA = "#8fcde0";
const SUN = "#f6dc50";

const FIREWORKS = [
  { x: 56, y: 92, r: 25, rays: 12 },
  { x: 186, y: 80, r: 21, rays: 10 },
  { x: 121, y: 60, r: 14, rays: 8 },
];

const STARS = [
  [32, 48], [88, 40], [158, 42], [212, 122], [28, 142], [214, 178], [30, 206],
];

const round = (n: number) => Math.round(n * 10) / 10;

function firework({ x, y, r, rays }: (typeof FIREWORKS)[number], fill: string) {
  return Array.from({ length: rays }, (_, i) => {
    const angle = (i / rays) * Math.PI * 2;
    const at = (d: number) => `${round(x + Math.cos(angle) * d)}`;
    const down = (d: number) => `${round(y + Math.sin(angle) * d)}`;
    return (
      `<path d="M${at(r * 0.3)} ${down(r * 0.3)}L${at(r * 0.8)} ${down(r * 0.8)}" stroke="${SUN}" stroke-width="2"/>` +
      `<circle cx="${at(r)}" cy="${down(r)}" r="2.8" fill="${fill}" stroke="${INK}" stroke-width="1"/>`
    );
  }).join("");
}

const wave = (y: number) =>
  `<path d="M12 ${y}${"q9 -7 18 0t18 0".repeat(6)}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;

/** Conteúdo do SVG. A primeira cor é a do tecido; as outras vão na faixa e nas barras. */
export function robeArt(colors: readonly string[]) {
  const [main, sash = main, trim = sash] = colors;
  return `
<rect width="240" height="414" fill="${PAPER}"/>
<svg x="12" y="32" width="216" height="342" viewBox="12 32 216 342">
  <rect x="12" y="32" width="216" height="342" fill="${NIGHT}"/>
  ${STARS.map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2Z" fill="${PAPER}"/>`).join("")}
  ${FIREWORKS.map((burst, i) => firework(burst, colors[i % colors.length])).join("")}
  <rect x="12" y="284" width="216" height="90" fill="${SEA}" stroke="${INK}" stroke-width="2"/>
  ${[298, 312, 326].map(wave).join("")}
  <path d="M12 344q54 -14 108 -6t108 -4v40h-216Z" fill="${SUN}" stroke="${INK}" stroke-width="2"/>
  <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M98 139L120 126L142 139M120 126v-6q-8 -2 -7 -8q2 -7 9 -5q4 1 4 5" fill="none" stroke="${PAPER}" stroke-width="3.4"/>
    <path d="M100 134L52 172L34 232L68 246L84 212L82 268L64 350Q120 366 176 350L158 268L156 212L172 246L206 232L188 172L140 134Q120 152 100 134Z" fill="${main}"/>
    <path d="M37 222L71 236L68 246L34 232ZM203 222L169 236L172 246L206 232Z" fill="${trim}"/>
    <path d="M67 336Q120 352 173 336L176 350Q120 366 64 350Z" fill="${trim}"/>
    <path d="M100 134Q120 152 140 134L146 139Q120 164 94 139Z" fill="${trim}"/>
    <path d="M83 230Q120 240 157 230L157 246Q120 256 83 246Z" fill="${sash}"/>
    <path d="M112 252L106 304L118 300L122 253ZM122 253L130 296L140 290L131 252Z" fill="${sash}"/>
  </g>
  <g fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round">
    <path d="M84 212L87 186M156 212L153 186M92 262L82 330M99 272L93 326M148 262L158 330M141 304L146 328M118 312L117 340M58 182L50 214M66 184L59 218M182 182L190 214M174 184L181 218M104 164L107 214M136 164L133 214"/>
  </g>
</svg>
<rect x="12" y="32" width="216" height="342" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
}
