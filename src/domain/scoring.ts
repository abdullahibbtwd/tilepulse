// Calculate score earned for a winning hand
export function calculateScore(
  currentScore: number,
  handValue: number,
  result: 'win' | 'loss' | 'draw'
): number {
  if (result !== 'win') return currentScore
  return currentScore + handValue
}
