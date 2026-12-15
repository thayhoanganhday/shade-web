import { beforeEach, describe, expect, it } from 'vitest'
import {
  consumeDailyPlay,
  DAILY_PLAYS_KEY,
  getDailyLimitState,
  loadDailyPlays,
  MAX_DAILY_ROUNDS,
  resetDailyPlays,
} from './dailyLimit'

describe('dailyLimit', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('mặc định cho phép 3 lượt mỗi ngày và đếm giảm dần sau mỗi lượt', () => {
    const day = '2026-12-15'
    expect(getDailyLimitState(day)).toEqual({
      used: 0,
      limit: MAX_DAILY_ROUNDS,
      remaining: 3,
      canPlay: true,
    })

    expect(consumeDailyPlay(day)).toEqual({ used: 1, limit: 3, remaining: 2, canPlay: true })
    expect(consumeDailyPlay(day)).toEqual({ used: 2, limit: 3, remaining: 1, canPlay: true })
    expect(consumeDailyPlay(day)).toEqual({ used: 3, limit: 3, remaining: 0, canPlay: false })
    // Lượt 4 vẫn giữ ở mức 3/3 và canPlay = false
    expect(consumeDailyPlay(day)).toEqual({ used: 3, limit: 3, remaining: 0, canPlay: false })
  })

  it('sang ngày mới tự động reset về 0/3', () => {
    consumeDailyPlay('2026-12-15')
    consumeDailyPlay('2026-12-15')
    consumeDailyPlay('2026-12-15')
    expect(getDailyLimitState('2026-12-15').canPlay).toBe(false)

    expect(getDailyLimitState('2026-12-16')).toEqual({
      used: 0,
      limit: 3,
      remaining: 3,
      canPlay: true,
    })
  })

  it('xử lý an toàn khi dữ liệu localStorage bị hỏng', () => {
    localStorage.setItem(DAILY_PLAYS_KEY, '{invalid-json')
    expect(loadDailyPlays('2026-12-15')).toEqual({ date: '2026-12-15', used: 0 })
    expect(getDailyLimitState('2026-12-15').canPlay).toBe(true)

    resetDailyPlays()
    expect(localStorage.getItem(DAILY_PLAYS_KEY)).toBeNull()
  })
})
