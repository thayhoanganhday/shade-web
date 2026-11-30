import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './questions'
import { SHOP_ITEMS } from './shopItems'

describe('content', () => {
  it('có 15 câu hợp lệ, id không trùng', () => {
    expect(QUESTIONS).toHaveLength(15)
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(15)
    for (const q of QUESTIONS) {
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.explanation.length).toBeGreaterThan(0)
    }
  })

  it('đáp án đúng khớp spec', () => {
    const ans = (id: string) => {
      const q = QUESTIONS.find((x) => x.id === id)!
      return q.options[q.correctIndex]
    }
    expect(ans('q01')).toBe('Sáng sớm hoặc chiều mát')
    expect(ans('q03')).toMatch(/^Rễ thiếu oxy/)
    expect(ans('q07')).toBe('Carbon dioxide (CO₂)')
    expect(ans('q10')).toMatch(/^Buổi trưa cây mất nước nhanh hơn/)
    expect(ans('q15')).toMatch(/^Không đóng đinh/)
  })

  it('8 món, giá đúng', () => {
    expect(SHOP_ITEMS.map((i) => [i.id, i.price])).toEqual([
      ['pot-clay', 30], ['pot-blue', 60], ['hat-nonla', 40], ['hat-wool', 50],
      ['flower-hoasua', 50], ['flower-phuong', 80], ['bg-hoguom', 100], ['bg-phoco', 120],
    ])
  })
})
