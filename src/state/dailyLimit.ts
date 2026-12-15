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

let memoryFallback: DailyPlaysRecord | null = null

function parseRecord(raw: string | null, dateKey: string): number | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<DailyPlaysRecord> | null
    if (!parsed || typeof parsed !== 'object' || parsed.date !== dateKey) return null
    if (typeof parsed.used === 'number' && Number.isFinite(parsed.used) && parsed.used >= 0) {
      return Math.min(MAX_DAILY_ROUNDS, Math.floor(parsed.used))
    }
    return null
  } catch {
    return null
  }
}

export function loadDailyPlays(dateKey: string = todayDateKey()): DailyPlaysRecord {
  let localUsed: number | null = null
  try {
    localUsed = parseRecord(localStorage.getItem(DAILY_PLAYS_KEY), dateKey)
  } catch {
    localUsed = null
  }

  let sessionUsed: number | null = null
  try {
    sessionUsed = parseRecord(sessionStorage.getItem(DAILY_PLAYS_KEY), dateKey)
  } catch {
    sessionUsed = null
  }

  const memUsed = memoryFallback && memoryFallback.date === dateKey ? memoryFallback.used : null
  const used = Math.max(localUsed ?? 0, sessionUsed ?? 0, memUsed ?? 0)
  return { date: dateKey, used }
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
  const payload = JSON.stringify({ date: dateKey, used: nextUsed })
  let savedToLocal = false
  try {
    localStorage.setItem(DAILY_PLAYS_KEY, payload)
    savedToLocal = true
  } catch {
    // Fallback sang sessionStorage + bộ nhớ nếu localStorage bị chặn hoặc đầy quota
  }
  if (!savedToLocal) {
    memoryFallback = { date: dateKey, used: nextUsed }
    try {
      sessionStorage.setItem(DAILY_PLAYS_KEY, payload)
    } catch {
      // Bỏ qua lỗi sessionStorage
    }
  } else {
    memoryFallback = null
    try {
      sessionStorage.removeItem(DAILY_PLAYS_KEY)
    } catch {
      // Bỏ qua lỗi sessionStorage
    }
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
  memoryFallback = null
  try {
    localStorage.removeItem(DAILY_PLAYS_KEY)
  } catch {
    // Bỏ qua lỗi storage
  }
  try {
    sessionStorage.removeItem(DAILY_PLAYS_KEY)
  } catch {
    // Bỏ qua lỗi storage
  }
}
