import garden from "@/scenes/garden.jpg";
import union from "@/scenes/union.jpg";
import wheel from "@/scenes/wheel.jpg";
import { ARCANA, cardImage } from "./arcana";
import { SITE_URL } from "./site";

export type ShareKind = "personal" | "annual" | "relationship";

const KINDS = {
  personal: {
    label: "Meu arcano pessoal",
    scene: garden,
    invite: "Descubra o seu",
    path: "/arcano-pessoal",
  },
  annual: {
    label: "Meu arcano anual",
    scene: wheel,
    invite: "Descubra o seu",
    path: "/arcano-anual",
  },
  relationship: {
    label: "Nosso arcano",
    scene: union,
    invite: "Descubra o de vocês",
    path: "/arcano-do-relacionamento",
  },
};

const W = 1080;
const H = 1920;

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

/** Imagem vertical para stories. Não leva data de nascimento. */
export async function drawStory(kind: ShareKind, arcanum: number): Promise<File> {
  const { label, scene } = KINDS[kind];
  const { name, numeral, keywords } = ARCANA[arcanum];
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

  // Topo e base ficam livres para os botões do aplicativo.
  const cardW = 580;
  const cardH = (cardW * 1655) / 960;
  const cardX = (W - cardW) / 2;
  box(cardX - 18, 232, cardW + 36, cardH + 36, 34, 7);
  ctx.drawImage(card, cardX, 250, cardW, cardH);

  box(110, 1316, W - 220, 352, 0, 7);
  ctx.lineWidth = 2;
  ctx.strokeRect(122, 1328, W - 244, 328);

  ctx.textAlign = "center";
  const write = (text: string, y: number, size: number, family: string, fill = "--ink") => {
    ctx.fillStyle = color(fill);
    do ctx.font = `${size--}px ${family}`;
    while (ctx.measureText(text).width > W - 300);
    ctx.fillText(text, W / 2, y);
  };
  write(`${label} · ${numeral}`, 1396, 42, display);
  write(name.toUpperCase(), 1484, 82, display);
  write(keywords, 1552, 42, body, "--red-deep");
  write(new URL(SITE_URL).host, 1622, 34, body);

  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.92));
  if (!blob) throw new Error("canvas vazio");
  return new File([blob], "meu-arcano.jpg", { type: "image/jpeg" });
}

/** Legenda da imagem. O link vai no texto porque muitos aplicativos ignoram o campo url. */
function caption(kind: ShareKind, arcanum: number) {
  const { label, invite, path } = KINDS[kind];
  const { name, numeral } = ARCANA[arcanum];
  return `${label} é ${name} (${numeral}). ${invite}: ${SITE_URL}${path}`;
}

/**
 * Abre o compartilhamento do aparelho ou, sem ele, salva a imagem. Devolve "ready"
 * quando o toque já expirou e o navegador exige outro para abrir o compartilhamento.
 */
export async function shareStory(
  file: File,
  kind: ShareKind,
  arcanum: number,
): Promise<"shared" | "saved" | "ready"> {
  const data = { files: [file], text: caption(kind, arcanum) };
  if (navigator.canShare?.(data)) {
    if (navigator.userActivation?.isActive === false) return "ready";
    try {
      await navigator.share(data);
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "shared";
    }
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  return "saved";
}
