import type { AnimationPhase, Face } from "../hooks/useGameState";
import styles from "./Coin.module.css";

// Set up Union type
type CoinProps = {
  face: Face;
  animationPhase: AnimationPhase;
};

export default function Coin({ face, animationPhase }: CoinProps) {
  const finalRotation = face === "tails" ? "180deg" : "0deg";

  // Build out the class array, filter empty strings (falsy), then join with spaces
  const coinClass = [
    styles.coin,
    animationPhase === "flipping" ? styles.flipping : "",
    animationPhase === "landed" ? styles.landed : "",
    face === "tails" && animationPhase === "idle" ? styles.showTails : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Need to use React.CSSProperties for custom properties. Cast due to TypeScript
  return (
    <div className={styles.coinContainer}>
      <div
        className={coinClass}
        style={{ "--final-rotation": finalRotation } as React.CSSProperties}
      >
        <div className={`${styles.coinFace} ${styles.heads}`}>
          <span className={styles.coinEmoji}>🦅</span>
          <span className={styles.coinLabel}>HEADS</span>
        </div>
        <div className={`${styles.coinFace} ${styles.tails}`}>
          <span className={styles.coinEmoji}>🏛️</span>
          <span className={styles.coinLabel}>TAILS</span>
        </div>
      </div>
    </div>
  );
}
