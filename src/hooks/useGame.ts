import { useGameStore } from '../store/gameStore'
import { useLeaderboardStore } from '../store/leaderboardStore'

export function useGame() {
  const {
    status,
    currentHand,
    previousHand,
    drawPile,
    discardPile,
    specialTiles,
    reshuffleCount,
    score,
    bet,
    result,
    gameOverReason,
    gameOverTileName,
    gameOverTileValue,
    history,
    startGame,
    placeBet,
    nextRound,
    exitGame,
  } = useGameStore()

  const { entries, addEntry, loadEntries } = useLeaderboardStore()

  const drawCount = drawPile.length
  const discardCount = discardPile.length
  const isGameOver = status === 'gameover'
  const isBetting = status === 'betting'
  const isReveal = status === 'reveal'
  const isIdle = status === 'idle'

  const specialTilesSummary = specialTiles.map(t => ({
    name: t.name,
    iconName: t.iconName,
    currentValue: t.currentValue,
  }))

  return {
    status,
    currentHand,
    previousHand,
    drawCount,
    discardCount,
    reshuffleCount,
    score,
    bet,
    result,
    gameOverReason,
    gameOverTileName,
    gameOverTileValue,
    history,
    specialTilesSummary,
    isGameOver,
    isBetting,
    isReveal,
    isIdle,
    startGame,
    placeBet,
    nextRound,
    exitGame,
    entries,
    addEntry,
    loadEntries,
  }
}