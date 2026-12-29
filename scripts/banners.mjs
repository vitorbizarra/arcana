/**
 * Monta os banners de compartilhamento: cartas sobre o cenário da estrada.
 * Uso: npm run banners
 */
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";
import { ROBE_SIZE, robeArt } from "../src/lib/robe.ts";
import { YEAR_COLORS, COLORS } from "../src/lib/yearColors.ts";

const W = 1200;
const H = 630;
const EDGE = 8;
const INK = "#17120f";
const OUT = "public/banners";

const CARD_H = 540;
const CARD_W = Math.round((CARD_H * 960) / 1655);

const frame = (w, h, radius, line) =>
  Buffer.from(
    `<svg width="${w}" height="${h}"><rect x="${line / 2}" y="${line / 2}" width="${w - line}" height="${h - line}" rx="${radius}" fill="none" stroke="${INK}" stroke-width="${line}"/></svg>`,
  );
const mask = Buffer.from(
  `<svg width="${CARD_W}" height="${CARD_H}"><rect width="${CARD_W}" height="${CARD_H}" rx="16"/></svg>`,
);

const background = await sharp("src/scenes/road.jpg")
  .resize(W, H, { fit: "cover" })
  .composite([{ input: frame(W, H, 0, EDGE) }])
  .png()
  .toBuffer();

async function card(source) {
  const image = await sharp(source)
    .resize(CARD_W, CARD_H, { fit: "cover" })
    .composite([{ input: frame(CARD_W, CARD_H, 13, 5) }])
    .png()
    .toBuffer();
  return sharp(image).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

const save = (name, layers) =>
  sharp(background).composite(layers).jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/${name}`);

await mkdir(OUT, { recursive: true });
const files = (await readdir("public/cards")).filter((file) => /^\d\d\.jpg$/.test(file));
const top = Math.round((H - CARD_H) / 2);

for (const file of files) {
  await save(file, [{ input: await card(`public/cards/${file}`), left: 760, top }]);
}

async function saveRow(name, sources) {
  const row = await Promise.all(sources.map(card));
  await save(name, row.map((input, i) => ({ input, left: 90 + i * 354, top })));
}

/** Carta da cor da virada de um ano pessoal, já no tamanho do banner. */
function robe(year) {
  const { width, height } = ROBE_SIZE;
  const art = robeArt(YEAR_COLORS[year].colors.map((color) => COLORS[color].hex));
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 2}" height="${height * 2}" viewBox="0 0 ${width} ${height}">${art}</svg>`,
  );
}

await saveRow("deck.jpg", ["17", "19", "18"].map((id) => `public/cards/${id}.jpg`));
await saveRow("robes.jpg", [5, 1, 3].map(robe));
