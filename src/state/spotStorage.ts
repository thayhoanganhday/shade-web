import type { ShadeSpot } from '../content/shadeSpots'

export const COMMUNITY_SPOTS_KEY = 'shade:community-spots:v1'

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string')

function isValidSpot(raw: unknown): raw is ShadeSpot {
  if (!raw || typeof raw !== 'object') return false
  const s = raw as Record<string, unknown>
  if (typeof s.id !== 'string' || !s.id.trim()) return false
  if (typeof s.name !== 'string' || !s.name.trim()) return false
  if (typeof s.address !== 'string' || !s.address.trim()) return false
  if (typeof s.builtAt !== 'string' || typeof s.description !== 'string') return false
  if (!s.coordinates || typeof s.coordinates !== 'object') return false
  const coords = s.coordinates as Record<string, unknown>
  if (
    typeof coords.lat !== 'number' ||
    !Number.isFinite(coords.lat) ||
    coords.lat < -90 ||
    coords.lat > 90
  ) {
    return false
  }
  if (
    typeof coords.lng !== 'number' ||
    !Number.isFinite(coords.lng) ||
    coords.lng < -180 ||
    coords.lng > 180
  ) {
    return false
  }
  if (s.category !== 'public' && s.category !== 'private') return false
  if (s.verificationStatus !== 'verified' && s.verificationStatus !== 'community') return false
  if (!isStringArray(s.participants) || !isStringArray(s.amenities)) return false
  if (s.photos !== undefined && !isStringArray(s.photos)) return false
  if (s.safetyCommitments !== undefined && !isStringArray(s.safetyCommitments)) return false
  return true
}

export function loadCommunitySpots(): ShadeSpot[] {
  try {
    const raw = localStorage.getItem(COMMUNITY_SPOTS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isValidSpot)
  } catch {
    return []
  }
}

export function saveCommunitySpots(spots: ShadeSpot[]): boolean {
  try {
    localStorage.setItem(COMMUNITY_SPOTS_KEY, JSON.stringify(spots))
    return true
  } catch {
    return false
  }
}
