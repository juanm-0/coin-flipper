import Coin from "./components/Coin";
import { useGameState } from "./hooks/useGameState";
import styles from "./App.module.css";

export default function App() {
  const { state, flipCoin, reset } = useGameState();
  const total = state.wins + state.losses;
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Coin Flipper</h1>

      <div className={styles.scoreboard}>
        <div className={`${styles.scoreCard} ${styles.wins}`}>
          <div className={styles.scoreLabel}>Wins</div>
          <div className={styles.scoreValue}>{state.wins}</div>
        </div>
        <div className={`${styles.scoreCard} ${styles.losses}`}>
          <div className={styles.scoreLabel}>Losses</div>
          <div className={styles.scoreValue}>{state.losses}</div>
        </div>
      </div>

      {/* We can increment key every flip to force a remount of the Coin component */}
      <Coin
        key={state.wins + state.losses}
        animationPhase={state.animationPhase}
        face={state.lastResult ?? "heads"}
      />

      <div className={styles.messageArea}>
        {state.message && (
          <div className={styles.message} key={total}>
            {state.message}
          </div>
        )}
      </div>

      <p className={styles.guessLabel}>Your Pick</p>
      <div className={styles.guessButtons}>
        <button
          className={`${styles.guessBtn} ${styles.heads}`}
          onClick={() => flipCoin("heads")}
          disabled={state.isFlipping}
        >
          Heads
        </button>
        <button
          className={`${styles.guessBtn} ${styles.tails}`}
          onClick={() => flipCoin("tails")}
          disabled={state.isFlipping}
        >
          Tails
        </button>
      </div>

      {total > 0 && !state.isFlipping && (
        <button className={styles.resetBtn} onClick={reset}>
          Reset Score
        </button>
      )}
    </div>
  );
}
