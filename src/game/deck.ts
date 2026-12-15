import type { Difficulty } from '../types'

export const DIFFICULTY_ORDER: readonly Difficulty[] = ['easy', 'medium', 'hard']

export const ROUND_COMPOSITION: Record<Difficulty, number> = {
  easy: 3,
  medium: 5,
  hard: 2,
}

export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/**
 * Rút `size` câu từ đầu bộ bài. Thiếu thì bổ sung bằng một lần xáo mới của toàn bộ ngân hàng
 * (loại các câu vừa rút), phần dư thành bộ bài mới.
 */
export function drawRound(
  deck: readonly string[],
  allIds: readonly string[],
  size: number,
  rng: () => number = Math.random,
): { roundIds: string[]; deck: string[] } {
  const valid = new Set(allIds)
  const roundIds = deck.filter((id) => valid.has(id)).slice(0, size)
  let rest = deck.filter((id) => valid.has(id)).slice(size)
  if (roundIds.length < size) {
    const refill = shuffle(allIds.filter((id) => !roundIds.includes(id)), rng)
    const needed = size - roundIds.length
    roundIds.push(...refill.slice(0, needed))
    rest = refill.slice(needed)
  }
  // Nếu vừa hết vòng (rest rỗng), chuẩn bị sẵn vòng mới sao cho lượt kế tiếp không lặp lại câu vừa rút.
  if (rest.length === 0 && allIds.length > size) {
    const avoid = new Set(roundIds)
    const safePool = shuffle(allIds.filter((id) => !avoid.has(id)), rng)
    const nextFirstRound = safePool.slice(0, size)
    const remainingPool = shuffle([...safePool.slice(size), ...roundIds], rng)
    rest = [...nextFirstRound, ...remainingPool]
  }
  return { roundIds, deck: rest }
}

/**
 * Rút một lượt chơi cân bằng theo từng nhóm độ khó (mặc định 3 Dễ → 5 Vừa → 2 Khó).
 * Các câu trong mỗi nhóm được rút ngẫu nhiên không lặp; thứ tự kết quả luôn tăng dần Dễ → Vừa → Khó.
 */
export function drawBalancedRound(
  deck: readonly string[],
  idsByDifficulty: Record<Difficulty, readonly string[]>,
  composition: Record<Difficulty, number> = ROUND_COMPOSITION,
  rng: () => number = Math.random,
): { roundIds: string[]; deck: string[] } {
  const roundIds: string[] = []
  const nextDeck: string[] = []

  for (const diff of DIFFICULTY_ORDER) {
    const drawn = drawRound(deck, idsByDifficulty[diff], composition[diff], rng)
    roundIds.push(...drawn.roundIds)
    nextDeck.push(...drawn.deck)
  }

  return { roundIds, deck: nextDeck }
}
