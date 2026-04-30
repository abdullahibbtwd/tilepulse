import { Tile } from './tiles'

// Update special tile values after each round
export function updateSpecialTiles(
  tiles: Tile[],
  result: 'win' | 'loss' | 'draw'
): Tile[] {
  return tiles.map(tile => {
    if (tile.type === 'number') return tile

    const change = result === 'win' ? 1 : result === 'loss' ? -1 : 0
    const newValue = tile.currentValue + change

    return {
      ...tile,
      currentValue: newValue,
    }
  })
}

// Apply special tile updates accounting for duplicate appearances in one hand.
// If a special tile appears N times, its value changes N times for that round.
export function updateSpecialTilesByOccurrences(
  tiles: Tile[],
  result: 'win' | 'loss' | 'draw'
): Tile[] {
  const change = result === 'win' ? 1 : result === 'loss' ? -1 : 0
  if (change === 0) return tiles.map(tile => ({ ...tile }))

  return tiles.reduce<Tile[]>((acc, tile) => {
    if (tile.type === 'number') return acc

    const existing = acc.find(t => t.name === tile.name)
    if (existing) {
      existing.currentValue += change
      return acc
    }

    acc.push({ ...tile, currentValue: tile.currentValue + change })
    return acc
  }, [])
}

export function getGameOverTileByValue(tiles: Tile[]): Tile | null {
  return (
    tiles.find(
      tile =>
        tile.type !== 'number' && (tile.currentValue <= 0 || tile.currentValue >= 10)
    ) ?? null
  )
}

// Check if any special tile has hit 0 or 10
export function checkGameOverByTileValue(tiles: Tile[]): boolean {
  return getGameOverTileByValue(tiles) !== null
}
