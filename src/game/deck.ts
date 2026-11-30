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
  return { roundIds, deck: rest }
}
