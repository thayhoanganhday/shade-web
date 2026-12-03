export const ROUND_SIZE = 10
export const COINS_PER_CORRECT = 10

export function roundReward(correct: number): { leaves: 1; coins: number } {
  return { leaves: 1, coins: Math.max(0, Math.min(ROUND_SIZE, correct)) * COINS_PER_CORRECT }
}
