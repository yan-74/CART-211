/* All React Context code inspired from this tutorial: https://react.dev/learn/passing-data-deeply-with-context*/

import { useState } from 'react'
import { GameContext } from './gameContext.js'

const initialStats = {
    revenue: 10,
    investorTrust: 50,
    userSatisfaction: 50,
    userTraffic: 50,
}

export function GameProvider({ children }) {
    /* gameState contains CURRENT stats & initial history */
    const [gameState, setGameState] = useState({
        stats: initialStats,
        statsHistory: [{ scenario: 1, ...initialStats }],
    })

    function updateStats(effects) {
    setGameState((currentState) => {
        const nextStats = { ...currentState.stats }

        Object.entries(effects).forEach(([stat, change]) => {
            nextStats[stat] = Math.min(
                100,
                Math.max(0, currentState.stats[stat] + change),
            )
        })

        return {
            stats: nextStats,
            statsHistory: [
                ...currentState.statsHistory,
                {
                    scenario: currentState.statsHistory.length + 1,
                    ...nextStats,
                },
            ],
        }
    })
}

    function resetGame() {
        setGameState({
            stats: initialStats,
            statsHistory: [{ scenario: 1, ...initialStats }],
        })
    }

    return (
        /* Makes the game state available to all components in the tree */
        <GameContext.Provider value={{ ...gameState, updateStats, resetGame }}>
            {children}
        </GameContext.Provider>
    )
}