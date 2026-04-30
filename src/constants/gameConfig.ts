export const GAME_CONFIG = {
  HAND_SIZE: 3, // tiles dealt per hand
  SPECIAL_TILE_BASE_VALUE: 5, // starting value for Dragon/Wind
  SPECIAL_TILE_MIN: 1, // game over if hits 0
  SPECIAL_TILE_MAX: 9, // game over if hits 10
  MAX_RESHUFFLES: 3, // game over after 3rd reshuffle
  TOP_SCORES: 5, // leaderboard size
} as const
