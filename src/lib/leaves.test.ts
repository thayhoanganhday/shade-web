import { describe, expect, it } from 'vitest'
import { overflowLeaves, visibleLeaves } from './leaves'
import { shadeLine } from './shadeLines'

describe('leaves', () => {
  it('giới hạn 12 ô lá', () => {
    expect(visibleLeaves(0)).toBe(0)
    expect(visibleLeaves(5)).toBe(5)
    expect(visibleLeaves(20)).toBe(12)
    expect(overflowLeaves(20)).toBe(8)
    expect(overflowLeaves(12)).toBe(0)
  })
  it('câu thoại đổi theo số lá', () => {
    expect(shadeLine(0)).toMatch(/chẳng còn chiếc lá nào/)
    expect(shadeLine(3)).not.toBe(shadeLine(0))
    expect(shadeLine(12)).toMatch(/[Cc]ảm ơn/)
  })
})
