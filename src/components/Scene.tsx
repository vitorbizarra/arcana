import Image, { getImageProps, type StaticImageData } from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import dawn from "@/scenes/dawn-base.jpg";
import eve from "@/scenes/eve-base.jpg";
import garden from "@/scenes/garden-base.jpg";
import gates from "@/scenes/gates-base.jpg";
import hall from "@/scenes/hall-base.jpg";
import layers from "@/scenes/layers.json";
import lost from "@/scenes/lost-base.jpg";
import night from "@/scenes/night.json";
import peak from "@/scenes/peak-base.jpg";
import road from "@/scenes/road-base.jpg";
import union from "@/scenes/union-base.jpg";
import wheel from "@/scenes/wheel-base.jpg";
import { Petal } from "./Petal";
import styles from "./Scene.module.css";
import type { ImageSource } from "./WarmScenes";

const BASES = {
  road,
  garden,
  wheel,
  union,
  eve,
  dawn,
  gates,
  hall,
  peak,
  lost,
} satisfies Record<string, StaticImageData>;

export type SceneName = keyof typeof BASES;

type Layer = (typeof layers)[SceneName][number];

/** Medidas do ladrilho de água desenhado por scripts/scenes.mjs. */
const WATER = { width: 1000, height: 260 };

const BASE_SIZES = "(min-width: 960px) 100vw, 200vw";

function layerImage(scene: SceneName, layer: Omit<Layer, "motion">) {
  return {
    src: `/scenes/${scene}-${layer.name}.webp`,
    alt: "",
    width: layer.width,
    height: layer.height,
    sizes: `(min-width: 960px) ${Math.ceil(layer.size)}vw, ${Math.ceil(layer.size * 2)}vw`,
  };
}

/** Imagens que precisam estar prontas quando o cenário entra em cena. */
export function sceneSources(name: SceneName): ImageSource[] {
  const main = layers[name].filter(({ motion }) => !["drift", "river", "blink"].includes(motion));
  return [
    { src: BASES[name], alt: "", fill: true, sizes: BASE_SIZES },
    ...main.map((layer) => layerImage(name, layer)),
  ].map((image) => {
    const { src, srcSet, sizes } = getImageProps(image).props;
    return { src, srcSet, sizes };
  });
}

const PETALS = Array.from({ length: 12 }, (_, i) => ({
  left: `${18 + ((i * 13) % 34)}%`,
  "--duration": `${8 + ((i * 5) % 5)}s`,
  "--delay": `${-((i * 37) % 17)}s`,
}));

const FIREFLIES = Array.from({ length: 16 }, (_, i) => ({
  left: `${20 + ((i * 17) % 53)}%`,
  top: `${64 + ((i * 11) % 31)}%`,
  "--duration": `${3 + ((i * 3) % 5) * 0.6}s`,
  "--delay": `${-((i * 7) % 11)}s`,
}));

const [MOON, MOON_BLINK] = ["crescent", "night-blink"].map(
  (name) => night.find((layer) => layer.name === name)!,
);
const SKY_LIGHTS = night.filter((layer) => layer !== MOON && layer !== MOON_BLINK);

/** Posição de uma camada em relação a outra, em vez de à cena. */
function within(inner: Place, outer: Place) {
  return {
    left: `${((inner.left - outer.left) / outer.size) * 100}%`,
    // A cena tem proporção 3 por 2: a altura dela vale dois terços da largura.
    top: `${(((inner.top - outer.top) * 2) / 3 / outer.size) * 100}%`,
    width: `${(inner.size / outer.size) * 100}%`,
  };
}

/**
 * Cenário original da página, em tela cheia. A base fica parada e as camadas
 * soltas se movem em poucos quadros por segundo, como animação feita à mão.
 */
export function Scene({ name }: { name: SceneName }) {
  return (
    <ViewTransition
      name={`scene-${name}`}
      share={{ home: "morph-back", default: "morph" }}
      enter="scene"
      exit="scene"
      default="none"
    >
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.stage} data-scene={name}>
          <Image src={BASES[name]} alt="" fill preload placeholder="blur" sizes={BASE_SIZES} />
          {layers[name].map((layer, i) =>
            layer.motion === "river" ? (
              <River key={layer.name} scene={name} layer={layer} />
            ) : (
              <Image
                key={layer.name}
                className={styles.layer}
                data-motion={layer.motion}
                data-layer={layer.name}
                data-face={layer.name === "face" ? "sun" : undefined}
                data-blink={layer.motion === "blink" || undefined}
                {...layerImage(name, layer)}
                alt=""
                // Sem as montanhas e as colinas, a base é só céu: elas chegam junto com ela.
                {...(layer.motion === "plane"
                  ? { preload: true }
                  : {
                      loading:
                        layer.motion === "drift" || layer.motion === "blink" ? "lazy" : "eager",
                    })}
                style={
                  {
                    ...position(layer),
                    // Cada nuvem se afasta do motivo central, a 35% da largura.
                    "--drift": layer.left + layer.size / 2 < 35 ? "-7%" : "7%",
                    "--delay": `${i * -1.7}s`,
                  } as CSSProperties
                }
              />
            ),
          )}
          {name === "road" && (
            <>
              <div className={styles.light} />
              {/* Lua, estrelas e janelas acesas, por cima da luz da noite. */}
              {SKY_LIGHTS.map(({ name: layer, ...rest }) => (
                <Image
                  key={layer}
                  className={`${styles.layer} ${styles.night}`}
                  data-night={layer}
                  {...layerImage(name, { name: layer, ...rest })}
                  alt=""
                  loading="lazy"
                  style={position(rest)}
                />
              ))}
              <div
                className={`${styles.layer} ${styles.night} ${styles.moon}`}
                data-face="moon"
                style={position(MOON)}
              >
                <Image
                  className={styles.layer}
                  {...layerImage(name, MOON)}
                  alt=""
                  loading="lazy"
                  style={within(MOON, MOON)}
                />
                <Image
                  className={styles.layer}
                  data-motion="blink"
                  data-blink
                  {...layerImage(name, MOON_BLINK)}
                  alt=""
                  loading="lazy"
                  style={within(MOON_BLINK, MOON)}
                />
              </div>
              <svg className={`${styles.night} ${styles.shooting}`} viewBox="0 0 200 60">
                <path d="M8 56L172 14l6 8Z" fill="#f7e27a" opacity="0.75" />
                <path
                  d="M178 2l4 11 12 3-11 5-3 12-6-10-12-1 9-8-3-11 9 6Z"
                  fill="#f7e27a"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
              </svg>
              {FIREFLIES.map((style, i) => (
                <span
                  key={i}
                  className={`${styles.night} ${styles.firefly}`}
                  style={style as CSSProperties}
                />
              ))}
            </>
          )}
          {name === "garden" &&
            PETALS.map((style, i) => (
              <span key={i} className={styles.petal} style={style as CSSProperties}>
                <Petal />
              </span>
            ))}
        </div>
      </div>
    </ViewTransition>
  );
}

function River({ scene, layer }: { scene: SceneName; layer: Layer }) {
  const mask = `url(/scenes/${scene}-${layer.name}.webp)`;
  const tile = WATER.height / layer.height;
  return (
    <div
      className={styles.river}
      style={{
        ...position(layer),
        aspectRatio: `${layer.width} / ${layer.height}`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      <div
        className={styles.water}
        style={
          {
            top: `${-tile * 100}%`,
            backgroundSize: `${(WATER.width / layer.width) * 100}% auto`,
            "--flow": `${(tile / (1 + tile)) * 100}%`,
          } as CSSProperties
        }
      />
    </div>
  );
}

type Place = Pick<Layer, "left" | "top" | "size">;

function position({ left, top, size }: Place) {
  return { left: `${left}%`, top: `${top}%`, width: `${size}%` };
}
