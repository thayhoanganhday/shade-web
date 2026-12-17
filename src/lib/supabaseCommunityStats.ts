export const SUPABASE_URL = 'https://rjcdmmcujtxtvezzpcwv.supabase.co'
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_B6nbXvewcdNYPT3r9PaNcg_-_Rp3Q2x'
export const COMMUNITY_REMOTE_CACHE_KEY = 'shade:community-remote:v1'
export const SUPABASE_JOINED_KEY = 'shade:supabase-joined:v1'

export function hasSyncedCompanion(): boolean {
  try {
    return localStorage.getItem(SUPABASE_JOINED_KEY) === 'true'
  } catch {
    return false
  }
}

export function markSyncedCompanion(): void {
  try {
    localStorage.setItem(SUPABASE_JOINED_KEY, 'true')
  } catch {
    // Bỏ qua lỗi storage
  }
}

export type RemoteCommunityTotals = {
  extraLeaves: number
  extraCompanions: number
  extraVerifiedSpots: number
}

type RawRow = {
  extra_leaves?: unknown
  extra_companions?: unknown
  extra_verified_spots?: unknown
}

const nonNegativeInt = (v: unknown): number | null =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : null

function parseRemoteRow(raw: unknown): RemoteCommunityTotals | null {
  const row = Array.isArray(raw) ? raw[0] : raw
  if (!row || typeof row !== 'object') return null
  const r = row as RawRow
  const extraLeaves = nonNegativeInt(r.extra_leaves)
  const extraCompanions = nonNegativeInt(r.extra_companions)
  const extraVerifiedSpots = nonNegativeInt(r.extra_verified_spots)
  if (extraLeaves === null || extraCompanions === null || extraVerifiedSpots === null) {
    return null
  }
  return { extraLeaves, extraCompanions, extraVerifiedSpots }
}

export function loadCachedRemoteTotals(): RemoteCommunityTotals | null {
  try {
    const raw = localStorage.getItem(COMMUNITY_REMOTE_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<RemoteCommunityTotals> | null
    if (!parsed || typeof parsed !== 'object') return null
    const extraLeaves = nonNegativeInt(parsed.extraLeaves)
    const extraCompanions = nonNegativeInt(parsed.extraCompanions)
    const extraVerifiedSpots = nonNegativeInt(parsed.extraVerifiedSpots)
    if (extraLeaves === null || extraCompanions === null || extraVerifiedSpots === null) {
      return null
    }
    return { extraLeaves, extraCompanions, extraVerifiedSpots }
  } catch {
    return null
  }
}

export function saveCachedRemoteTotals(totals: RemoteCommunityTotals): void {
  try {
    localStorage.setItem(COMMUNITY_REMOTE_CACHE_KEY, JSON.stringify(totals))
  } catch {
    // Bỏ qua lỗi storage
  }
}

export async function fetchRemoteCommunityTotals(
  fetchImpl: typeof fetch = fetch,
): Promise<RemoteCommunityTotals | null> {
  try {
    const url = `${SUPABASE_URL}/rest/v1/community_stats?id=eq.1&select=extra_leaves,extra_companions,extra_verified_spots`
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Accept: 'application/json',
      },
    })
    if (!res.ok) return null
    const data: unknown = await res.json()
    const totals = parseRemoteRow(data)
    if (totals) saveCachedRemoteTotals(totals)
    return totals
  } catch {
    return null
  }
}

export async function incrementRemoteCommunityStats(
  leavesAdded: number,
  isNewCompanion: boolean,
  fetchImpl: typeof fetch = fetch,
): Promise<RemoteCommunityTotals | null> {
  const safeLeaves = Number.isFinite(leavesAdded) ? Math.floor(leavesAdded) : 0
  if (safeLeaves <= 0) return null

  let remaining = safeLeaves
  let markCompanion = isNewCompanion
  let latest: RemoteCommunityTotals | null = null

  try {
    while (remaining > 0) {
      const chunk = Math.min(5, remaining)
      const res = await fetchImpl(`${SUPABASE_URL}/rest/v1/rpc/increment_community_stats`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          p_leaves: chunk,
          p_is_new_companion: markCompanion,
        }),
      })
      if (!res.ok) return latest
      const data: unknown = await res.json()
      const parsed = parseRemoteRow(data)
      if (parsed) {
        latest = parsed
        saveCachedRemoteTotals(parsed)
        if (markCompanion) markSyncedCompanion()
      }
      remaining -= chunk
      markCompanion = false
    }
    return latest
  } catch {
    return latest
  }
}
