import { beforeEach, describe, expect, it } from 'vitest'
import {
  getActiveStreak,
  loadPlayStreak,
  PLAY_STREAK_KEY,
  recordPlayStreak,
  resetPlayStreak,
} from './streak'

describe('streak', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('ngày 1 trả về 1, ngày 2 liên tiếp trả về 2', () => {
    const day1 = new Date(2026, 11, 18, 10, 0, 0)
    const day2 = new Date(2026, 11, 19, 9, 0, 0)

    expect(getActiveStreak(day1)).toBe(0)
    expect(recordPlayStreak(day1)).toBe(1)
    expect(getActiveStreak(day1)).toBe(1)

    expect(recordPlayStreak(day2)).toBe(2)
    expect(getActiveStreak(day2)).toBe(2)
  })

  it('chơi nhiều lần trong cùng một ngày không tăng thêm', () => {
    const morning = new Date(2026, 11, 18, 8, 0, 0)
    const evening = new Date(2026, 11, 18, 21, 0, 0)

    expect(recordPlayStreak(morning)).toBe(1)
    expect(recordPlayStreak(evening)).toBe(1)
    expect(getActiveStreak(evening)).toBe(1)
  })

  it('cách 2 ngày thì getActiveStreak() về 0 và lần chơi mới bắt đầu lại từ 1', () => {
    const day1 = new Date(2026, 11, 18, 10, 0, 0)
    const day3 = new Date(2026, 11, 20, 10, 0, 0)

    recordPlayStreak(day1)
    expect(getActiveStreak(day3)).toBe(0)
    expect(recordPlayStreak(day3)).toBe(1)
  })

  it('xử lý an toàn khi JSON hỏng hoặc dữ liệu không hợp lệ', () => {
    localStorage.setItem(PLAY_STREAK_KEY, '{broken-json')
    expect(loadPlayStreak()).toBeNull()
    expect(getActiveStreak()).toBe(0)

    localStorage.setItem(PLAY_STREAK_KEY, JSON.stringify({ lastPlayedDate: 'invalid', streak: -2 }))
    expect(loadPlayStreak()).toBeNull()
    expect(getActiveStreak()).toBe(0)

    resetPlayStreak()
    expect(localStorage.getItem(PLAY_STREAK_KEY)).toBeNull()
  })
})
