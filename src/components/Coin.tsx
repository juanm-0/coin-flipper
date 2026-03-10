import type { AnimationPhase, Face } from "../hooks/useGameState";
import "./Coin.css";

// Set up Union type
type CoinProps = {
  face: Face;
  animationPhase: AnimationPhase;
};

export default function Coin({ face, animationPhase }: CoinProps) {
  const finalRotation = face === "tails" ? "180deg" : "0deg";

  // Build out the class array, filter empty strings (falsy), then join with spaces
  const coinClass = [
    "coin",
    animationPhase === "flipping" ? "flipping" : "",
    animationPhase === "landed" ? "landed" : "",
    face === "tails" && animationPhase === "idle" ? "show-tails" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Need to use React.CSSProperties for custom properties. Cast due to TypeScript
  return (
    <div className="coin-container">
      <div
        className={coinClass}
        style={{ "--final-rotation": finalRotation } as React.CSSProperties}
      >
        <div className="coin-face heads">
          <span className="coin-emoji">🦅</span>
          <span className="coin-label">HEADS</span>
        </div>
        <div className="coin-face tails">
          <span className="coin-emoji">🏛️</span>
          <span className="coin-label">TAILS</span>
        </div>
      </div>
    </div>
  );
}
