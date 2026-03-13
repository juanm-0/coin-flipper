import Coin from "./components/Coin";
import { useGameState } from "./hooks/useGameState";
import styles from "./App.module.css";

export default function App() {
  const { state, flipCoin } = useGameState();
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Coin Flipper</h1>

      <div className={styles.scoreboard}>
        <div className={`${styles.scoreCard} ${styles.streak}`}>
          <div className={styles.scoreLabel}>Streak</div>
          <div className={styles.scoreValue}>{state.streak}</div>
        </div>
        <div className={`${styles.scoreCard} ${styles.best}`}>
          <div className={styles.scoreLabel}>Best</div>
          <div className={styles.scoreValue}>{state.best}</div>
        </div>
      </div>

      {/* We removed the key prop because we don't need to remount after every flip */}
      <Coin
        // key={state.streak === 0 ? "reset" : state.streak}
        face={state.lastResult ?? "heads"}
        animationPhase={state.animationPhase}
        lastResult={state.lastResult}
      />

      <div className={styles.messageArea}>
        {state.message && (
          <div
            className={styles.message}
            key={`${state.streak}-${state.lastResult}`}
          >
            {state.message}
          </div>
        )}
      </div>

      <div className={styles.flipButton}>
        <button
          className={`${styles.flipButton}`}
          onClick={() => flipCoin()}
          disabled={state.isFlipping}
        >
          Flip Me
        </button>
      </div>
    </div>
  );
}
