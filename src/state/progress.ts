import { drawBalancedRound, ROUND_COMPOSITION } from '../game/deck'
import { roundReward } from '../game/rewards'
import type { Difficulty, Progress, ShopItem } from '../types'

export type BuyResult =
  | { ok: true; progress: Progress }
  | { ok: false; reason: 'owned' }
  | { ok: false; reason: 'insufficient'; missing: number }

export function startRound(
  p: Progress,
  idsByDifficulty: Record<Difficulty, readonly string[]>,
  rng?: () => number,
): { progress: Progress; roundIds: string[] } {
  const { roundIds, deck } = drawBalancedRound(p.deck, idsByDifficulty, ROUND_COMPOSITION, rng)
  return { progress: { ...p, deck }, roundIds }
}

export function applyRoundResult(p: Progress, correct: number): Progress {
  const r = roundReward(correct)
  return { ...p, leaves: p.leaves + r.leaves, coins: p.coins + r.coins }
}

export function addLeaves(p: Progress, count: number): Progress {
  if (count <= 0) return p
  return { ...p, leaves: p.leaves + count }
}

export function buyItem(p: Progress, item: ShopItem): BuyResult {
  if (p.owned.includes(item.id)) return { ok: false, reason: 'owned' }
  if (p.coins < item.price) return { ok: false, reason: 'insufficient', missing: item.price - p.coins }
  return { ok: true, progress: { ...p, coins: p.coins - item.price, owned: [...p.owned, item.id] } }
}

export function toggleEquip(p: Progress, item: ShopItem): Progress {
  if (!p.owned.includes(item.id)) return p
  const equipped = { ...p.equipped }
  if (equipped[item.slot] === item.id) delete equipped[item.slot]
  else equipped[item.slot] = item.id
  return { ...p, equipped }
}
