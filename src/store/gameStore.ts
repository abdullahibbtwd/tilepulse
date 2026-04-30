import { create } from 'zustand'
import { Tile } from '../domain/tiles'
import { Hand } from '../domain/hand'
import { initGame, processRound } from '../domain/gameEngine'

export type GameStatus = 'idle' | 'betting' | 'reveal' | 'gameover'
export type GameOverReason = 'special_limit' | 'deck_ended' | null

export type RoundHistory = {
  hand: Hand
  bet: 'higher' | 'lower'
  result: 'win' | 'loss' | 'draw'
}

type GameStore = {
  // State
  status: GameStatus
  drawPile: Tile[]
  discardPile: Tile[]
  specialTiles: Tile[] // tracks Dragon/Wind values globally
  currentHand: Hand | null
  previousHand: Hand | null
  bet: 'higher' | 'lower' | null
  result: 'win' | 'loss' | 'draw' | null
  gameOverReason: GameOverReason
  gameOverTileName: string | null
  gameOverTileValue: number | null
  score: number
  reshuffleCount: number
  history: RoundHistory[]

  // Actions
  startGame: () => void
  placeBet: (bet: 'higher' | 'lower') => void
  nextRound: () => void
  exitGame: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial State
  status: 'idle',
  drawPile: [],
  discardPile: [],
  specialTiles: [],
  currentHand: null,
  previousHand: null,
  bet: null,
  result: null,
  gameOverReason: null,
  gameOverTileName: null,
  gameOverTileValue: null,
  score: 0,
  reshuffleCount: 0,
  history: [],

  // Start a new game
  startGame: () => {
    const { drawPile, discardPile, specialTiles, currentHand } = initGame()

    set({
      status: 'betting',
      drawPile,
      discardPile,
      specialTiles,
      currentHand,
      previousHand: null,
      bet: null,
      result: null,
      gameOverReason: null,
      gameOverTileName: null,
      gameOverTileValue: null,
      score: 0,
      reshuffleCount: 0,
      history: [],
    })
  },

  // Player places a bet
  placeBet: bet => {
    const state = get()
    if (!state.currentHand) return

    const output = processRound({
      bet,
      currentHand: state.currentHand,
      drawPile: state.drawPile,
      discardPile: state.discardPile,
      specialTiles: state.specialTiles,
      score: state.score,
      reshuffleCount: state.reshuffleCount,
      history: state.history,
    })

    set({
      status: output.status,
      drawPile: output.drawPile,
      discardPile: output.discardPile,
      specialTiles: output.specialTiles,
      currentHand: output.nextHand,
      previousHand: state.currentHand,
      bet: output.status === 'reveal' ? bet : null,
      result: output.status === 'reveal' ? output.result : null,
      gameOverReason: output.gameOverReason,
      gameOverTileName: output.gameOverTileName,
      gameOverTileValue: output.gameOverTileValue,
      score: output.score,
      reshuffleCount: output.reshuffleCount,
      history: output.history,
    })
  },

  // Move to next round after reveal
  nextRound: () => {
    set({
      status: 'betting',
      bet: null,
      result: null,
      gameOverReason: null,
      gameOverTileName: null,
      gameOverTileValue: null,
    })
  },

  // Exit game back to landing
  exitGame: () => {
    set({
      status: 'idle',
      gameOverReason: null,
      gameOverTileName: null,
      gameOverTileValue: null,
    })
  },
}))
