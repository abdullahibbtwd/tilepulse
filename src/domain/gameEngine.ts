import { Tile, createDeck } from './tiles'
import { Hand, createHand, compareHands } from './hand'
import { shuffle, drawTiles, reshuffleDeck } from './deck'
import { updateSpecialTilesByOccurrences, getGameOverTileByValue } from './betting'
import { calculateScore } from './scoring'
import { GAME_CONFIG } from '../constants/gameConfig'
import type { RoundHistory } from '../store/gameStore'

export type RoundInput = {
  bet: 'higher' | 'lower'
  currentHand: Hand
  drawPile: Tile[]
  discardPile: Tile[]
  specialTiles: Tile[]
  score: number
  reshuffleCount: number
  history: RoundHistory[]
}

export type RoundOutput = {
  status: 'betting' | 'reveal' | 'gameover'
  gameOverReason: 'special_limit' | 'deck_ended' | null
  gameOverTileName: string | null
  gameOverTileValue: number | null
  nextHand: Hand
  drawPile: Tile[]
  discardPile: Tile[]
  specialTiles: Tile[]
  result: 'win' | 'loss' | 'draw'
  score: number
  reshuffleCount: number
  history: RoundHistory[]
}

export type InitOutput = {
  drawPile: Tile[]
  discardPile: Tile[]
  specialTiles: Tile[]
  currentHand: Hand
}

export function initGame(): InitOutput {
  const deck = shuffle(createDeck())
  const specialTiles = deck.filter(t => t.type !== 'number')
  const { drawn, remaining } = drawTiles(deck, GAME_CONFIG.HAND_SIZE)
  const currentHand = createHand(drawn)

  return {
    drawPile: remaining,
    discardPile: [],
    specialTiles,
    currentHand,
  }
}

export function processRound(input: RoundInput): RoundOutput {
  const {
    bet,
    currentHand,
    drawPile,
    discardPile,
    specialTiles,
    score,
    reshuffleCount,
    history,
  } = input
  let newDrawPile = drawPile
  let newReshuffleCount = reshuffleCount

  if (drawPile.length < GAME_CONFIG.HAND_SIZE) {
    newDrawPile = reshuffleDeck(drawPile, discardPile, createDeck())
    newReshuffleCount = reshuffleCount + 1
  }

  if (newReshuffleCount > GAME_CONFIG.MAX_RESHUFFLES) {
    return {
      status: 'gameover',
      gameOverReason: 'deck_ended',
      gameOverTileName: null,
      gameOverTileValue: null,
      nextHand: currentHand,
      drawPile: newDrawPile,
      discardPile,
      specialTiles,
      result: 'loss',
      score,
      reshuffleCount: newReshuffleCount,
      history,
    }
  }

  const { drawn, remaining } = drawTiles(newDrawPile, GAME_CONFIG.HAND_SIZE)

  const drawnWithUpdatedValues = drawn.map(tile => {
    if (tile.type === 'number') return tile
    const tracked = specialTiles.find(s => s.name === tile.name)
    return tracked ? { ...tile, currentValue: tracked.currentValue } : tile
  })

  const nextHand = createHand(drawnWithUpdatedValues)
  const result = compareHands(currentHand, nextHand, bet)

  const handSpecials = currentHand.tiles
    .slice(0, GAME_CONFIG.HAND_SIZE)
    .filter(t => t.type !== 'number')
    .map(t => {
      const tracked = specialTiles.find(s => s.name === t.name)
      return tracked ? { ...t, currentValue: tracked.currentValue } : t
    })
  const updatedHandSpecials = updateSpecialTilesByOccurrences(handSpecials, result)

  const newSpecialTiles = specialTiles.map(st => {
    const updated = updatedHandSpecials.find(u => u.name === st.name)
    return updated ? { ...st, currentValue: updated.currentValue } : st
  })

  const gameOverTile = getGameOverTileByValue(newSpecialTiles)
  const isGameOver = gameOverTile !== null
  const newScore = calculateScore(score, currentHand.totalValue, result)

  const historyHand = createHand(
    currentHand.tiles.slice(0, GAME_CONFIG.HAND_SIZE).map(t => {
      if (t.type === 'number') {
        return { ...t, id: `${t.id}-history-${crypto.randomUUID()}` }
      }

      const updated = newSpecialTiles.find(s => s.name === t.name)
      return {
        ...t,
        id: `${t.id}-history-${crypto.randomUUID()}`,
        currentValue: updated ? updated.currentValue : t.currentValue,
      }
    })
  )
  const newHistory: RoundHistory = {
    hand: historyHand,
    bet,
    result,
  }

  return {
    status: isGameOver ? 'gameover' : result === 'draw' ? 'betting' : 'reveal',
    gameOverReason: isGameOver ? 'special_limit' : null,
    gameOverTileName: gameOverTile?.name ?? null,
    gameOverTileValue: gameOverTile?.currentValue ?? null,
    nextHand,
    drawPile: remaining,
    discardPile: [...discardPile, ...currentHand.tiles],
    specialTiles: newSpecialTiles,
    result,
    score: newScore,
    reshuffleCount: newReshuffleCount,
    history: [...history, newHistory],
  }
}
