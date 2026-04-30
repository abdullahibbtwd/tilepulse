import { Tile } from './tiles'

export type Hand = {
  tiles: Tile[]
  totalValue: number
}

export function createHand(tiles: Tile[]): Hand {
  return {
    tiles,
    totalValue: tiles.reduce((sum, tile) => sum + tile.currentValue, 0),
  }
}

export function compareHands(
  current: Hand,
  next: Hand,
  bet: 'higher' | 'lower'
): 'win' | 'loss' | 'draw' {
  if (next.totalValue === current.totalValue) return 'draw'

  if (bet === 'higher') {
    return next.totalValue > current.totalValue ? 'win' : 'loss'
  } else {
    return next.totalValue < current.totalValue ? 'win' : 'loss'
  }
}
