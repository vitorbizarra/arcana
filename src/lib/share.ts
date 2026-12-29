import garden from "@/scenes/garden.jpg";
import road from "@/scenes/road.jpg";
import union from "@/scenes/union.jpg";
import wheel from "@/scenes/wheel.jpg";
import { ARCANA, arcanumPath, cardImage } from "./arcana";
import type { Excerpt } from "./readings/excerpts";
import { SITE_URL } from "./site";

export type ShareKind = "personal" | "annual" | "relationship" | "daily";

const KINDS = {
  personal: {
    label: "Meu arcano pessoal",
    scene: garden,
    anchor: "#pessoal",
  },
  annual: {
    label: "Meu arcano anual",
    scene: wheel,
    anchor: "#anual",
  },
  relationship: {
    label: "Nosso arcano",
    scene: union,
    anchor: "#relacionamento",
  },
  daily: {
    label: "Minha carta do dia",
    scene: road,
    anchor: "",
  },
};

const W = 1080;
const H = 1920;
const TEXT_W = W - 300;
const EXCERPT_SIZE = 38;
const EXCERPT_LINE = 50;

/** Usa onload porque decode() pode recusar imagens válidas quando falta memória no celular. */
function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`imagem ${src.split(/[?#]/)[0].split("/").pop()}`));
    image.src = src;
  });
}

/** Sem a fonte, a imagem ainda sai, com a fonte reserva. */
const loadFont = (family: string) => document.fonts.load(`40px ${family}`).catch(() => []);

/** Quebra o texto em linhas que cabem na placa. */
function wrap(ctx: CanvasRenderingContext2D, font: string, text: string) {
  ctx.font = font;
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = `${lines[lines.length - 1]} ${word}`.trim();
    if (ctx.measureText(line).width > TEXT_W) lines.push(word);
    else lines[lines.length - 1] = line;
  }
  return lines;
}

/** Imagem vertical para stories, com ou sem um trecho da leitura. Não leva data de nascimento. */
export async function drawStory(
  kind: ShareKind,
  arcanum: number,
  excerpt?: Excerpt,
): Promise<File> {
  const { label, scene } = KINDS[kind];
  const { name, keywords } = ARCANA[arcanum];
  const css = getComputedStyle(document.documentElement);
  const color = (token: string) => css.getPropertyValue(token).trim();
  const display = color("--font-display");
  const body = color("--font-body");
  const [background, card] = await Promise.all([
    load(scene.src),
    load(cardImage(arcanum)),
    loadFont(display),
    loadFont(body),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  const width = background.naturalWidth * (H / background.naturalHeight);
  ctx.drawImage(background, W / 2 - width * 0.35, 0, width, H);

  ctx.fillStyle = color("--paper");
  ctx.strokeStyle = color("--ink");
  const box = (x: number, y: number, w: number, h: number, radius: number, line: number) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.lineWidth = line;
    ctx.fill();
    ctx.stroke();
  };

  ctx.textAlign = "center";
  const lines = excerpt ? wrap(ctx, `${EXCERPT_SIZE}px ${body}`, excerpt.text) : [];
  const excerptH = excerpt ? 78 + lines.length * EXCERPT_LINE : 0;

  // Topo e base ficam livres para os botões do aplicativo. O trecho toma espaço da carta.
  const panelH = 352 + excerptH;
  const panelY = 1668 - panelH;
  const cardH = panelY - 48 - 250 - 18;
  const cardW = (cardH * 960) / 1655;
  const cardX = (W - cardW) / 2;
  box(cardX - 18, 232, cardW + 36, cardH + 36, 34, 7);
  ctx.drawImage(card, cardX, 250, cardW, cardH);

  box(110, panelY, W - 220, panelH, 0, 7);
  ctx.lineWidth = 2;
  ctx.strokeRect(122, panelY + 12, W - 244, panelH - 24);

  const write = (text: string, y: number, size: number, family: string, fill = "--ink") => {
    ctx.fillStyle = color(fill);
    do ctx.font = `${size--}px ${family}`;
    while (ctx.measureText(text).width > TEXT_W);
    ctx.fillText(text, W / 2, panelY + y);
  };
  write(label, 80, 42, display);
  write(name.toUpperCase(), 168, 82, display);
  write(keywords, 236, 42, body, "--red-deep");
  if (excerpt) {
    write(excerpt.label, 308, 42, display);
    lines.forEach((line, i) => write(line, 360 + i * EXCERPT_LINE, EXCERPT_SIZE, body));
  }
  write(new URL(SITE_URL).host, panelH - 46, 34, body);

  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.92));
  if (!blob) throw new Error("canvas vazio");
  return new File([blob], "meu-arcano.jpg", { type: "image/jpeg" });
}

/** Legenda da imagem. O link abre a leitura da carta, sem data de nascimento, e vai no texto porque muitos aplicativos ignoram o campo url. */
function caption(kind: ShareKind, arcanum: number) {
  const { label, anchor } = KINDS[kind];
  const { name, numeral } = ARCANA[arcanum];
  return `${label} é ${name} (${numeral}). Leia a carta: ${SITE_URL}${arcanumPath(arcanum)}${anchor}`;
}

const shareData = (file: File, kind: ShareKind, arcanum: number) => ({
  files: [file],
  text: caption(kind, arcanum),
});

/** Nem todo navegador compartilha arquivos. */
export const canShare = (file: File, kind: ShareKind, arcanum: number) =>
  Boolean(navigator.canShare?.(shareData(file, kind, arcanum)));

/** Abre o compartilhamento do aparelho. Devolve false se ele falhar; desistir não é falha. */
export async function shareStory(file: File, kind: ShareKind, arcanum: number) {
  try {
    await navigator.share(shareData(file, kind, arcanum));
    return true;
  } catch (error) {
    return error instanceof DOMException && error.name === "AbortError";
  }
}
