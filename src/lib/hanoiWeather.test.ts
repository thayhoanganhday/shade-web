import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  DEFAULT_HANOI_TEMP,
  HANOI_WEATHER_CACHE_KEY,
  fetchHanoiTemperature,
  loadCachedHanoiTemp,
  todayDateKey,
} from './hanoiWeather'

describe('hanoiWeather', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('dùng lại cache hợp lệ cùng ngày và bỏ qua cache ngày cũ', () => {
    const today = todayDateKey()
    localStorage.setItem(
      HANOI_WEATHER_CACHE_KEY,
      JSON.stringify({ date: today, temperature: 23 }),
    )
    expect(loadCachedHanoiTemp(today)).toBe(23)

    localStorage.setItem(
      HANOI_WEATHER_CACHE_KEY,
      JSON.stringify({ date: '2020-01-01', temperature: 31 }),
    )
    expect(loadCachedHanoiTemp(today)).toBeNull()
  })

  it('fetchHanoiTemperature gọi đúng Open-Meteo, làm tròn và lưu cache hôm nay', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ current: { temperature_2m: 24.6 } }),
    })

    const temp = await fetchHanoiTemperature(mockFetch as unknown as typeof fetch)
    expect(temp).toBe(25)
    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.open-meteo.com/v1/forecast?latitude=21.0285&longitude=105.8542&current=temperature_2m&timezone=Asia%2FBangkok',
    )
    expect(loadCachedHanoiTemp()).toBe(25)
  })

  it('fallback về DEFAULT_HANOI_TEMP khi lỗi mạng hoặc HTTP lỗi', async () => {
    const failingFetch = vi.fn().mockRejectedValue(new Error('Network error'))
    await expect(fetchHanoiTemperature(failingFetch as unknown as typeof fetch)).resolves.toBe(
      DEFAULT_HANOI_TEMP,
    )

    const httpErrorFetch = vi.fn().mockResolvedValue({ ok: false })
    await expect(fetchHanoiTemperature(httpErrorFetch as unknown as typeof fetch)).resolves.toBe(
      DEFAULT_HANOI_TEMP,
    )
  })
})
