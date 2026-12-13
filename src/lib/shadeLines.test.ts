import { describe, expect, it } from 'vitest'
import { shadeLine } from './shadeLines'

describe('shadeLine', () => {
  it('khi nhiệt độ = 30°C (>= 25°C), cả 4 mốc lá đều nhắc "che nắng"', () => {
    for (const leaves of [0, 3, 8, 12]) {
      expect(shadeLine(leaves, 30)).toContain('che nắng')
    }
  })

  it('khi nhiệt độ = 20°C (< 25°C), cả 4 mốc lá đều nhắc "bảo vệ"', () => {
    for (const leaves of [0, 3, 8, 12]) {
      expect(shadeLine(leaves, 20)).toContain('bảo vệ')
    }
  })
})
