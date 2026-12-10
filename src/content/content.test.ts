import { describe, expect, it } from 'vitest'
import { QUESTION_IDS_BY_DIFFICULTY, QUESTIONS } from './questions'
import { SHOP_ITEMS } from './shopItems'

describe('content', () => {
  it('có 50 câu hợp lệ (18 Dễ, 20 Vừa, 12 Khó), id không trùng', () => {
    expect(QUESTIONS).toHaveLength(50)
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(50)
    expect(QUESTION_IDS_BY_DIFFICULTY.easy).toHaveLength(18)
    expect(QUESTION_IDS_BY_DIFFICULTY.medium).toHaveLength(20)
    expect(QUESTION_IDS_BY_DIFFICULTY.hard).toHaveLength(12)
    for (const q of QUESTIONS) {
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.explanation.length).toBeGreaterThan(0)
    }
  })

  it('đáp án đúng khớp ngân hàng câu hỏi ở cả 3 mức độ', () => {
    const ans = (id: string) => {
      const q = QUESTIONS.find((x) => x.id === id)!
      return q.options[q.correctIndex]
    }
    expect(ans('E01')).toBe('Cuối xuân – mùa hè')
    expect(ans('E10')).toBe('Tạo bóng mát và làm dịu không khí khi nghỉ chân')
    expect(ans('M01')).toBe('Đang nắng gắt rồi gặp mưa lạnh hoặc tưới nước lạnh đột ngột')
    expect(ans('M15')).toBe('Môi trường đô thị nhiều biến động và áp lực')
    expect(ans('H01')).toBe('Hệ thống quang hóa II (Photosystem II) trong lục lạp')
    expect(ans('H12')).toBe('Giảm trao đổi khí nên làm giảm hấp thụ khí ô nhiễm')
  })

  it('12 món, giá đúng', () => {
    expect(SHOP_ITEMS.map((i) => [i.id, i.price])).toEqual([
      ['fence-wood', 30], ['fence-white', 50], ['fence-bamboo', 70],
      ['scarf-red', 40], ['scarf-plaid', 55], ['scarf-knit', 70],
      ['flower-hoasua', 50], ['flower-phuong', 75], ['flower-banglang', 85],
      ['bg-polka', 60], ['bg-tet', 100], ['bg-christmas', 100],
    ])
  })
})
