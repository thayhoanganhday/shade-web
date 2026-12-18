import { useEffect, useState } from 'react'

export const HANOI_WEATHER_CACHE_KEY = 'shade:hanoi-weather:v1'
export const DEFAULT_HANOI_TEMP = 28

const OPEN_METEO_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=21.0285&longitude=105.8542&current=temperature_2m&timezone=Asia%2FBangkok'

export function todayDateKey(now = new Date()): string {
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export function yesterdayDateKey(now = new Date()): string {
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  return todayDateKey(yesterday)
}

export function loadCachedHanoiTemp(dateKey = todayDateKey()): number | null {
  try {
    const raw = localStorage.getItem(HANOI_WEATHER_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { date?: unknown; temperature?: unknown }
    if (
      parsed &&
      parsed.date === dateKey &&
      typeof parsed.temperature === 'number' &&
      Number.isFinite(parsed.temperature)
    ) {
      return parsed.temperature
    }
    return null
  } catch {
    return null
  }
}

export async function fetchHanoiTemperature(fetchImpl: typeof fetch = fetch): Promise<number> {
  try {
    const res = await fetchImpl(OPEN_METEO_URL)
    if (!res.ok) return DEFAULT_HANOI_TEMP
    const data = (await res.json()) as { current?: { temperature_2m?: unknown } }
    const rawTemp = data?.current?.temperature_2m
    if (typeof rawTemp !== 'number' || !Number.isFinite(rawTemp)) {
      return DEFAULT_HANOI_TEMP
    }
    const temperature = Math.round(rawTemp)
    try {
      localStorage.setItem(
        HANOI_WEATHER_CACHE_KEY,
        JSON.stringify({ date: todayDateKey(), temperature }),
      )
    } catch {
      // Ignore storage quota errors
    }
    return temperature
  } catch {
    return DEFAULT_HANOI_TEMP
  }
}

export function useHanoiTemperature(): number {
  const [temperature, setTemperature] = useState<number>(
    () => loadCachedHanoiTemp() ?? DEFAULT_HANOI_TEMP,
  )

  useEffect(() => {
    if (loadCachedHanoiTemp() !== null) return
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return

    let cancelled = false
    fetchHanoiTemperature().then((temp) => {
      if (!cancelled) setTemperature(temp)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return temperature
}
