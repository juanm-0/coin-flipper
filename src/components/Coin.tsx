import type { AnimationPhase, Face } from "../hooks/useGameState";
import styles from "./Coin.module.css";

// Set up Union type
type CoinProps = {
  face: Face;
  animationPhase: AnimationPhase;
  lastResult: Face | null;
};

export default function Coin({ animationPhase, lastResult }: CoinProps) {
  const finalRotation = lastResult === "tails" ? "1980deg" : "1800deg";
  // Build out the class array, filter empty strings (falsy), then join with spaces
  const coinClass = [
    styles.coin,
    animationPhase === "flipping" && lastResult === "heads"
      ? styles.headsResult
      : "",
    animationPhase === "flipping" && lastResult === "tails"
      ? styles.tailsResult
      : "",
    animationPhase === "landed" ? styles.landed : "",
    animationPhase === "idle" && lastResult === "tails" ? styles.showTails : "",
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
