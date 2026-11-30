import { describe, expect, it } from 'vitest'
import { drawRound, shuffle } from './deck'

const ALL = Array.from({ length: 15 }, (_, i) => `q${String(i + 1).padStart(2, '0')}`)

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
})
