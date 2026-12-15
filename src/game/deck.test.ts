import { describe, expect, it } from 'vitest'
import type { Difficulty } from '../types'
import { drawBalancedRound, drawRound, ROUND_COMPOSITION, shuffle } from './deck'

const ALL = Array.from({ length: 15 }, (_, i) => `q${String(i + 1).padStart(2, '0')}`)
const BY_DIFF: Record<Difficulty, string[]> = {
  easy: Array.from({ length: 18 }, (_, i) => `E${String(i + 1).padStart(2, '0')}`),
  medium: Array.from({ length: 20 }, (_, i) => `M${String(i + 1).padStart(2, '0')}`),
  hard: Array.from({ length: 12 }, (_, i) => `H${String(i + 1).padStart(2, '0')}`),
}

describe('deck', () => {
  it('3 lượt liên tiếp dùng hết 15 câu, không lặp', () => {
    let deck: string[] = []
    const seen: string[] = []
    for (let r = 0; r < 3; r++) {
      const res = drawRound(deck, ALL, 5)
      seen.push(...res.roundIds)
      deck = res.deck
    }
    expect(new Set(seen).size).toBe(15)
  })

  it('bộ bài còn thiếu thì lấy hết phần còn lại rồi bổ sung, không trùng trong một lượt', () => {
    const res = drawRound(['q01', 'q02'], ALL, 5)
    expect(res.roundIds.slice(0, 2)).toEqual(['q01', 'q02'])
    expect(new Set(res.roundIds).size).toBe(5)
    expect(res.deck).toHaveLength(10)
  })

  it('bỏ qua id không còn trong ngân hàng', () => {
    const res = drawRound(['zzz', 'q03'], ALL, 5)
    expect(res.roundIds).not.toContain('zzz')
    expect(res.roundIds[0]).toBe('q03')
  })

  it('shuffle không đổi mảng gốc', () => {
    const a = [1, 2, 3]
    const b = shuffle(a)
    expect(a).toEqual([1, 2, 3])
    expect([...b].sort()).toEqual([1, 2, 3])
  })

  it('drawBalancedRound rút đúng 3 Dễ → 5 Vừa → 2 Khó theo thứ tự tăng dần', () => {
    const res = drawBalancedRound([], BY_DIFF, ROUND_COMPOSITION)
    expect(res.roundIds).toHaveLength(10)
    expect(new Set(res.roundIds).size).toBe(10)
    expect(res.roundIds.slice(0, 3).every((id) => id.startsWith('E'))).toBe(true)
    expect(res.roundIds.slice(3, 8).every((id) => id.startsWith('M'))).toBe(true)
    expect(res.roundIds.slice(8, 10).every((id) => id.startsWith('H'))).toBe(true)
    expect(res.deck).toHaveLength(40)
  })

  it('drawBalancedRound không lặp giữa các lượt liên tiếp khi còn câu và tự nạp lại từng nhóm khi cạn', () => {
    let deck: string[] = []
    const seenMedium: string[] = []
    const seenHard: string[] = []

    // 4 lượt liên tiếp dùng hết 20 câu Vừa (5*4=20) và 8/12 câu Khó
    for (let r = 0; r < 4; r++) {
      const res = drawBalancedRound(deck, BY_DIFF, ROUND_COMPOSITION)
      seenMedium.push(...res.roundIds.slice(3, 8))
      seenHard.push(...res.roundIds.slice(8, 10))
      deck = res.deck
    }
    expect(new Set(seenMedium).size).toBe(20)
    expect(new Set(seenHard).size).toBe(8)

    // Lượt thứ 5: nhóm Vừa đã cạn và tự nạp lại, nhóm Khó lấy nốt 2 câu chưa gặp
    const res5 = drawBalancedRound(deck, BY_DIFF, ROUND_COMPOSITION)
    expect(res5.roundIds).toHaveLength(10)
    expect(new Set(res5.roundIds).size).toBe(10)
    const hard5 = res5.roundIds.slice(8, 10)
    expect(hard5.every((id) => !seenHard.includes(id))).toBe(true)
  })

  it('drawBalancedRound bỏ qua id cũ (q01-q15) không còn trong ngân hàng', () => {
    const res = drawBalancedRound(['q01', 'q02', 'E05', 'M07', 'H03'], BY_DIFF, ROUND_COMPOSITION)
    expect(res.roundIds).not.toContain('q01')
    expect(res.roundIds).not.toContain('q02')
    expect(res.roundIds[0]).toBe('E05')
    expect(res.roundIds[3]).toBe('M07')
    expect(res.roundIds[8]).toBe('H03')
  })

  it('qua 6 lượt liên tiếp (60 câu), toàn bộ 18 Dễ, 20 Vừa, 12 Khó xuất hiện đầy đủ và chênh lệch <= 1', () => {
    let deck: string[] = []
    const counts = new Map<string, number>()
    for (const id of [...BY_DIFF.easy, ...BY_DIFF.medium, ...BY_DIFF.hard]) {
      counts.set(id, 0)
    }

    let prevMedium: string[] = []
    for (let r = 0; r < 6; r++) {
      const res = drawBalancedRound(deck, BY_DIFF, ROUND_COMPOSITION)
      const curMedium = res.roundIds.slice(3, 8)
      // Khi nhóm Vừa sang vòng mới ở lượt 5 (r === 4), không lặp lại câu của lượt 4
      if (r === 4) {
        expect(curMedium.every((id) => !prevMedium.includes(id))).toBe(true)
      }
      prevMedium = curMedium
      for (const id of res.roundIds) {
        counts.set(id, (counts.get(id) ?? 0) + 1)
      }
      deck = res.deck
    }

    for (const group of [BY_DIFF.easy, BY_DIFF.medium, BY_DIFF.hard]) {
      const groupCounts = group.map((id) => counts.get(id) ?? 0)
      const min = Math.min(...groupCounts)
      const max = Math.max(...groupCounts)
      expect(min).toBeGreaterThanOrEqual(1)
      expect(max - min).toBeLessThanOrEqual(1)
    }
  })
})
