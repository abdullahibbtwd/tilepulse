export type TileType = 'number' | 'dragon' | 'wind'

export type Tile = {
  id: string
  type: TileType
  name: string
  iconName: string
  baseValue: number
  currentValue: number
}

export type Hand = {
  tiles: Tile[]
  totalValue: number
}

export type Round = {
  id: number
  hand: Hand
  bet: 'higher' | 'lower' | null
  result: 'win' | 'loss' | 'draw' | null
  nextHand: Hand | null
}

export type GameState = {
  status: 'idle' | 'betting' | 'reveal' | 'gameover'
  drawPile: Tile[]
  discardPile: Tile[]
  currentHand: Hand | null
  previousHand: Hand | null
  rounds: Round[]
  score: number
  reshuffleCount: number
}

export type LeaderboardEntry = {
  name: string
  score: number
  date: string
}
