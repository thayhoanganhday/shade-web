import { todayDateKey, yesterdayDateKey } from '../lib/hanoiWeather'

export const PLAY_STREAK_KEY = 'shade:play-streak:v1'

export type PlayStreakRecord = {
  lastPlayedDate: string
  streak: number
}

export function loadPlayStreak(): PlayStreakRecord | null {
  try {
    const raw = localStorage.getItem(PLAY_STREAK_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { lastPlayedDate?: unknown; streak?: unknown }
    if (
      parsed &&
      typeof parsed.lastPlayedDate === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastPlayedDate) &&
      typeof parsed.streak === 'number' &&
      Number.isInteger(parsed.streak) &&
      parsed.streak >= 1
    ) {
      return {
        lastPlayedDate: parsed.lastPlayedDate,
        streak: parsed.streak,
      }
    }
    return null
  } catch {
    return null
  }
}

export function getActiveStreak(now = new Date()): number {
  const record = loadPlayStreak()
  if (!record) return 0
  const today = todayDateKey(now)
  const yesterday = yesterdayDateKey(now)
  if (record.lastPlayedDate === today || record.lastPlayedDate === yesterday) {
    return record.streak
  }
  return 0
}

export function recordPlayStreak(now = new Date()): number {
  const today = todayDateKey(now)
  const yesterday = yesterdayDateKey(now)
  const prev = loadPlayStreak()

  let streak: number
  if (prev && prev.lastPlayedDate === today) {
    streak = Math.max(1, prev.streak)
  } else if (prev && prev.lastPlayedDate === yesterday) {
    streak = prev.streak + 1
  } else {
    streak = 1
  }

  try {
    localStorage.setItem(
      PLAY_STREAK_KEY,
      JSON.stringify({ lastPlayedDate: today, streak }),
    )
  } catch {
    // Ignore storage quota errors
  }

  return streak
}

export function resetPlayStreak(): void {
  try {
    localStorage.removeItem(PLAY_STREAK_KEY)
  } catch {
    // Ignore storage errors
  }
}
