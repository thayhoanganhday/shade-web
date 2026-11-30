import { describe, expect, it } from 'vitest'
import { roundReward } from './rewards'

describe('rewards', () => {
  it('thưởng 1 lá và 10 xu/câu đúng', () => {
    expect(roundReward(0)).toEqual({ leaves: 1, coins: 0 })
    expect(roundReward(5)).toEqual({ leaves: 1, coins: 50 })
  })
})
