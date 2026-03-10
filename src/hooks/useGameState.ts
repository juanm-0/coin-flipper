import { useReducer } from "react"

export type Face = 'heads' | 'tails'

export type GameState = {
    wins: number
    losses: number
    isFlipping: boolean
    guess: Face | null
    lastResult: Face | null
    message: string | null
    animationPhase: AnimationPhase
}

/*
    Discriminated Union for game actions
*/
export type GameAction = 
    | { type: 'FLIP_START'; guess: Face }
    | { type: 'FLIP_END'; result: Face }
    | { type: 'ANIMATION_LAND' }
    | { type: 'RESET' }

export type AnimationPhase = 'idle' | 'flipping' | 'landed'

const initialState: GameState = {
    wins: 0,
    losses: 0,
    isFlipping: false,
    guess: null,
    lastResult: null,
    message: null,
    animationPhase: 'idle',
}

function reducer(state: GameState, action: GameAction): GameState {
    switch(action.type) {
        case 'FLIP_START':
            return {
                ...state,
                isFlipping: true,
                guess: action.guess,
                lastResult: null,
                message: null,
                animationPhase: 'flipping',
            }

        case 'FLIP_END':
            const won = action.result === state.guess;
            return {
                ...state,
                isFlipping: false,
                lastResult: action.result,
                wins: won ? state.wins + 1 : state.wins,
                losses: won ? state.losses : state.losses + 1,
                message: won ? ' Congrats' : 'Unlucky',
                animationPhase: 'landed',
            }
        case 'ANIMATION_LAND':
            return {...state, animationPhase: 'idle' }
        case "RESET":
            return initialState

        default:
            return state
    }
}

export function useGameState() {
    const [state, dispatch] = useReducer(reducer, initialState);

    // We can call this without needing to know about the reducer implementation
    const flipCoin = (guess: Face) => {
        if (state.isFlipping) return;

        // The outcome will be determined on FLIP_START
        // We just wait for the animation to complete (baed on setTimeout delay)
        const result: Face = Math.random() < 0.5 ? 'heads' : 'tails';

        dispatch({ type: 'FLIP_START', guess });

        setTimeout(() => {
            dispatch({ type: 'FLIP_END', result })
        }, 1300);

        setTimeout(() => {
            dispatch({ type: 'ANIMATION_LAND' })
        }, 1650); // Add 350 for the bounce duration to the flip duration
    }

    const reset = () => dispatch({ type: 'RESET' });

    return { state, flipCoin, reset };
}