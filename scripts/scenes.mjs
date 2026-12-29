/**
 * Desenha os cenários originais de src/scenes no estilo do deck:
 * contorno de nanquim, hachura, cor chapada e grão de impressão.
 * Cada cenário vira uma imagem completa e também uma base com camadas soltas
 * (raios, nuvens, estrelas, roda, água), que o site anima.
 * A lua e as estrelas da noite são camadas à parte, em night.json.
 * Uso: npm run scenes [-- cenário...] [--layers] | npm run scenes -- --night
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const W = 2400;
const H = 1600;
/** Centro do motivo principal: o celular recorta a cena em volta dele. */
const CX = 850;

const C = {
  ink: "#1b1512", yellow: "#efd348", gold: "#dfae3a", sky: "#86c3d3", deep: "#4f93ac",
  paper: "#efe5d6", grey: "#bcb0a6", red: "#cb3a22", wine: "#7f2a2c", orange: "#de8238",
  green: "#8c9c44", dark: "#4c6636", ochre: "#c99c4e", white: "#f8f3e8",
};

let seed = 1;
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + ((seed - 1) / 2147483646) * (b - a);
};
const n = (v) => Math.round(v * 10) / 10;
const pt = (x, y) => `${n(x)} ${n(y)}`;
const polar = (cx, cy, r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
const TAU = Math.PI * 2;
let ids = 0;

const shape = (d, fill = "none", sw = 5.5, extra = "") =>
  `<path d="${d}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}" ${extra}/>`;
const line = (d, sw = 2.6, color = C.ink) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
const poly = (pts, close = true) => `M${pts.map(([x, y]) => pt(x, y)).join("L")}${close ? "Z" : ""}`;

/** Curva suave pelos pontos (Catmull-Rom). */
function smooth(p) {
  let d = `M${pt(...p[0])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    d += `C${pt(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6)} ${pt(c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6)} ${pt(...c)}`;
  }
  return d;
}

/** Hachura à mão, recortada pela forma. */
function hatch(clip, [x0, y0, x1, y1], { gap = 11, angle = 55, sw = 2.4, color = C.ink, broken = 0.25 } = {}) {
  const id = `c${ids++}`;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r = Math.hypot(x1 - x0, y1 - y0) / 2;
  let d = "";
  for (let y = -r; y < r; y += gap * rnd(0.85, 1.15)) {
    let x = -r;
    while (x < r) {
      const len = rnd(60, 210);
      if (rnd() > broken) d += `M${pt(cx + x, cy + y)}l${pt(len, rnd(-2, 2))}`;
      x += len + rnd(6, 20);
    }
  }
  return `<clipPath id="${id}"><path d="${clip}"/></clipPath><g clip-path="url(#${id})"><g transform="rotate(${angle} ${n(cx)} ${n(cy)})">${line(d, sw, color)}</g></g>`;
}

const square = (cx, cy, r) => [cx - r, cy - r, r * 2, r * 2].map(Math.round);

/** Elemento que o site anima: fica fora da base e vira uma imagem própria. */
const moving = (name, motion, box, svg) => ({ full: svg, layers: [{ name, motion, box: box.map(Math.round), svg }] });

const movingCloud = (name, cx, cy, w, h, ...colors) =>
  moving(name, "drift", [cx - w * 0.62, cy - h * 1.05, w * 1.24, h * 1.9], cloud(cx, cy, w, h, ...colors));

const movingStar = (name, x, y, r, ...rest) => moving(name, "twinkle", square(x, y, r + 14), star(x, y, r, ...rest));

/** Plano do teatro de papel: vira uma camada que sobe em velocidade própria ao rolar. */
const plane = (name, top, ...svgs) => moving(name, "plane", [0, top, W, H - top], svgs.join(""));

/** Pálpebras fechadas, por cima dos olhos do rosto do sol. */
function sunBlink(cx, cy, r, fill) {
  const u = r / 100, P = (x, y) => pt(cx + x * u, cy + y * u);
  let out = "";
  for (const s of [-1, 1]) {
    out += `<path d="M${P(s * 57, -12)}Q${P(s * 36, -38)} ${P(s * 13.5, -14)}L${P(s * 14, 0)}Q${P(s * 34, 14)} ${P(s * 54, 1)}Z" fill="${fill}"/>`;
    out += line(`M${P(s * 53, -11)}Q${P(s * 35, 7)} ${P(s * 17, -9)}M${P(s * 45, -4)}l${pt(s * 4 * u, 7 * u)}M${P(s * 35, -2)}l${pt(0, 8 * u)}M${P(s * 25, -4)}l${pt(-s * 4 * u, 7 * u)}`, 4.5);
  }
  return { name: "blink", motion: "blink", box: [cx - 62 * u, cy - 40 * u, 124 * u, 58 * u].map(Math.round), svg: out };
}

function movingSun(cx, cy, r, reach, options) {
  const part = (name) => sun(cx, cy, r, reach, { ...options, part: name });
  const box = square(cx, cy, reach + 14);
  return {
    full: part("all"),
    layers: [
      { name: "rays", motion: "spin", box, svg: part("rays") },
      { name: "face", motion: "still", box: square(cx, cy, r + 16), svg: part("face") },
      ...(options?.face === false ? [] : [sunBlink(cx, cy, r, options?.fill ?? C.yellow)]),
    ],
  };
}

const sky = (color, tint) => {
  let d = "";
  for (let y = 12; y < 1150; y += rnd(12, 17)) {
    let x = rnd(-100, 0);
    while (x < W) {
      const l = rnd(40, 260);
      if (rnd() > 0.45) d += `M${pt(x, y)}l${pt(l, rnd(-2, 2))}`;
      x += l + rnd(20, 130);
    }
  }
  return `<rect x="-40" y="-40" width="${W + 80}" height="${H + 80}" fill="${color}"/>${line(d, 2.2, tint)}`;
};

function blob(circles, fill, sw = 6) {
  const c = (grow, color) =>
    circles.map(([x, y, r]) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r + grow)}" fill="${color}"/>`).join("");
  return c(sw, C.ink) + c(0, fill);
}

function cloud(cx, cy, w, h, fill = C.paper, shade = C.grey) {
  const puffs = [];
  const count = Math.round(w / 62);
  for (let i = 0; i <= count; i++) {
    const t = (i / count) * 1.84 - 0.92;
    const top = Math.sqrt(1 - t * t * 0.86);
    puffs.push([cx + (t * w) / 2, cy - top * h * 0.5 + rnd(-10, 10), rnd(0.27, 0.4) * h * (0.55 + top * 0.5)]);
    puffs.push([cx + (t * w) / 2 + rnd(-14, 14), cy + top * h * 0.2, rnd(0.24, 0.34) * h * (0.55 + top * 0.5)]);
  }
  puffs.push([cx - w * 0.22, cy - h * 0.1, h * 0.42], [cx + w * 0.2, cy - h * 0.12, h * 0.44], [cx, cy, h * 0.45]);
  let out = blob(puffs, fill);
  // Voltas internas com sombra riscada acompanhando a curva.
  for (const [x, y, r] of puffs) {
    if (rnd() < 0.3) continue;
    const a = rnd(0.1, 0.5);
    let d = "";
    for (let k = 0; k < 5; k++) {
      const rr = r * (0.88 - k * 0.12), s = a + k * 0.13, e = a + 1.65 - k * 0.12;
      d += `M${pt(...polar(x, y, rr, s))}A${n(rr)} ${n(rr)} 0 0 1 ${pt(...polar(x, y, rr, e))}`;
    }
    out += line(d, 5, shade) + line(d.split("M").slice(0, 2).join("M"), 4);
    if (rnd() > 0.45) out += line(d, 1.8);
  }
  return out;
}

/** Cordilheira: cada pico tem face iluminada, face hachurada e neve. */
function mountains(base, peaks, light, shadow, snow = true) {
  let out = "";
  for (const [x, y, w] of peaks) {
    const h = base - y;
    const side = (dir) => {
      const p = [];
      for (let i = 1; i <= 7; i++) {
        const t = i / 7;
        p.push([x + dir * w * (t + (i < 7 ? rnd(-0.035, 0.035) : 0)), y + h * (t + (i < 7 ? rnd(-0.05, 0.05) : 0))]);
      }
      return p;
    };
    const L = side(-1), R = side(1);
    const spine = [[x, y]];
    for (let i = 1; i <= 8; i++) spine.push([x + (i % 2 ? 1 : -0.7) * rnd(0.03, 0.1) * w + w * 0.04 * i, y + (h * i) / 8]);
    out += shape(poly([...[...L].reverse(), [x, y], ...R]), light);
    const dark = poly([...spine, ...[...R].reverse()]);
    out += `<path d="${dark}" fill="${shadow}"/>` + hatch(dark, [x - w * 0.2, y, x + w, base], { gap: 13, angle: 62 });
    if (snow) {
      const s = [[x, y], L[0], [L[1][0], L[1][1]]];
      const xa = L[1][0], xb = R[1][0], yb = Math.max(L[1][1], R[1][1]);
      for (let i = 1; i < 8; i++) s.push([xa + ((xb - xa) * i) / 8, yb + (i % 2 ? h * rnd(0.05, 0.12) : -h * rnd(0.02, 0.07))]);
      s.push(R[1], R[0]);
      out += shape(poly(s), C.white, 4);
      const sh = poly([[x, y], [x + w * 0.05, yb + h * 0.03], R[1], R[0]]);
      out += hatch(sh, [x, y, xb, yb + 40], { gap: 12, angle: 62, color: C.deep, sw: 3 });
    }
    out += line(poly(spine, false), 4);
    let strokes = "";
    for (let i = 0; i < 9; i++) {
      const t = rnd(0.35, 0.95), sx = x - w * t * rnd(0.15, 0.8), sy = y + h * t;
      strokes += `M${pt(sx, sy)}l${pt(-rnd(14, 34), rnd(26, 60))}`;
    }
    out += line(strokes, 2.8);
  }
  return out;
}

/** Colina com contorno, tufos e riscos que seguem o relevo. */
function hill(points, fill, tone, { ticks = 260, depth = 420, flowers = 0, grass = true } = {}) {
  const top = smooth(points);
  const yAt = (x) => {
    for (let i = 0; i < points.length - 1; i++) {
      const [xa, ya] = points[i], [xb, yb] = points[i + 1];
      if (x >= xa && x <= xb) { const t = (x - xa) / (xb - xa); return ya + (yb - ya) * (t * t * (3 - 2 * t)); }
    }
    return points.at(-1)[1];
  };
  let out = shape(`${top}L${W + 40} ${H + 40}L-40 ${H + 40}Z`, fill);
  let d = "", t2 = "", fl = "";
  for (let i = 0; i < ticks; i++) {
    const x = rnd(0, W), y = yAt(x) + 16 + Math.pow(rnd(), 1.25) * depth, s = 0.7 + (y - yAt(x)) / depth;
    if (y > H + 20) continue;
    if (rnd() < 0.42 && grass) for (const a of [-9, -3, 4, 10]) d += `M${pt(x + a * s * 0.5, y)}l${pt(a * s, -rnd(13, 24) * s)}`;
    else { const l = rnd(24, 90) * s; t2 += `M${pt(x, y)}q${pt(l / 2, -rnd(3, 9))} ${pt(l, rnd(-3, 3))}`; }
  }
  for (let i = 0; i < flowers; i++) {
    const x = rnd(0, W);
    fl += rose(x, yAt(x) + rnd(150, depth), rnd(20, 34));
  }
  return out + line(t2, 5, tone) + line(d, 2.8) + fl;
}

/** Estrada em S que afina até o horizonte. */
function road(pts, w0, w1) {
  const L = [], R = [];
  pts.forEach(([x, y], i) => {
    const t = i / (pts.length - 1), w = w0 + (w1 - w0) * t * t;
    L.push([x - w, y]); R.push([x + w, y]);
  });
  const d = smooth(L) + "L" + smooth(R.reverse()).slice(1) + "Z";
  let pebbles = "";
  for (let i = 1; i < pts.length; i++) for (let k = 0; k < 5; k++) {
    const t = rnd(), w = (w0 + (w1 - w0) * (i / pts.length) ** 2) * 0.75;
    const x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t + rnd(-w, w), y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t;
    pebbles += `M${pt(x, y)}q${pt(w * 0.12, -w * 0.07)} ${pt(w * 0.24, 0)}`;
  }
  return shape(d, C.yellow) + hatch(d, [Math.min(...L.map((p) => p[0])), pts[0][1], Math.max(...R.map((p) => p[0])), pts.at(-1)[1]], { gap: 17, angle: 4, color: C.ochre, sw: 4, broken: 0.5 }) + line(pebbles, 3);
}

function rose(x, y, r, fill = C.red) {
  let out = "";
  for (const a of [rnd(0, 2), rnd(2.2, 4), rnd(4.3, 6)]) {
    const [tx, ty] = polar(x, y, r * 2, a), [ax, ay] = polar(x, y, r * 1.5, a - 0.42), [bx, by] = polar(x, y, r * 1.5, a + 0.42);
    out += shape(`M${pt(x, y)}Q${pt(ax, ay)} ${pt(tx, ty)}Q${pt(bx, by)} ${pt(x, y)}Z`, C.dark, 3.4) + line(`M${pt(x, y)}L${pt(...polar(x, y, r * 1.8, a))}`, 2);
  }
  const start = rnd(0, TAU), petals = [];
  for (let i = 0; i < 5; i++) petals.push([...polar(x, y, r * 0.58, start + (i / 5) * TAU), r * 0.52]);
  out += blob(petals, fill, 3.6);
  let d = "";
  for (let i = 0; i < 5; i++) {
    const a = start + (i / 5) * TAU + 0.5;
    d += `M${pt(...polar(x, y, r * 0.98, a))}Q${pt(...polar(x, y, r * 0.7, a + 0.5))} ${pt(...polar(x, y, r * 0.45, a + 0.2))}`;
  }
  d += `M${pt(x - r * 0.38, y)}a${n(r * 0.38)} ${n(r * 0.38)} 0 1 1 ${pt(r * 0.4, r * 0.36)}M${pt(x - r * 0.12, y + r * 0.05)}a${n(r * 0.17)} ${n(r * 0.17)} 0 1 1 ${pt(r * 0.2, r * 0.12)}`;
  return out + line(d, 3);
}

function garland(pts, size, density = 1) {
  let out = line(smooth(pts), 9, C.ink) + line(smooth(pts), 4, C.dark);
  for (let i = 0; i < pts.length - 1; i++) {
    const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
    const steps = Math.max(1, Math.round((Math.hypot(xb - xa, yb - ya) / size) * 0.9 * density));
    for (let k = 0; k < steps; k++) {
      const t = k / steps, x = xa + (xb - xa) * t + rnd(-size, size) * 0.5, y = ya + (yb - ya) * t + rnd(-size, size) * 0.5;
      for (let j = 0; j < 3; j++) {
        const a = rnd(0, TAU), l = size * rnd(0.7, 1.15), [tx, ty] = polar(x, y, l, a);
        out += shape(`M${pt(x, y)}Q${pt(...polar(x, y, l * 0.7, a - 0.5))} ${pt(tx, ty)}Q${pt(...polar(x, y, l * 0.7, a + 0.5))} ${pt(x, y)}Z`, rnd() > 0.4 ? C.dark : C.green, 3) + line(`M${pt(x, y)}L${pt(...polar(x, y, l * 0.8, a))}`, 1.8);
      }
      if ((k + i) % 2 === 0) out += rose(x, y, size * rnd(0.42, 0.58));
    }
  }
  return out;
}

function star(x, y, r, points = 8, fill = C.yellow) {
  const p = [];
  for (let i = 0; i < points * 2; i++) p.push(polar(x, y, i % 2 ? r * 0.4 : i % 4 ? r * 0.78 : r, (i / (points * 2)) * TAU - Math.PI / 2));
  let d = "";
  for (let i = 0; i < points * 2; i += 2) d += `M${pt(x, y)}L${pt(...p[i])}`;
  return shape(poly(p), fill, 4.5) + line(d, 2);
}

function sun(cx, cy, r, reach, { fill = C.yellow, rays = 28, face = true, wavy = true, part = "all" } = {}) {
  let out = "";
  // Raios soltos entram mais fundo no disco para não abrir fresta ao girar.
  const root = part === "rays" ? r * 0.86 : r * 0.96;
  for (let i = 0; i < (part === "face" ? 0 : rays); i++) {
    const a = (i / rays) * TAU - Math.PI / 2, L = [], R = [];
    if (!wavy || i % 2 === 0) {
      const tip = polar(cx, cy, reach, a), b = wavy ? 0.085 : 0.16;
      out += shape(poly([polar(cx, cy, root, a - b), tip, polar(cx, cy, root, a + b)]), fill, 5);
      out += line(`M${pt(...polar(cx, cy, r, a + 0.02))}L${pt(...polar(cx, cy, reach * 0.93, a))}`, 2.2);
    } else {
      for (let s = 0; s <= 24; s++) {
        const t = s / 24, rr = root + t * (reach * 0.9 - r * 1.04 + (r * 0.96 - root) + r * 0.04), side = Math.sin(t * Math.PI * 3.2) * 13, half = 15 * (1 - t);
        const at = (o) => [cx + Math.cos(a) * rr - Math.sin(a) * o, cy + Math.sin(a) * rr + Math.cos(a) * o];
        L.push(at(side - half)); R.unshift(at(side + half));
      }
      out += shape(poly([...L, ...R]), C.gold, 4.5);
    }
  }
  if (part === "rays") return out;
  const disc = `M${pt(cx - r, cy)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  out += shape(disc, fill, 7);
  // Sombra em crescente, riscada na borda direita do disco.
  let sh = "";
  for (let k = 0; k < 6; k++) {
    const rr = r * (0.94 - k * 0.045);
    sh += `M${pt(...polar(cx, cy, rr, -0.75 + k * 0.1))}A${n(rr)} ${n(rr)} 0 0 1 ${pt(...polar(cx, cy, rr, 1.5 - k * 0.13))}`;
  }
  out += line(sh, 5, C.gold) + line(sh, 2);
  if (!face) return out;
  const u = r / 100, P = (x, y) => pt(cx + x * u, cy + y * u);
  for (const s of [-1, 1]) {
    out += line(`M${P(s * 54, -27)}Q${P(s * 36, -44)} ${P(s * 13, -29)}`, 6);
    out += shape(`M${P(s * 52, -10)}Q${P(s * 34, -26)} ${P(s * 17, -8)}Q${P(s * 34, 1)} ${P(s * 52, -10)}Z`, C.white, 4.5);
    out += `<circle cx="${n(cx + s * 34 * u)}" cy="${n(cy - 11 * u)}" r="${n(6.4 * u)}" fill="${C.ink}"/>`;
    out += line(`M${P(s * 50, -3)}Q${P(s * 34, 7)} ${P(s * 19, -1)}M${P(s * 55, -18)}Q${P(s * 36, -33)} ${P(s * 16, -16)}`, 2.6);
    out += line(`M${P(s * 60, 22)}q${pt(-s * 9 * u, 8 * u)} ${pt(-s * 20 * u, 6 * u)}M${P(s * 62, 30)}q${pt(-s * 9 * u, 8 * u)} ${pt(-s * 20 * u, 6 * u)}`, 2.8, C.orange);
  }
  out += line(`M${P(-13, -28)}Q${P(-6, 0)} ${P(-12, 18)}Q${P(-15, 28)} ${P(-3, 28)}Q${P(4, 32)} ${P(12, 26)}Q${P(15, 20)} ${P(9, 16)}`, 4.6);
  out += shape(`M${P(-27, 48)}Q${P(-12, 39)} ${P(0, 44)}Q${P(12, 39)} ${P(27, 48)}Q${P(0, 68)} ${P(-27, 48)}Z`, C.red, 4.2);
  out += line(`M${P(-31, 47)}Q${P(0, 54)} ${P(31, 47)}M${P(-10, 73)}Q${P(0, 78)} ${P(11, 73)}`, 3.6);
  return out;
}

function water(y0, y1, fill = C.sky) {
  let out = shape(`M-40 ${y0}L${W + 40} ${y0}L${W + 40} ${y1}L-40 ${y1}Z`, fill), d = "", w = "", dk = "";
  for (let y = y0 + 14; y < y1; y += 9 + (y - y0) * 0.05) {
    const s = 0.5 + (y - y0) / 300;
    let x = rnd(-120, 0);
    while (x < W) {
      const l = rnd(50, 130) * s, a = rnd(5, 10) * s, seg = `M${pt(x, y)}q${pt(l / 4, -a)} ${pt(l / 2, 0)}t${pt(l / 2, 0)}`;
      const k = rnd();
      if (k < 0.55) d += seg; else if (k < 0.72) w += seg; else dk += seg;
      x += l + rnd(10, 70) * s;
    }
  }
  return out + line(dk, 7, C.deep) + line(w, 6, C.white) + line(d, 3);
}

function pillar(x, top, base, w, color, lines) {
  const h = base - top;
  const shaft = `M${pt(x - w / 2, top)}L${pt(x + w / 2, top)}L${pt(x + w * 0.56, base)}L${pt(x - w * 0.56, base)}Z`;
  let out = shape(shaft, color, 6.5), fl = "";
  for (let i = 1; i < 6; i++) fl += `M${pt(x - w / 2 + (w * i) / 6, top + 10)}L${pt(x - w * 0.56 + (w * 1.12 * i) / 6, base - 8)}`;
  out += line(fl, 3, lines);
  out += hatch(`M${pt(x + w * 0.16, top)}h${n(w * 0.4)}v${n(h)}h${n(-w * 0.4)}Z`, [x, top, x + w * 0.56, base], { gap: 12, angle: 28, color: lines, broken: 0.12 });
  const slab = (cy, ww, hh) => shape(`M${pt(x - ww / 2, cy)}h${n(ww)}v${n(hh)}h${n(-ww)}Z`, color, 6) + line(`M${pt(x - ww / 2 + 8, cy + hh * 0.6)}h${n(ww - 16)}`, 2.6, lines);
  out += slab(base - 14, w * 1.4, 34) + slab(base + 20, w * 1.7, 40);
  // Capitel de folhas de lótus.
  for (let i = -2; i <= 2; i++) {
    const lx = x + i * w * 0.25;
    out += shape(`M${pt(lx - w * 0.17, top + 6)}Q${pt(lx - w * 0.2 + i * 7, top - 62)} ${pt(lx + i * 13, top - 98)}Q${pt(lx + w * 0.2 + i * 7, top - 62)} ${pt(lx + w * 0.17, top + 6)}Z`, color, 5) + line(`M${pt(lx, top)}L${pt(lx + i * 10, top - 74)}M${pt(lx + 8, top)}L${pt(lx + 8 + i * 8, top - 46)}`, 2.6, lines);
  }
  return out + slab(top - 4, w * 1.2, 24) + slab(top - 132, w * 1.6, 38);
}

function tree(x, base, s) {
  const P = (a, b) => pt(x + a * s, base + b * s);
  const trunk = `M${P(-62, 14)}Q${P(-26, -20)} ${P(-24, -110)}Q${P(-30, -190)} ${P(-104, -240)}L${P(-84, -262)}Q${P(-26, -222)} ${P(-8, -196)}Q${P(-6, -260)} ${P(-14, -300)}L${P(18, -300)}Q${P(14, -240)} ${P(20, -200)}Q${P(50, -240)} ${P(98, -268)}L${P(112, -246)}Q${P(42, -190)} ${P(30, -110)}Q${P(32, -20)} ${P(76, 14)}Q${P(36, 4)} ${P(18, 18)}Q${P(-6, 2)} ${P(-24, 18)}Q${P(-40, 6)} ${P(-62, 14)}Z`;
  let out = shape(trunk, C.ochre, 6) + hatch(trunk, [x - 20 * s, base - 300 * s, x + 80 * s, base], { gap: 9, angle: 82 });
  const crown = [];
  for (let i = 0; i < 17; i++) {
    const a = (i / 17) * TAU;
    crown.push([x + Math.cos(a) * 168 * s, base - (352 - Math.sin(a) * 112) * s, rnd(46, 66) * s]);
  }
  crown.push([x, base - 370 * s, 130 * s], [x - 90 * s, base - 350 * s, 100 * s], [x + 90 * s, base - 350 * s, 100 * s]);
  out += blob(crown, C.dark, 6);
  let leaves = "", light = "";
  for (let i = 0; i < 330; i++) {
    const a = rnd(0, TAU), q = Math.sqrt(rnd()), lx = x + Math.cos(a) * q * 205 * s, ly = base - (356 - Math.sin(a) * q * 150) * s, l = rnd(10, 18) * s;
    const leaf = `M${pt(lx, ly)}q${pt(l * 0.5, -l)} ${pt(l * 1.3, -l * 0.2)}q${pt(-l * 0.5, l * 0.7)} ${pt(-l * 1.3, l * 0.2)}`;
    if (lx < x + 40 * s && rnd() < 0.62) light += leaf; else leaves += leaf;
  }
  out += `<path d="${light}" fill="${C.green}" stroke="${C.ink}" stroke-width="2.2"/>` + line(leaves, 2.6);
  for (let i = 0; i < 15; i++) {
    const a = i * 2.399, q = Math.sqrt((i + 0.6) / 15) * 0.86, fx = x + Math.cos(a) * q * 200 * s, fy = base - (352 - Math.sin(a) * q * 138) * s;
    out += `<circle cx="${n(fx)}" cy="${n(fy)}" r="${n(17 * s)}" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>` + line(`M${pt(fx + 5 * s, fy - 9 * s)}a${n(11 * s)} ${n(11 * s)} 0 0 1 0 ${n(18 * s)}M${pt(fx, fy - 16 * s)}q3 -8 9 -11`, 2.6);
  }
  return out;
}

function castle(x, base, s) {
  const tower = (tx, w, h, roof) => {
    const X = x + tx * s, B = base, T = base - h * s, ww = w * s, body = `M${pt(X, B)}V${n(T)}h${n(ww)}V${n(B)}Z`;
    return shape(body, C.paper, 4.5) + hatch(`M${pt(X + ww * 0.55, B)}V${n(T)}h${n(ww * 0.45)}V${n(B)}Z`, [X, T, X + ww, B], { gap: 9, angle: 40 }) +
      shape(`M${pt(X - 6 * s, T)}L${pt(X + ww / 2, T - roof * s)}L${pt(X + ww + 6 * s, T)}Z`, C.red, 4.5) + `<rect x="${n(X + ww * 0.28)}" y="${n(T + 20 * s)}" width="${n(9 * s)}" height="${n(20 * s)}" fill="${C.ink}"/>`;
  };
  return tower(-20, 34, 150, 62) + tower(62, 30, 118, 50) + tower(12, 56, 92, 0.1) + tower(24, 32, 176, 70);
}

function birds(list) {
  return line(list.map(([x, y, s]) => `M${pt(x - 34 * s, y - 10 * s)}Q${pt(x - 14 * s, y - 24 * s)} ${pt(x, y)}Q${pt(x + 14 * s, y - 24 * s)} ${pt(x + 34 * s, y - 10 * s)}`).join(""), 5);
}

/** Dois riachos que se encontram e viram um só rio. */
function confluence(y0, y1, spread) {
  const mid = y0 + (y1 - y0) * 0.36;
  const band = (pts, w0, w1) => {
    const L = [], R = [];
    pts.forEach(([x, y], i) => {
      const w = w0 + (w1 - w0) * (i / (pts.length - 1)) ** 1.6;
      L.push([x - w, y]); R.unshift([x + w, y]);
    });
    return smooth(L) + "L" + smooth(R).slice(1) + "Z";
  };
  const branch = (s) => band([[CX + s * spread, y0], [CX + s * spread * 0.62, y0 + (mid - y0) * 0.3], [CX + s * spread * 0.66, y0 + (mid - y0) * 0.62], [CX + s * 40, mid + 40]], 8, 62);
  const parts = [branch(-1), branch(1), band([[CX, mid], [CX - 40, mid + 130], [CX + 50, mid + 290], [CX - 30, y1]], 84, 260)];
  let out = parts.map((d) => `<path d="${d}" fill="${C.ink}" stroke="${C.ink}" stroke-width="12"/>`).join("");
  out += parts.map((d) => `<path d="${d}" fill="${C.sky}"/>`).join("");
  const still = out;
  const box = [CX - spread - 60, y0, CX + spread + 60, y1];
  for (const d of parts) out += hatch(d, box, { gap: 34, angle: 3, sw: 7, color: C.deep, broken: 0.6 }) + hatch(d, box, { gap: 46, angle: -3, sw: 6, color: C.white, broken: 0.72 }) + hatch(d, box, { gap: 24, angle: 1, sw: 3, broken: 0.6 });
  // No site, os traços da água correm por dentro desta máscara.
  const mask = parts.map((d) => `<path d="${d}" fill="#fff"/>`).join("");
  return { full: out, base: still, layers: [{ name: "river", motion: "river", mask: true, box: [CX - spread - 70, y0 - 10, spread * 2 + 140, H - y0 + 10], svg: mask }] };
}

function crescent(cx, cy, r) {
  const top = pt(...polar(cx, cy, r, -2.1)), bottom = pt(...polar(cx, cy, r, 2.1));
  const d = `M${top}A${r} ${r} 0 1 1 ${bottom}A${n(r * 0.9)} ${n(r * 0.9)} 0 0 0 ${top}Z`;
  let shade = "";
  for (let k = 0; k < 6; k++) {
    const rr = r * (0.93 - k * 0.05);
    shade += `M${pt(...polar(cx, cy, rr, -0.7 + k * 0.12))}A${n(rr)} ${n(rr)} 0 0 1 ${pt(...polar(cx, cy, rr, 1.25 - k * 0.1))}`;
  }
  return shape(d, C.white, 6.5) + line(shade, 5, C.grey) + line(shade, 2);
}

/** Roda de doze casas com as fases da lua. */
function moonWheel(cx, cy, R) {
  const center = (part) => sun(cx, cy, Math.round(R * 0.2), R * 0.365, { rays: 16, wavy: false, part });
  const ring = (r, fill, sw = 6) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;
  let out = ring(R, C.orange, 8) + ring(R * 0.93, C.orange, 3.5);
  let grain = "";
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * TAU;
    grain += `M${pt(...polar(cx, cy, R * 0.945, a))}L${pt(...polar(cx, cy, R * 0.985, a))}`;
  }
  out += line(grain, 2.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI / 2, a0 = a - TAU / 24, a1 = a + TAU / 24;
    const p = (r, t) => pt(...polar(cx, cy, r, t));
    const wedge = `M${p(R * 0.42, a0)}L${p(R * 0.93, a0)}A${n(R * 0.93)} ${n(R * 0.93)} 0 0 1 ${p(R * 0.93, a1)}L${p(R * 0.42, a1)}Z`;
    out += shape(wedge, i % 2 ? C.gold : C.orange, 5) + hatch(wedge, [cx - R, cy - R, cx + R, cy + R], { gap: 15, angle: i % 2 ? 48 : -42, color: i % 2 ? C.orange : C.red, sw: 2.6 });
    const [mx, my] = polar(cx, cy, R * 0.72, a), r = R * 0.115, k = Math.cos((i / 12) * TAU);
    out += `<circle cx="${n(mx)}" cy="${n(my)}" r="${n(r)}" fill="${C.ink}" stroke="${C.ink}" stroke-width="6"/>`;
    // k = 1 lua nova, k = -1 lua cheia.
    if (i !== 0) {
      const wax = i < 6 ? 1 : 0, sweep = i < 6 ? (k > 0 ? 0 : 1) : k > 0 ? 1 : 0;
      out += `<path d="M${pt(mx, my - r)}A${n(r)} ${n(r)} 0 0 ${wax} ${pt(mx, my + r)}A${n(Math.max(0.1, Math.abs(k) * r))} ${n(r)} 0 0 ${sweep} ${pt(mx, my - r)}Z" fill="${C.white}"/>`;
    }
  }
  out += ring(R * 0.42, C.sky, 6) + ring(R * 0.385, C.sky, 3);
  const box = square(cx, cy, R + 14), inner = square(cx, cy, R * 0.365 + 14);
  return {
    full: out + center("all"),
    layers: [
      { name: "wheel", motion: "wheel", box, svg: out },
      { name: "rays", motion: "spin-back", box: inner, svg: center("rays") },
      { name: "face", motion: "still", box: inner, svg: center("face") },
      sunBlink(cx, cy, Math.round(R * 0.2), C.yellow),
    ],
  };
}

/** Fogo de artifício: riscos afilados que terminam em contas. */
function firework(x, y, r, rays, streak, bead) {
  let out = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * TAU + 0.1, reach = r * (i % 2 ? 0.72 : 0.94), root = r * 0.2;
    out += shape(poly([polar(x, y, root, a - 0.09), polar(x, y, reach * 0.86, a - 0.035), polar(x, y, reach * 0.86, a + 0.035), polar(x, y, root, a + 0.09)]), streak, 1.4);
    const [bx, by] = polar(x, y, reach, a);
    out += `<circle cx="${n(bx)}" cy="${n(by)}" r="${n(r * 0.05 + 2)}" fill="${i % 2 ? streak : bead}" stroke="${C.ink}" stroke-width="3.5"/>`;
  }
  return out + star(x, y, r * 0.15, 6, bead);
}

const movingFirework = (name, x, y, r, ...rest) => moving(name, "burst", square(x, y, r + 20), firework(x, y, r, ...rest));

/** Barquinho de oferenda, com flores brancas e uma vela acesa. */
function movingBoat(name, x, y, s) {
  const P = (a, b) => pt(x + a * s, y + b * s);
  const hull = `M${P(-105, -26)}Q${P(0, 8)} ${P(105, -26)}Q${P(78, 34)} ${P(40, 38)}L${P(-40, 38)}Q${P(-78, 34)} ${P(-105, -26)}Z`;
  const flowers = [-62, -34, 32, 60].map((a) => rose(x + a * s, y - 26 * s, 17 * s, C.white)).join("");
  const candle = shape(`M${P(-9, -4)}V${n(y - 66 * s)}h${n(18 * s)}V${n(y - 4 * s)}Z`, C.white, 3.5)
    + `<circle cx="${n(x)}" cy="${n(y - 88 * s)}" r="${n(34 * s)}" fill="#f7e27a" opacity="0.35"/>`
    + shape(`M${P(0, -114)}Q${P(16, -84)} ${P(0, -68)}Q${P(-16, -84)} ${P(0, -114)}Z`, C.yellow, 3.5);
  const svg = candle + flowers + shape(hull, C.sky, 5) + line(`M${P(-92, -6)}Q${P(0, 24)} ${P(92, -6)}`, 3.2)
    + line(`M${P(-120, 42)}q${pt(30 * s, -9 * s)} ${pt(60 * s, 0)}t${pt(60 * s, 0)}t${pt(60 * s, 0)}t${pt(60 * s, 0)}`, 5, C.white);
  return moving(name, "drift", [x - 135 * s, y - 135 * s, 270 * s, 195 * s], svg);
}

function palm(x, base, s) {
  const P = (a, b) => pt(x + a * s, base + b * s);
  const trunk = `M${P(-26, 10)}Q${P(-34, -210)} ${P(34, -400)}L${P(58, -392)}Q${P(4, -200)} ${P(26, 10)}Z`;
  let rings = "";
  for (let i = 1; i < 12; i++) { const t = i / 12; rings += `M${P(-28 + 66 * t * t, -400 * t)}q${pt(18 * s, 9 * s)} ${pt(42 * s, 2 * s)}`; }
  let out = shape(trunk, C.ochre, 5.5) + line(rings, 3);
  const [hx, hy] = [x + 46 * s, base - 398 * s];
  for (const [dx, dy, sag] of [[-250, 40, 150], [-200, -90, 130], [-80, -170, 90], [90, -165, 90], [215, -80, 130], [250, 50, 150], [-130, 130, 90], [140, 140, 90]]) {
    const [tx, ty] = [hx + dx * s, hy + dy * s], [mx, my] = [hx + dx * 0.5 * s, hy + (dy * 0.5 - sag) * s];
    out += shape(`M${pt(hx, hy)}Q${pt(mx, my - 22 * s)} ${pt(tx, ty)}Q${pt(mx, my + 62 * s)} ${pt(hx, hy)}Z`, dx < 0 ? C.green : C.dark, 4.5);
    let cuts = `M${pt(hx, hy)}Q${pt(mx, my + 14 * s)} ${pt(tx, ty)}`;
    for (let i = 2; i < 9; i++) {
      const t = i / 9, q = (a, b, c) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
      cuts += `M${pt(q(hx, mx, tx), q(hy, my + 14 * s, ty))}l${pt(Math.sign(dx) * 7 * s, 22 * s)}`;
    }
    out += line(cuts, 2.6);
  }
  return out + [[-14, 14], [16, 18], [0, 34]].map(([a, b]) => `<circle cx="${n(hx + a * s)}" cy="${n(hy + b * s)}" r="${n(17 * s)}" fill="${C.ochre}" stroke="${C.ink}" stroke-width="4"/>`).join("");
}

function sunflower(x, y, r) {
  const lean = rnd(-18, 18);
  let out = line(`M${pt(x, y)}Q${pt(x + lean, y + r * 3)} ${pt(x + lean, H + 40)}`, 15) + line(`M${pt(x, y)}Q${pt(x + lean, y + r * 3)} ${pt(x + lean, H + 40)}`, 8, C.dark);
  for (const s of [-1, 1]) {
    const ly = y + r * (s > 0 ? 2 : 2.6), lx = x + lean * 0.7;
    out += shape(`M${pt(lx, ly)}Q${pt(lx + s * r * 0.7, ly - r)} ${pt(lx + s * r * 1.6, ly - r * 0.5)}Q${pt(lx + s * r, ly + r * 0.35)} ${pt(lx, ly)}Z`, C.dark, 4) + line(`M${pt(lx, ly)}L${pt(lx + s * r * 1.2, ly - r * 0.4)}`, 2.4);
  }
  for (const [count, reach, fill] of [[16, 1, C.gold], [14, 0.86, C.yellow]]) for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU + (fill === C.gold ? 0.2 : 0);
    out += shape(`M${pt(...polar(x, y, r * 0.35, a - 0.3))}Q${pt(...polar(x, y, r * 0.8, a - 0.26))} ${pt(...polar(x, y, r * reach, a))}Q${pt(...polar(x, y, r * 0.8, a + 0.26))} ${pt(...polar(x, y, r * 0.35, a + 0.3))}Z`, fill, 3.4);
  }
  out += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.42)}" fill="#6d4526" stroke="${C.ink}" stroke-width="4.5"/>`;
  let seeds = "";
  for (let i = 1; i < 22; i++) seeds += `M${pt(...polar(x, y, Math.sqrt(i / 22) * r * 0.36, i * 2.399))}l3 3`;
  return out + line(seeds, 4);
}

function cottage(x, base, s) {
  const P = (a, b) => pt(x + a * s, base + b * s);
  const wall = `M${P(-70, 12)}V${n(base - 70 * s)}H${n(x + 70 * s)}V${n(base + 12 * s)}Z`;
  return shape(`M${P(34, -100)}v${n(-62 * s)}h${n(24 * s)}v${n(70 * s)}Z`, C.paper, 4.5) + shape(wall, C.paper, 5)
    + shape(`M${P(-92, -64)}L${P(-52, -136)}L${P(52, -136)}L${P(92, -64)}Z`, C.red, 5) + hatch(`M${P(-92, -64)}L${P(-52, -136)}L${P(52, -136)}L${P(92, -64)}Z`, [x - 92 * s, base - 136 * s, x + 92 * s, base - 64 * s], { gap: 13, angle: 78 })
    + shape(`M${P(-14, 12)}v${n(-54 * s)}h${n(28 * s)}v${n(54 * s)}Z`, C.wine, 4) + [-52, 30].map((a) => shape(`M${P(a, -42)}h${n(22 * s)}v${n(24 * s)}h${n(-22 * s)}Z`, C.yellow, 3.6)).join("");
}

/** Portal de pedra. O desenho visto por dentro recebe o centro e a base do vão. */
function gate(x, base, w, h, view) {
  const id = `c${ids++}`, r = w / 2, t = w * 0.17 + 14, top = base - h + r;
  const arch = (e) => `M${pt(x - r - e, base)}V${n(top)}A${n(r + e)} ${n(r + e)} 0 0 1 ${pt(x + r + e, top)}V${n(base)}Z`;
  let joints = "";
  for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI; joints += `M${pt(...polar(x, top, r, a))}L${pt(...polar(x, top, r + t, a))}`; }
  for (let y = top + 62; y < base - 20; y += 62) for (const s of [-1, 1]) joints += `M${pt(x + s * r, y)}h${n(s * t)}`;
  return shape(arch(t), C.paper, 6.5) + hatch(`M${pt(x + r, top)}h${n(t)}V${n(base)}h${n(-t)}Z`, [x + r, top, x + r + t, base], { gap: 12, angle: 40 }) + line(joints, 3.4)
    + `<clipPath id="${id}"><path d="${arch(0)}"/></clipPath><g clip-path="url(#${id})">${view(x, base)}</g>` + shape(arch(0), "none", 6);
}

/** Cortina com pregas no alto do salão. */
function valance() {
  let out = "";
  const count = 8, w = (W + 80) / count;
  for (let i = 0; i < count; i++) {
    const x = -40 + i * w, d = `M${pt(x, -40)}V120Q${pt(x + w / 2, 290)} ${pt(x + w, 120)}V-40Z`;
    out += shape(d, C.red, 6.5);
    let folds = "";
    for (let k = 1; k < 5; k++) folds += `M${pt(x + 10, 120 - k * 40)}Q${pt(x + w / 2, 290 - k * 52)} ${pt(x + w - 10, 120 - k * 40)}`;
    out += line(folds, 4, C.wine) + line(`M${pt(x, 120)}Q${pt(x + w / 2, 290)} ${pt(x + w, 120)}`, 20) + line(`M${pt(x, 120)}Q${pt(x + w / 2, 290)} ${pt(x + w, 120)}`, 11, C.yellow);
  }
  for (let i = 0; i <= count; i++) {
    const x = -40 + i * w;
    out += shape(`M${pt(x - 20, 110)}h40l12 110h-64Z`, C.yellow, 5) + line(`M${pt(x - 12, 150)}v66M${pt(x, 150)}v68M${pt(x + 12, 150)}v66`, 3) + `<circle cx="${n(x)}" cy="112" r="22" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/>`;
  }
  return out;
}

function pine(x, base, s) {
  let out = shape(`M${pt(x - 10 * s, base)}v${n(-40 * s)}h${n(20 * s)}v${n(40 * s)}Z`, C.ochre, 4);
  for (let i = 0; i < 4; i++) {
    const y = base - (26 + i * 48) * s, w = (78 - i * 15) * s, h = 84 * s;
    const d = `M${pt(x, y - h)}L${pt(x + w, y)}Q${pt(x + w * 0.5, y - 12 * s)} ${pt(x, y + 4 * s)}Q${pt(x - w * 0.5, y - 12 * s)} ${pt(x - w, y)}Z`;
    out += shape(d, C.dark, 4.5) + hatch(d, [x, y - h, x + w, y], { gap: 10, angle: 64 });
    out += shape(`M${pt(x, y - h)}L${pt(x - w * 0.62, y - h * 0.38)}Q${pt(x - w * 0.3, y - h * 0.5)} ${pt(x - w * 0.1, y - h * 0.34)}Q${pt(x + w * 0.1, y - h * 0.56)} ${pt(x + w * 0.32, y - h * 0.68)}Z`, C.white, 3);
  }
  return out;
}

/** Lanterna no alto do pico: a estrela de dentro brilha. */
function lantern(x, base, s) {
  const P = (a, b) => pt(x + a * s, base + b * s);
  const cy = base - 150 * s;
  const post = shape(`M${P(-8, 20)}V${n(base - 60 * s)}h${n(16 * s)}V${n(base + 20 * s)}Z`, C.ochre, 4.5);
  const frame = post + line(`M${P(-24, -232)}a${n(24 * s)} ${n(24 * s)} 0 0 1 ${pt(48 * s, 0)}`, 6)
    + shape(`M${P(-62, -200)}L${P(0, -246)}L${P(62, -200)}Z`, C.wine, 5.5) + shape(`M${P(-50, -200)}L${P(-60, -84)}H${n(x + 60 * s)}L${P(50, -200)}Z`, "#29406b", 5.5)
    + shape(`M${P(-68, -84)}H${n(x + 68 * s)}V${n(base - 60 * s)}H${n(x - 68 * s)}Z`, C.wine, 5.5);
  let glow = "";
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; glow += `M${pt(...polar(x, cy, 92 * s, a))}L${pt(...polar(x, cy, (i % 2 ? 130 : 158) * s, a))}`; }
  const light = line(glow, 11) + line(glow, 6, C.yellow) + star(x, cy + 6 * s, 46 * s, 6);
  return { full: frame + light, base: frame, layers: [{ name: "light", motion: "glow", box: square(x, cy, 170 * s), svg: light }] };
}

function watchtower(x, base, s) {
  const w = 74 * s, h = 400 * s, top = base - h;
  const body = `M${pt(x - w * 1.08, base)}L${pt(x - w * 0.9, top)}H${n(x + w * 0.9)}L${pt(x + w * 1.08, base)}Z`;
  let out = shape(body, C.grey, 6) + hatch(`M${pt(x + w * 0.2, top)}H${n(x + w * 0.9)}L${pt(x + w * 1.08, base)}H${n(x + w * 0.2)}Z`, [x, top, x + w * 1.1, base], { gap: 12, angle: 40 });
  let crown = `M${pt(x - w * 1.2, top + 30 * s)}V${n(top - 60 * s)}`;
  for (let i = 0; i < 3; i++) crown += `h${n(w * 0.48)}v${n(34 * s)}h${n(w * 0.48)}v${n(-34 * s)}`;
  crown = crown.replace(/h[^h]*$/, "") + `V${n(top + 30 * s)}Z`;
  out += shape(crown, C.grey, 6);
  let bricks = "";
  for (let i = 0; i < 26; i++) bricks += `M${pt(x + rnd(-0.85, 0.5) * w, rnd(top + 50, base - 30))}h${n(rnd(16, 34))}`;
  const windowAt = (y) => shape(`M${pt(x - 13 * s, y)}v${n(-34 * s)}a${n(13 * s)} ${n(13 * s)} 0 0 1 ${n(26 * s)} 0v${n(34 * s)}Z`, C.yellow, 4.5);
  return out + line(bricks, 3) + windowAt(top + 120 * s) + windowAt(top + 250 * s);
}

function pond(cx, cy, rx, ry) {
  const d = `M${pt(cx - rx, cy)}C${pt(cx - rx, cy - ry * 1.3)} ${pt(cx + rx, cy - ry * 1.3)} ${pt(cx + rx, cy)}C${pt(cx + rx, cy + ry * 1.3)} ${pt(cx - rx, cy + ry * 1.3)} ${pt(cx - rx, cy)}Z`;
  const box = [cx - rx, cy - ry, cx + rx, cy + ry];
  return shape(d, "#6f9cba", 6.5) + hatch(d, box, { gap: 26, angle: 1, sw: 6, color: C.white, broken: 0.72 }) + hatch(d, box, { gap: 20, angle: -1, sw: 3, broken: 0.6 });
}

const scenes = {
  road: () => {
    seed = 11;
    return [
      sky(C.sky, "#a6d5df"),
      movingCloud("cloud-1", 230, 250, 520, 170), movingCloud("cloud-2", 1640, 210, 560, 180), movingCloud("cloud-3", 2230, 430, 480, 170), movingCloud("cloud-4", 330, 620, 420, 120),
      movingSun(CX, 390, 158, 330),
      birds([[1330, 420, 1], [1420, 370, 0.8], [1395, 480, 0.6]]),
      plane("mountains", 560, mountains(1010, [[250, 700, 330], [2080, 640, 380], [1500, 690, 330], [620, 770, 270], [1160, 740, 290], [1800, 800, 240], [880, 850, 200]], C.sky, C.deep)),
      plane("land", 680,
      hill([[-40, 930], [300, 890], [700, 950], [1100, 900], [1600, 945], [2100, 880], [2440, 930]], C.green, "#a9b65c", { ticks: 210, depth: 190 }),
      castle(1190, 912, 0.95),
      hill([[-40, 1040], [420, 1090], [900, 1035], [1400, 1100], [1900, 1030], [2440, 1090]], C.dark, C.green, { ticks: 240, depth: 200 }),
      hill([[-40, 1190], [500, 1140], [1000, 1200], [1600, 1150], [2440, 1220]], C.green, "#a9b65c", { ticks: 330, depth: 420, flowers: 26 }),
      road([[1000, 922], [930, 975], [1010, 1030], [1060, 1090], [900, 1170], [780, 1270], [900, 1420], [1000, 1640]], 9, 175)),
      plane("roses", 1400, garland([[-20, 1560], [220, 1510], [470, 1580], [640, 1640]], 62), garland([[1330, 1640], [1600, 1540], [1950, 1580], [2420, 1500]], 62)),
    ];
  },
  garden: () => {
    seed = 23;
    return [
      sky(C.yellow, "#f5e27c"),
      movingSun(2130, 190, 120, 300, { fill: C.white, face: false }),
      movingCloud("cloud-1", 1650, 420, 440, 120, C.white), cloud(150, 330, 460, 140, C.white),
      movingStar("star-1", CX, 285, 78), movingStar("star-2", CX - 165, 320, 32, 8, C.white), movingStar("star-3", CX + 165, 320, 32, 8, C.white),
      mountains(1020, [[120, 720, 330], [1720, 660, 380], [2230, 720, 330], [1400, 790, 260], [520, 820, 240]], C.sky, C.deep),
      hill([[-40, 960], [350, 990], [CX, 850], [1350, 985], [1900, 930], [2440, 980]], C.green, "#a9b65c", { ticks: 280, depth: 230 }),
      tree(CX, 868, 0.92),
      hill([[-40, 1110], [500, 1060], [1000, 1110], [1600, 1050], [2440, 1120]], C.dark, C.green, { ticks: 230, depth: 200 }),
      hill([[-40, 1230], [600, 1200], [1200, 1240], [1800, 1180], [2440, 1240]], C.green, "#a9b65c", { ticks: 330, depth: 400, flowers: 34 }),
      road([[CX + 20, 880], [CX - 20, 940], [CX + 50, 1030], [CX - 30, 1150], [CX + 10, 1330], [CX - 40, 1640]], 12, 190),
      pillar(CX - 310, 390, 1240, 118, "#2a2528", C.grey), pillar(CX + 310, 390, 1240, 118, C.paper, C.ink),
      garland([[CX - 400, 245], [CX - 230, 232], [CX - 90, 175], [CX + 90, 175], [CX + 230, 232], [CX + 400, 245]], 58, 1.1),
      garland([[CX - 372, 260], [CX - 385, 390], [CX - 365, 540]], 46), garland([[CX + 372, 260], [CX + 385, 390], [CX + 365, 500]], 46),
      garland([[-20, 1530], [260, 1570], [520, 1510], [640, 1640]], 62), garland([[1120, 1640], [1450, 1540], [1900, 1580], [2420, 1510]], 62),
    ];
  },
  union: () => {
    seed = 53;
    return [
      sky("#e9a56f", "#f2c08f"),
      movingCloud("cloud-1", 170, 300, 460, 150), movingCloud("cloud-2", 1530, 250, 500, 160), movingCloud("cloud-3", 2180, 400, 520, 170),
      movingSun(CX - 165, 320, 92, 190, { rays: 24 }), crescent(CX + 190, 320, 118),
      movingStar("star-1", CX + 20, 180, 30, 8, C.white), movingStar("star-2", CX + 345, 225, 28, 8, C.white), movingStar("star-3", CX + 340, 440, 24, 8, C.white),
      birds([[1330, 520, 0.9], [1410, 480, 0.9]]),
      mountains(1010, [[90, 740, 300], [2230, 680, 360], [1760, 730, 330], [1420, 800, 250], [420, 830, 220], [CX, 800, 240]], C.sky, C.deep),
      hill([[-40, 930], [420, 880], [CX, 925], [1300, 880], [1900, 930], [2440, 890]], C.green, "#a9b65c", { ticks: 260, depth: 210 }),
      hill([[-40, 1090], [500, 1050], [CX, 1085], [1500, 1040], [2440, 1100]], C.dark, C.green, { ticks: 220, depth: 200 }),
      hill([[-40, 1220], [600, 1190], [1200, 1230], [1800, 1180], [2440, 1240]], C.green, "#a9b65c", { ticks: 320, depth: 400, flowers: 30 }),
      confluence(915, 1650, 430),
      tree(CX - 215, 935, 0.72), tree(CX + 215, 935, 0.72),
      garland([[CX - 180, 655], [CX - 95, 735], [CX, 760], [CX + 95, 735], [CX + 180, 655]], 50, 1.1),
      garland([[-20, 1540], [240, 1570], [460, 1520], [560, 1640]], 62), garland([[1180, 1640], [1480, 1540], [1900, 1580], [2420, 1500]], 62),
    ];
  },
  wheel: () => {
    seed = 37;
    const stars = [[110, 120, 44], [380, 560, 34], [1430, 130, 46], [1700, 330, 34], [1980, 120, 52], [2280, 300, 40], [1500, 640, 30], [2120, 560, 32], [90, 480, 30]];
    return [
      sky("#5f9fb6", "#7fb8ca"),
      ...stars.map(([x, y, r]) => star(x, y, r, 8, C.white)),
      movingCloud("cloud-1", 300, 330, 480, 190), movingCloud("cloud-2", 1400, 390, 500, 190), movingCloud("cloud-3", 2150, 430, 560, 180), movingCloud("cloud-4", 1800, 660, 420, 130),
      mountains(1080, [[180, 830, 300], [2200, 770, 340], [1800, 850, 280], [1430, 880, 230]], C.grey, "#8d8480"),
      water(1060, 1660),
      moonWheel(CX, 470, 330),
      movingCloud("cloud-5", CX - 330, 800, 520, 200), movingCloud("cloud-6", CX + 340, 815, 540, 210), movingCloud("cloud-7", CX, 880, 520, 180),
      hill([[-40, 1420], [350, 1380], [700, 1490], [1100, 1560], [1600, 1500], [2050, 1390], [2440, 1420]], C.dark, C.green, { ticks: 190, depth: 220, flowers: 12 }),
    ];
  },
  eve: () => {
    seed = 61;
    const night = "#29406b";
    return [
      sky(night, "#3a5585"),
      ...[[90, 130, 18], [330, 330, 14], [560, 90, 16], [1180, 130, 18], [1330, 420, 14], [1500, 110, 20], [1720, 480, 16], [2010, 90, 18], [2300, 420, 16], [150, 560, 16], [1120, 640, 14], [2140, 620, 14]].map(([x, y, r]) => nightStar(x, y, r, 0)),
      movingFirework("firework-1", CX, 350, 250, 20, C.yellow, C.red),
      movingFirework("firework-2", CX - 250, 620, 130, 14, C.white, C.orange),
      movingFirework("firework-3", CX + 260, 640, 145, 14, C.gold, "#ee9db0"),
      movingFirework("firework-4", 1640, 300, 200, 18, "#ee9db0", C.white),
      movingFirework("firework-5", 2130, 380, 170, 16, C.sky, C.yellow),
      movingFirework("firework-6", 250, 330, 170, 16, C.orange, C.yellow),
      mountains(930, [[60, 760, 260], [2330, 720, 330], [1950, 800, 230]], "#5d6f94", "#3d4d74", false),
      water(920, 1660, "#4a83a3"),
      ...[["boat-1", CX - 170, 1090, 0.8], ["boat-2", CX + 200, 1180, 1.05], ["boat-3", 1560, 1080, 0.75], ["boat-4", 1790, 1210, 0.95], ["boat-5", 460, 1250, 0.9]].map((args) => movingBoat(...args)),
      hill([[-40, 1380], [350, 1350], [800, 1430], [1250, 1400], [1750, 1350], [2440, 1290]], C.yellow, C.ochre, { ticks: 260, depth: 260, grass: false }),
      palm(2060, 1400, 1.25), palm(2260, 1440, 1), palm(60, 1430, 1.05),
      ...[[470, 1490, 32], [600, 1540, 38], [760, 1510, 30], [930, 1560, 36], [1090, 1500, 30], [1400, 1510, 34], [1580, 1550, 36], [1820, 1500, 30]].map(([x, y, r], i) => rose(x, y, r, i % 3 ? C.white : "#ee9db0")),
    ];
  },
  dawn: () => {
    seed = 83;
    return [
      sky("#efb29c", "#f8d3bf"),
      movingSun(CX, 590, 215, 470, { rays: 32 }),
      movingCloud("cloud-1", 210, 250, 480, 150, C.white), movingCloud("cloud-2", 1560, 220, 520, 150, C.white), movingCloud("cloud-3", 2180, 430, 500, 160, C.white),
      birds([[1400, 460, 1], [1500, 410, 0.8], [1330, 390, 0.6], [330, 500, 0.8]]),
      plane("mountains", 560, mountains(960, [[140, 700, 320], [1720, 700, 340], [2230, 650, 360], [1370, 780, 240]], "#c9a5b4", "#94708c")),
      plane("land", 600,
        hill([[-40, 830], [400, 790], [CX, 650], [1280, 800], [1800, 850], [2440, 800]], C.green, "#a9b65c", { ticks: 260, depth: 300 }),
        cottage(1230, 812, 1),
        hill([[-40, 1010], [500, 960], [1050, 1040], [1650, 980], [2440, 1050]], C.dark, C.green, { ticks: 230, depth: 200 }),
        hill([[-40, 1180], [600, 1140], [1200, 1190], [1800, 1130], [2440, 1190]], C.gold, C.yellow, { ticks: 330, depth: 420 })),
      plane("flowers", 1090, ...Array.from({ length: 34 }, (_, i) => {
        const row = i < 15 ? 0 : 1;
        const x = row ? (i - 15) * 132 - 20 + rnd(-24, 24) : i * 172 + 20 + rnd(-40, 40);
        return sunflower(x, (row ? 1430 : 1260) + rnd(-40, 40), row ? rnd(58, 74) : rnd(36, 46));
      })),
    ];
  },
  gates: () => {
    seed = 97;
    const base = 960;
    return [
      sky("#b49cbd", "#c9b6cf"),
      movingCloud("cloud-1", 200, 270, 480, 160), movingCloud("cloud-2", 1540, 230, 520, 170), movingCloud("cloud-3", 2200, 440, 500, 170),
      movingStar("star-1", CX, 190, 74), movingStar("star-2", CX - 250, 300, 40, 8, C.white), movingStar("star-3", CX + 250, 300, 40, 8, C.white),
      mountains(1000, [[110, 760, 300], [1500, 720, 330], [2260, 700, 350], [1880, 790, 260]], "#cdb9c6", "#8b7391"),
      hill([[-40, 940], [400, 900], [CX, 935], [1300, 900], [1900, 945], [2440, 900]], C.green, "#a9b65c", { ticks: 270, depth: 230 }),
      gate(CX - 250, base, 200, 430, (x, y) => `<rect x="${x - 120}" y="${y - 500}" width="240" height="520" fill="#29406b"/>` + nightStar(x - 45, y - 300, 16, 0) + nightStar(x + 45, y - 190, 13, 0) + nightStar(x - 30, y - 130, 11, 0) + crescent(x + 5, y - 340, 44)),
      gate(CX, base, 224, 520, (x, y) => `<rect x="${x - 130}" y="${y - 600}" width="260" height="620" fill="${C.sky}"/>` + sun(x, y - 370, 42, 88, { rays: 16, face: false, wavy: false }) + mountains(y, [[x + 20, y - 200, 130]], C.sky, C.deep)),
      gate(CX + 250, base, 200, 430, (x, y) => `<rect x="${x - 120}" y="${y - 500}" width="240" height="520" fill="#efb29c"/>` + star(x, y - 330, 50) + birds([[x - 40, y - 210, 0.5], [x + 35, y - 180, 0.4]])),
      hill([[-40, 1180], [480, 1150], [CX, 1190], [1350, 1140], [1900, 1190], [2440, 1140]], C.dark, C.green, { ticks: 320, depth: 420, flowers: 24 }),
      road([[CX - 250, base], [CX - 265, 1030], [CX - 190, 1120], [CX - 70, 1210], [CX - 10, 1300]], 60, 100),
      road([[CX + 250, base], [CX + 265, 1030], [CX + 190, 1120], [CX + 70, 1210], [CX + 10, 1300]], 60, 100),
      road([[CX, base], [CX - 12, 1080], [CX + 10, 1200], [CX - 10, 1340], [CX, 1640]], 64, 240),
      garland([[-20, 1540], [240, 1570], [440, 1530], [540, 1640]], 62), garland([[1200, 1640], [1480, 1540], [1900, 1580], [2420, 1500]], 62),
    ];
  },
  hall: () => {
    seed = 103;
    const floor = 1080, tiles = [];
    // Piso em perspectiva, com o ponto de fuga atrás da janela.
    const rows = [0, 34, 78, 136, 212, 312, 446, 620].map((y) => floor + y);
    const at = (i, y) => CX + i * 150 * (0.55 + (y - floor) / 330);
    for (let r = 0; r < rows.length - 1; r++) for (let i = -20; i < 20; i++) {
      const [a, b] = [rows[r], rows[r + 1]];
      tiles.push(shape(poly([[at(i, a), a], [at(i + 1, a), a], [at(i + 1, b), b], [at(i, b), b]]), (i + r) % 2 ? C.paper : "#35303a", 3.5));
    }
    const bricks = [];
    for (let y = 60, r = 0; y < floor; y += 92, r++) for (let x = (r % 2) * 110 - 60; x < W; x += 220) {
      if (rnd() < 0.36) bricks.push(`M${pt(x, y)}h${n(rnd(90, 180))}M${pt(x, y)}v${n(rnd(40, 80))}`);
    }
    return [
      `<rect x="-40" y="-40" width="${W + 80}" height="${H + 80}" fill="#d9b778"/>` + line(bricks.join(""), 3, C.ochre),
      shape(`M-40 ${floor - 46}H${W + 40}V${floor}H-40Z`, C.wine, 6),
      ...tiles,
      gate(CX, floor - 60, 470, 800, (x, y) => `<rect x="${x - 260}" y="${y - 900}" width="520" height="920" fill="#5f9fb6"/>` + cloud(x - 130, y - 200, 330, 120) + cloud(x + 150, y - 130, 320, 120)),
      movingSun(CX, 510, 104, 205, { rays: 24 }),
      movingStar("star-1", CX - 165, 330, 26, 8, C.white), movingStar("star-2", CX + 165, 330, 26, 8, C.white), movingStar("star-3", CX, 262, 20, 8, C.white),
      ...[1500, 2020].flatMap((x, i) => [
        gate(x, floor - 60, 270, 620, (cx, y) => `<rect x="${cx - 160}" y="${y - 700}" width="320" height="720" fill="${i ? "#29406b" : "#efb29c"}"/>` + (i ? crescent(cx, y - 420, 70) + nightStar(cx - 70, y - 250, 20, 0) + nightStar(cx + 60, y - 180, 16, 0) : tree(cx, y + 10, 0.55))),
      ]),
      pillar(CX - 350, 330, floor + 40, 104, "#2a2528", C.grey), pillar(CX + 350, 330, floor + 40, 104, C.paper, C.ink),
      pillar(1760, 330, floor + 40, 104, "#2a2528", C.grey), pillar(2290, 330, floor + 40, 104, C.paper, C.ink), pillar(110, 330, floor + 40, 104, C.paper, C.ink),
      valance(),
    ];
  },
  peak: () => {
    seed = 113;
    return [
      sky("#8fa3a8", "#a9babd"),
      movingStar("star-1", CX - 280, 190, 36, 8, C.white), movingStar("star-2", CX + 270, 170, 32, 8, C.white), movingStar("star-3", 1500, 260, 40, 8, C.white), movingStar("star-4", 2060, 160, 46, 8, C.white), movingStar("star-5", 200, 330, 34, 8, C.white),
      mountains(1240, [[170, 620, 420], [1540, 560, 480], [2200, 480, 520]], "#a9b3b8", "#6c7b84"),
      mountains(1330, [[CX, 520, 600]], C.grey, "#77706f"),
      movingCloud("cloud-1", 330, 850, 520, 170), movingCloud("cloud-2", 1400, 870, 560, 180), movingCloud("cloud-3", 2050, 820, 520, 170),
      { ...lantern(CX, 520, 1.3) },
      hill([[-40, 1240], [420, 1190], [CX, 1270], [1350, 1200], [1950, 1260], [2440, 1190]], C.white, C.grey, { ticks: 200, depth: 260, grass: false }),
      ...[[90, 1330, 1], [260, 1290, 0.8], [420, 1370, 1.1], [1290, 1350, 1.1], [1480, 1300, 0.85], [1640, 1390, 1.2], [1900, 1330, 0.95], [2100, 1390, 1.15], [2320, 1320, 1]].map(([x, y, s]) => pine(x, y, s)),
      hill([[-40, 1430], [500, 1390], [CX, 1450], [1500, 1400], [2440, 1450]], C.white, C.grey, { ticks: 160, depth: 200, grass: false }),
      road([[CX - 20, 1262], [CX + 60, 1300], [CX - 50, 1370], [CX + 40, 1470], [CX - 30, 1640]], 14, 150),
      ...[[560, 1560, 1.5], [1180, 1580, 1.6], [2230, 1580, 1.6], [120, 1590, 1.6]].map(([x, y, s]) => pine(x, y, s)),
    ];
  },
  lost: () => {
    seed = 127;
    return [
      sky("#3f6189", "#54779f"),
      ...[["star-1", CX - 290, 170, 34], ["star-2", CX + 300, 210, 38], ["star-3", 1480, 160, 44], ["star-4", 1880, 330, 36], ["star-5", 2230, 160, 44], ["star-6", 200, 260, 40]].map(([name, x, y, r]) => movingStar(name, x, y, r, 8, C.white)),
      moonProfile(CX, 390, 190),
      movingCloud("cloud-1", 1600, 560, 480, 140, "#b9c4d3", "#7f90a8"), movingCloud("cloud-2", 180, 580, 460, 140, "#b9c4d3", "#7f90a8"), movingCloud("cloud-3", 2200, 480, 460, 150, "#b9c4d3", "#7f90a8"),
      mountains(1010, [[130, 790, 300], [CX, 780, 260], [1560, 740, 330], [2180, 700, 370]], "#7f9ab5", "#4c6a8c", false),
      hill([[-40, 950], [400, 910], [CX, 960], [1300, 905], [1900, 950], [2440, 900]], "#6f8a5a", "#87a06d", { ticks: 280, depth: 230 }),
      watchtower(CX - 285, 1080, 1), watchtower(CX + 285, 1080, 1),
      hill([[-40, 1130], [500, 1090], [1000, 1140], [1600, 1080], [2440, 1150]], "#466045", "#6f8a5a", { ticks: 330, depth: 420 }),
      road([[CX + 10, 962], [CX - 40, 1020], [CX + 50, 1100], [CX - 50, 1210], [CX + 40, 1340]], 10, 110),
      hill([[-40, 1400], [400, 1350], [CX, 1300], [1300, 1360], [1900, 1330], [2440, 1390]], C.dark, "#6f8a5a", { ticks: 200, depth: 260 }),
      pond(CX, 1480, 420, 100),
    ];
  },
};

/** Estrela da noite: pontas finas, as quatro principais mais longas. */
function nightStar(x, y, r, sw = 2) {
  const p = [];
  for (let i = 0; i < 16; i++) p.push(polar(x, y, i % 2 ? r * 0.27 : i % 4 ? r * 0.52 : r, (i / 16) * TAU - Math.PI / 2));
  return shape(poly(p), "#f7e27a", sw);
}

/** Lua crescente de perfil, com um leve sorriso, voltada para uma estrela. */
function moonProfile(cx, cy, r) {
  const u = r / 100, P = (x, y) => pt(cx + x * u, cy + y * u);
  const body = `M${P(-50, -86.6)}A${r} ${r} 0 1 1 ${P(-78, 62.6)}`
    + `C${P(-52, 76)} ${P(-12, 76)} ${P(10, 54)}`
    + `Q${P(15, 48)} ${P(9, 44)}Q${P(3, 38)} ${P(11, 32)}`
    + `Q${P(14, 29)} ${P(8, 27)}Q${P(4, 23)} ${P(12, 20)}`
    + `Q${P(3, 18)} ${P(6, 14)}Q${P(9, 11)} ${P(8, 8)}`
    + `Q${P(-6, 7)} ${P(-4, 1)}Q${P(8, -10)} ${P(13, -22)}`
    + `Q${P(10, -28)} ${P(14, -36)}C${P(14, -62)} ${P(-14, -82)} ${P(-50, -86.6)}Z`;
  let shade = "";
  for (let k = 0; k < 5; k++) {
    const rr = r * (0.93 - k * 0.05);
    shade += `M${pt(...polar(cx, cy, rr, -0.85 + k * 0.14))}A${n(rr)} ${n(rr)} 0 0 1 ${pt(...polar(cx, cy, rr, 1.45 - k * 0.16))}`;
  }
  return shape(body, C.yellow, 6.5) + line(shade, 5, C.gold) + line(shade, 2)
    // Sobrancelha, pálpebra com cílios e olhar sereno.
    + line(`M${P(20, -31)}Q${P(31, -40)} ${P(44, -31)}`, 5)
    + shape(`M${P(20, -14)}Q${P(27, -24)} ${P(41, -15)}Q${P(30, -8)} ${P(20, -14)}Z`, C.white, 3.6)
    + `<circle cx="${n(cx + 26.5 * u)}" cy="${n(cy - 15 * u)}" r="${n(4 * u)}" fill="${C.ink}"/>`
    + line(`M${P(18, -15)}Q${P(27, -26)} ${P(45, -16)}M${P(22, -20)}l${pt(-5 * u, -4 * u)}M${P(28, -22.5)}l${pt(-2 * u, -5 * u)}`, 3.4)
    + line(`M${P(5, 6)}Q${P(11, 0)} ${P(13, 6)}`, 3)
    + shape(`M${P(12, 20)}Q${P(3, 18)} ${P(6, 14)}Q${P(14, 14)} ${P(25, 17)}Q${P(18, 26)} ${P(8, 27)}Q${P(4, 23)} ${P(12, 20)}Z`, C.red, 3)
    + line(`M${P(11, 20.5)}Q${P(20, 21)} ${P(28, 14)}`, 3.4)
    + `<circle cx="${n(cx + 47 * u)}" cy="${n(cy + 8 * u)}" r="${n(10 * u)}" fill="${C.orange}" opacity="0.55"/>`
    + line(`M${P(40, 14)}a${n(9 * u)} ${n(9 * u)} 0 1 0 ${pt(3 * u, -14 * u)}`, 2.8)
    + nightStar(cx - 48 * u, cy - 6 * u, 32 * u);
}

/** Noite na estrada: a lua e as estrelas tomam o lugar do sol. */
function nightLayers() {
  const stars = (list) => list.map(([x, y, r]) => nightStar(x, y, r * 1.3, 0)).join("");
  const area = [0, 0, W, 760];
  // As janelas ficam no lugar exato das que castle() desenha.
  const windows = [[1180, 788.5], [1257, 819], [1216, 843.5], [1221, 764]].map(([x, y]) =>
    `<rect x="${x - 5}" y="${y - 5}" width="19" height="29" rx="8" fill="#f7e27a" opacity="0.35"/><rect x="${x}" y="${y}" width="9" height="19" fill="#ffe98a"/>`).join("");
  const u = 1.98, P = (x, y) => pt(CX + x * u, 370 + y * u);
  const wink = `<path d="M${P(15.5, -13)}Q${P(27, -30)} ${P(48, -17)}L${P(45, -7)}Q${P(30, -2)} ${P(17, -9)}Z" fill="${C.yellow}"/>`
    + line(`M${P(19, -14)}Q${P(30, -3)} ${P(44, -15)}M${P(24, -10)}l${pt(-3 * u, 5 * u)}M${P(31, -8)}l${pt(0, 6 * u)}M${P(38, -10)}l${pt(3 * u, 5 * u)}`, 3.6);
  return [
    { name: "night-stars-1", box: area, svg: stars([[560, 150, 30], [700, 640, 16], [1080, 180, 22], [1190, 560, 30], [1290, 120, 16], [1560, 520, 26], [1980, 640, 20], [2150, 170, 28], [90, 130, 18], [520, 520, 14], [1750, 660, 14], [660, 80, 13]]) },
    { name: "night-stars-2", box: area, svg: stars([[470, 330, 16], [610, 320, 22], [1130, 380, 14], [1020, 630, 24], [1260, 330, 20], [1430, 250, 14], [1480, 640, 16], [1880, 560, 30], [2060, 330, 16], [2330, 110, 20], [60, 480, 22], [930, 110, 14]]) },
    { name: "night-windows", box: [1150, 730, 140, 160], svg: windows },
    { name: "night-blink", box: [CX + 10 * u, 370 - 34 * u, 44 * u, 36 * u].map(Math.round), svg: wink },
    { name: "crescent", box: square(CX, 370, 215), svg: moonProfile(CX, 370, 198) },
  ];
}

const wobble = ([x, y, w, h]) => `<filter id="hand" filterUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="13" xChannelSelector="R" yChannelSelector="G" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="9" result="c"/><feDisplacementMap in="b" in2="c" scale="5" xChannelSelector="G" yChannelSelector="R"/></filter>`;
// Grão do papel e falhas de tinta por cima de tudo.
const paperSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><filter id="g" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 0.98 0 0 0 0 0.93 0 0 0 0 0.84 1.5 0 0 0 -0.68"/></filter><rect width="${W}" height="${H}" filter="url(#g)"/></svg>`;

const paper = await sharp(Buffer.from(paperSvg)).png().toBuffer();

/** Desenha um trecho da cena. A margem evita que o filtro puxe transparência da borda. */
function render(svg, [x, y, w, h]) {
  const m = 20, area = [x - m, y - m, w + 2 * m, h + 2 * m];
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${area[2]}" height="${area[3]}" viewBox="${area.join(" ")}"><defs>${wobble(area)}</defs><g filter="url(#hand)"><g stroke-linejoin="round" stroke-linecap="round">${svg}</g></g></svg>`;
  return sharp(Buffer.from(doc), { unlimited: true }).extract({ left: m, top: m, width: w, height: h }).png().toBuffer();
}

async function saveScene(svg, file) {
  const flat = await render(svg, [0, 0, W, H]);
  await sharp(flat).removeAlpha().composite([{ input: paper }]).jpeg({ quality: 84, mozjpeg: true }).toFile(file);
}

async function saveLayer({ svg, box, mask }, file) {
  const flat = await render(svg, box);
  if (mask) return sharp(flat).webp({ lossless: true }).toFile(file);
  const grain = await sharp(paper).extract({ left: 0, top: 0, width: box[2], height: box[3] }).toBuffer();
  await sharp(flat).composite([{ input: grain, blend: "atop" }]).webp({ quality: 86, alphaQuality: 92 }).toFile(file);
}

/** Traços de água que se repetem na vertical, para correr sem emenda. */
async function saveWater(file) {
  seed = 71;
  const w = 1000, h = 260;
  const strokes = (count, sw, color, min, max) => {
    let d = "";
    for (let i = 0; i < count; i++) {
      const x = rnd(-60, w), y = rnd(0, h), l = rnd(min, max), a = rnd(3, 9);
      for (const copy of [-h, 0, h]) d += `M${pt(x, y + copy)}q${pt(l / 4, -a)} ${pt(l / 2, 0)}t${pt(l / 2, 0)}`;
    }
    return line(d, sw, color);
  };
  const svg = strokes(34, 7, C.deep, 70, 190) + strokes(20, 6, C.white, 60, 150) + strokes(52, 3.2, C.ink, 40, 130);
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><g stroke-linecap="round">${svg}</g></svg>`)).webp({ quality: 88 }).toFile(file);
}

const args = process.argv.slice(2);
const layersOnly = args.includes("--layers");
const nightOnly = args.includes("--night");
const only = args.filter((arg) => !arg.startsWith("--"));
const manifestFile = "src/scenes/layers.json";
const manifest = JSON.parse(await readFile(manifestFile, "utf8").catch(() => "{}"));

// Posições em porcentagem da cena, prontas para o CSS.
const percent = (v, total) => Math.round((v / total) * 1e5) / 1e3;
const placed = ([x, y, w, h]) => ({
  width: w, height: h,
  left: percent(x, W), top: percent(y, H), size: percent(w, W),
});

await mkdir("public/scenes", { recursive: true });

const night = nightLayers();
await Promise.all(night.map((layer) => saveLayer(layer, `public/scenes/road-${layer.name}.webp`)));
await writeFile("src/scenes/night.json", JSON.stringify(night.map(({ name, box }) => ({ name, ...placed(box) })), null, 2) + "\n");
if (nightOnly) process.exit(0);

await saveWater("public/scenes/water.webp");
await Promise.all(
  Object.entries(scenes).filter(([name]) => !only.length || only.includes(name)).map(async ([name, draw]) => {
    const items = draw().map((item) => (typeof item === "string" ? { full: item, base: item, layers: [] } : item));
    const layers = items.flatMap((item) => item.layers);
    manifest[name] = layers.map(({ name: layer, motion, box }) => ({ name: layer, motion, ...placed(box) }));
    await Promise.all([
      layersOnly || saveScene(items.map((item) => item.full).join(""), `src/scenes/${name}.jpg`),
      saveScene(items.map((item) => item.base ?? "").join(""), `src/scenes/${name}-base.jpg`),
      ...layers.map((layer) => saveLayer(layer, `public/scenes/${name}-${layer.name}.webp`)),
    ]);
  }),
);
await writeFile(manifestFile, JSON.stringify(manifest, null, 2) + "\n");
