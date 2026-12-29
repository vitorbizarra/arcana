import Image, { getImageProps, type StaticImageData } from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import garden from "@/scenes/garden-base.jpg";
import layers from "@/scenes/layers.json";
import night from "@/scenes/night.json";
import road from "@/scenes/road-base.jpg";
import union from "@/scenes/union-base.jpg";
import wheel from "@/scenes/wheel-base.jpg";
import styles from "./Scene.module.css";
import type { ImageSource } from "./WarmScenes";

const BASES = { road, garden, wheel, union } satisfies Record<string, StaticImageData>;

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
  const main = layers[name].filter(({ motion }) => motion !== "drift" && motion !== "river");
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
  "--duration": `${11 + ((i * 5) % 7)}s`,
  "--delay": `${-((i * 37) % 17)}s`,
}));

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
                {...layerImage(name, layer)}
                alt=""
                loading={layer.motion === "drift" ? "lazy" : "eager"}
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
              {/* Lua e estrelas, que tomam o lugar do sol. */}
              {night.map(({ name: layer, ...rest }) => (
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
            </>
          )}
          {name === "garden" &&
            PETALS.map((style, i) => (
              <span key={i} className={styles.petal} style={style as CSSProperties}>
                <svg viewBox="0 0 20 16">
                  <path
                    d="M2 9C3 2 11 0 18 4c0 7-7 12-12 10-2-1-4-3-4-5Zm3 0c4 0 7-1 10-3"
                    fill="var(--red)"
                    stroke="var(--ink)"
                    strokeWidth="1.6"
                  />
                </svg>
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

function position({ left, top, size }: Pick<Layer, "left" | "top" | "size">) {
  return { left: `${left}%`, top: `${top}%`, width: `${size}%` };
}
