import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  COMMUNITY_REMOTE_CACHE_KEY,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_URL,
  fetchRemoteCommunityTotals,
  incrementRemoteCommunityStats,
  loadCachedRemoteTotals,
} from './supabaseCommunityStats'

describe('supabaseCommunityStats', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('fetchRemoteCommunityTotals gọi đúng Supabase REST API, parse và lưu cache', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ extra_leaves: 12, extra_companions: 5, extra_verified_spots: 2 }],
    })

    const totals = await fetchRemoteCommunityTotals(mockFetch as unknown as typeof fetch)
    expect(totals).toEqual({ extraLeaves: 12, extraCompanions: 5, extraVerifiedSpots: 2 })
    expect(mockFetch).toHaveBeenCalledWith(
      `${SUPABASE_URL}/rest/v1/community_stats?id=eq.1&select=extra_leaves,extra_companions,extra_verified_spots`,
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({ apikey: SUPABASE_PUBLISHABLE_KEY }),
      }),
    )
    expect(loadCachedRemoteTotals()).toEqual(totals)
  })

  it('incrementRemoteCommunityStats gọi đúng RPC và cập nhật cache', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ extra_leaves: 17, extra_companions: 6, extra_verified_spots: 2 }],
    })

    const totals = await incrementRemoteCommunityStats(
      5,
      true,
      mockFetch as unknown as typeof fetch,
    )
    expect(totals).toEqual({ extraLeaves: 17, extraCompanions: 6, extraVerifiedSpots: 2 })
    expect(mockFetch).toHaveBeenCalledWith(
      `${SUPABASE_URL}/rest/v1/rpc/increment_community_stats`,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ p_leaves: 5, p_is_new_companion: true }),
      }),
    )
    expect(loadCachedRemoteTotals()).toEqual(totals)
  })

  it('trả về null an toàn khi lỗi mạng hoặc HTTP lỗi', async () => {
    const errFetch = vi.fn().mockRejectedValue(new Error('offline'))
    await expect(fetchRemoteCommunityTotals(errFetch as unknown as typeof fetch)).resolves.toBeNull()

    const badRes = vi.fn().mockResolvedValue({ ok: false })
    await expect(
      incrementRemoteCommunityStats(1, false, badRes as unknown as typeof fetch),
    ).resolves.toBeNull()

    localStorage.setItem(COMMUNITY_REMOTE_CACHE_KEY, '{bad')
    expect(loadCachedRemoteTotals()).toBeNull()
  })
})
