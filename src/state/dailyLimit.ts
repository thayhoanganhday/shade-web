import { todayDateKey } from '../lib/hanoiWeather'

export const MAX_DAILY_ROUNDS = 3
export const DAILY_PLAYS_KEY = 'shade:daily-plays:v1'

export type DailyPlaysRecord = {
  date: string
  used: number
}

export type DailyLimitState = {
  used: number
  limit: number
  remaining: number
  canPlay: boolean
}

export function loadDailyPlays(dateKey: string = todayDateKey()): DailyPlaysRecord {
  try {
    const raw = localStorage.getItem(DAILY_PLAYS_KEY)
    if (!raw) return { date: dateKey, used: 0 }
    const parsed = JSON.parse(raw) as Partial<DailyPlaysRecord> | null
    if (!parsed || typeof parsed !== 'object' || parsed.date !== dateKey) {
      return { date: dateKey, used: 0 }
    }
    const used =
      typeof parsed.used === 'number' && Number.isFinite(parsed.used) && parsed.used >= 0
        ? Math.min(MAX_DAILY_ROUNDS, Math.floor(parsed.used))
        : 0
    return { date: dateKey, used }
  } catch {
    return { date: dateKey, used: 0 }
  }
}

export function getDailyLimitState(dateKey: string = todayDateKey()): DailyLimitState {
  const { used } = loadDailyPlays(dateKey)
  const remaining = Math.max(0, MAX_DAILY_ROUNDS - used)
  return {
    used,
    limit: MAX_DAILY_ROUNDS,
    remaining,
    canPlay: remaining > 0,
  }
}

export function consumeDailyPlay(dateKey: string = todayDateKey()): DailyLimitState {
  const current = loadDailyPlays(dateKey)
  const nextUsed = Math.min(MAX_DAILY_ROUNDS, current.used + 1)
  try {
    localStorage.setItem(DAILY_PLAYS_KEY, JSON.stringify({ date: dateKey, used: nextUsed }))
  } catch {
    // Bỏ qua lỗi storage
  }
  const remaining = Math.max(0, MAX_DAILY_ROUNDS - nextUsed)
  return {
    used: nextUsed,
    limit: MAX_DAILY_ROUNDS,
    remaining,
    canPlay: remaining > 0,
  }
}

export function resetDailyPlays(): void {
  try {
    localStorage.removeItem(DAILY_PLAYS_KEY)
  } catch {
    // Bỏ qua lỗi storage
  }
}
