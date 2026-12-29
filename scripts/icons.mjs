/**
 * Gera os ícones do aplicativo a partir de src/app/icon.svg: a carta sobre o azul do céu,
 * com folga para o recorte redondo do Android.
 * Uso: npm run icons
 */
import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile("src/app/icon.svg", "utf8");
const drawing = svg.replace(/<svg[^>]*>|<\/svg>/g, "");

/** O desenho ocupa 62% do lado, dentro do círculo seguro do recorte. */
const icon = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#8fcde0"/><g transform="translate(97 97) scale(9.94)">${drawing}</g></svg>`,
);

const save = (size, file) => sharp(icon).resize(size, size).png({ palette: true }).toFile(file);

await mkdir("public/icons", { recursive: true });
await save(192, "public/icons/192.png");
await save(512, "public/icons/512.png");
await save(180, "src/app/apple-icon.png");
