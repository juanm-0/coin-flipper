import Coin from "./components/Coin";
import { useGameState } from "./hooks/useGameState";

export default function App() {
  const { state, flipCoin, reset } = useGameState();
  return (
    <div>
      <h1>Coin Flipper</h1>
      <p>
        Wins: {state.wins} | Losses: {state.losses}
      </p>
      {/* We can increment key every flip to force a remount of the Coin component */}
      <Coin
        key={state.wins + state.losses}
        animationPhase={state.animationPhase}
        face={state.lastResult ?? "heads"}
      />
      {state.message && <p>{state.message}</p>}
      <button onClick={() => flipCoin("heads")} disabled={state.isFlipping}>
        Guess Heads
      </button>
      <button onClick={() => flipCoin("tails")} disabled={state.isFlipping}>
        Guess Tails
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
