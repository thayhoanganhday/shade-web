import type { ShadeSpot } from '../content/shadeSpots'

export const COMMUNITY_BASELINES = {
  leaves: 428,
  companions: 120,
  verifiedSpots: 4,
  goal: 1000,
} as const

export const COMMUNITY_META_KEY = 'shade:community-meta:v1'

export type CommunityMeta = {
  totalEarnedLeaves: number
  hasJoined: boolean
}

export type CommunityStats = {
  totalLeaves: number
  totalCompanions: number
  verifiedSpots: number
  goal: number
  percentDisplay: number
  progressWidth: number
}

const DEFAULT_META: CommunityMeta = {
  totalEarnedLeaves: 0,
  hasJoined: false,
}

export function loadCommunityMeta(): CommunityMeta {
  try {
    const raw = localStorage.getItem(COMMUNITY_META_KEY)
    if (!raw) return { ...DEFAULT_META }
    const parsed = JSON.parse(raw) as Partial<CommunityMeta>
    const totalEarnedLeaves =
      typeof parsed.totalEarnedLeaves === 'number' &&
      Number.isFinite(parsed.totalEarnedLeaves) &&
      parsed.totalEarnedLeaves > 0
        ? Math.floor(parsed.totalEarnedLeaves)
        : 0
    const hasJoined = Boolean(parsed.hasJoined) || totalEarnedLeaves > 0
    return { totalEarnedLeaves, hasJoined }
  } catch {
    return { ...DEFAULT_META }
  }
}

export function saveCommunityMeta(meta: CommunityMeta): void {
  try {
    localStorage.setItem(COMMUNITY_META_KEY, JSON.stringify(meta))
  } catch {
    // Bỏ qua khi storage bị chặn hoặc đầy
  }
}

export function recordCommunityContribution(leavesAdded: number): CommunityMeta {
  const current = loadCommunityMeta()
  if (leavesAdded <= 0 || !Number.isFinite(leavesAdded)) return current
  const next: CommunityMeta = {
    totalEarnedLeaves: current.totalEarnedLeaves + Math.floor(leavesAdded),
    hasJoined: true,
  }
  saveCommunityMeta(next)
  return next
}

export function computeCommunityStats(
  progressLeaves: number,
  spots: readonly ShadeSpot[],
  meta: CommunityMeta = loadCommunityMeta(),
): CommunityStats {
  const safeProgressLeaves =
    typeof progressLeaves === 'number' && Number.isFinite(progressLeaves) && progressLeaves > 0
      ? Math.floor(progressLeaves)
      : 0
  const totalLeaves = COMMUNITY_BASELINES.leaves + Math.max(safeProgressLeaves, meta.totalEarnedLeaves)
  const totalCompanions =
    COMMUNITY_BASELINES.companions + (meta.hasJoined || safeProgressLeaves > 0 ? 1 : 0)
  const extraVerifiedSpots = Math.max(
    0,
    spots.filter((s) => s.verificationStatus === 'verified').length - 1,
  )
  const verifiedSpots = COMMUNITY_BASELINES.verifiedSpots + extraVerifiedSpots
  const goal = COMMUNITY_BASELINES.goal
  const percentRaw = (totalLeaves / goal) * 100
  const percentDisplay = Math.min(100, Math.round(percentRaw * 10) / 10)
  const progressWidth = Math.min(100, Math.max(0, percentRaw))

  return {
    totalLeaves,
    totalCompanions,
    verifiedSpots,
    goal,
    percentDisplay,
    progressWidth,
  }
}
