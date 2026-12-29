import { ROBE_SIZE, robeArt } from "@/lib/robe";
import { COLORS, type ColorName } from "@/lib/yearColors";
import styles from "./NewYearColor.module.css";

type Props = {
  colors: readonly ColorName[];
  /** Texto do alto e da base, como o número e o nome de uma carta. */
  top: string;
  bottom: string;
};

/** Carta com a túnica nas cores pedidas. O nome delas está sempre no texto ao lado. */
export function RobeCard({ colors, top, bottom }: Props) {
  return (
    <div className={styles.robe} aria-hidden="true">
      <svg
        viewBox={`0 0 ${ROBE_SIZE.width} ${ROBE_SIZE.height}`}
        dangerouslySetInnerHTML={{ __html: robeArt(colors.map((color) => COLORS[color].hex)) }}
      />
      <span>{top}</span>
      <span>{bottom}</span>
    </div>
  );
}
