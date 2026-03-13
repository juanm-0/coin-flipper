import { useReducer } from "react"

export type Face = 'heads' | 'tails'
export type AnimationPhase = 'idle' | 'flipping' | 'landed'
/*
    Discriminated Union for game actions
*/
export type GameAction = 
    | { type: 'FLIP_START'; result: Face }
    | { type: 'FLIP_END'; result: Face }
    | { type: 'ANIMATION_LAND' }


export type GameState = {
    streak: number
    best: number
    isFlipping: boolean
    lastResult: Face | null
    message: string | null
    animationPhase: AnimationPhase
    won: boolean
}


const initialState: GameState = {
    streak: 0,
    best: 0,
    isFlipping: false,
    lastResult: null,
    message: null,
    animationPhase: 'idle',
    won: false
}

function reducer(state: GameState, action: GameAction): GameState {
    switch(action.type) {
        case 'FLIP_START':
            return {
                ...state,
                isFlipping: true,
                lastResult: action.result,
                message: null,
                animationPhase: 'flipping',
                won: false,
            }

        case 'FLIP_END':
            const isHeads = action.result === 'heads';
            const newStreak = isHeads ? state.streak + 1 : 0;
            const won = newStreak >= 10;
            const newBest = Math.max(state.best, newStreak);

            return {
                ...state,
                isFlipping: false,
                lastResult: action.result,
                streak: newStreak,
                best: newBest,
                message: won ? ' Congrats' : '',
                animationPhase: 'landed',
                won,
            }
        case 'ANIMATION_LAND':
            return {...state, animationPhase: 'idle' }

        default:
            return state
    }
}

export function useGameState() {
    const [state, dispatch] = useReducer(reducer, initialState);

    // We can call this without needing to know about the reducer implementation
    const flipCoin = () => {
        if (state.isFlipping) return;

        // The outcome will be determined on FLIP_START
        // We just wait for the animation to complete (baed on setTimeout delay)
        const result: Face = Math.random() < 0.5 ? 'heads' : 'tails';

        dispatch({ type: 'FLIP_START', result });

        setTimeout(() => {
            dispatch({ type: 'FLIP_END', result })
        }, 1300);

        setTimeout(() => {
            dispatch({ type: 'ANIMATION_LAND' })
        }, 1650); // Add 350 for the bounce duration to the flip duration
    }

    return { state, flipCoin };
}