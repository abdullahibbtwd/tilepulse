import { Tile } from './tiles'

// Shuffle any array randomly
export function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

// Draw N tiles from the top of the pile
export function drawTiles(
  drawPile: Tile[],
  count: number
): { drawn: Tile[]; remaining: Tile[] } {
  const drawn = drawPile.slice(0, count)
  const remaining = drawPile.slice(count)
  return { drawn, remaining }
}

// Reshuffle discard pile into draw pile
export function reshuffleDeck(
  drawPile: Tile[],
  discardPile: Tile[],
  freshDeck: Tile[]
): Tile[] {
  return shuffle([...drawPile, ...discardPile, ...freshDeck])
}
