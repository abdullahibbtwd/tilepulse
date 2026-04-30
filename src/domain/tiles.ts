export type TileType = 'number' | 'dragon' | 'wind'

export type Tile = {
  id: string
  type: TileType
  name: string
  iconName: string
  baseValue: number
  currentValue: number
}

export function createDeck(): Tile[] {
  const tiles: Tile[] = []

  const numberIcons = [
    'Circle',
    'Triangle',
    'Square',
    'Diamond',
    'Pentagon',
    'Hexagon',
    'Sparkles',
    'Octagon',
    'Star',
  ]

  for (let i = 1; i <= 9; i++) {
    tiles.push({
      id: `Number-${i}-${crypto.randomUUID()}`,
      type: 'number',
      name: `Number ${i}`,
      iconName: numberIcons[i - 1],
      baseValue: i,
      currentValue: i,
    })
  }

  const dragons = [
    { name: 'Red Dragon', iconName: 'Flame' },
    { name: 'Green Dragon', iconName: 'Leaf' },
    { name: 'White Dragon', iconName: 'Star' },
  ]

  dragons.forEach(dragon => {
    tiles.push({
      id: `${dragon.name}-${crypto.randomUUID()}`,
      type: 'dragon',
      name: dragon.name,
      iconName: dragon.iconName,
      baseValue: 5,
      currentValue: 5,
    })
  })

  const winds = [
    { name: 'East Wind', iconName: 'ArrowRight' },
    { name: 'West Wind', iconName: 'ArrowLeft' },
    { name: 'North Wind', iconName: 'ArrowUp' },
    { name: 'South Wind', iconName: 'ArrowDown' },
  ]

  winds.forEach(wind => {
    tiles.push({
      id: `${wind.name}-${crypto.randomUUID()}`,
      type: 'wind',
      name: wind.name,
      iconName: wind.iconName,
      baseValue: 5,
      currentValue: 5,
    })
  })

  return tiles
}
