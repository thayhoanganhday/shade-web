import { describe, expect, it } from 'vitest'
import { SHADE_SPOTS, type ShadeSpot } from '../content/shadeSpots'
import {
  COMMUNITY_META_KEY,
  computeCommunityStats,
  loadCommunityMeta,
  recordCommunityContribution,
} from './communityStats'

describe('communityStats', () => {
  it('trả về mốc mặc định cho người mới', () => {
    const stats = computeCommunityStats(0, SHADE_SPOTS)
    expect(stats.totalLeaves).toBe(428)
    expect(stats.totalCompanions).toBe(120)
    expect(stats.verifiedSpots).toBe(4)
    expect(stats.percentDisplay).toBe(42.8)
    expect(stats.goal).toBe(1000)
  })

  it('cộng dồn lá khi đóng góp và chỉ tăng người đồng hành lên 121 một lần', () => {
    recordCommunityContribution(1)
    recordCommunityContribution(5)

    const stats = computeCommunityStats(0, SHADE_SPOTS)
    expect(stats.totalLeaves).toBe(434)
    expect(stats.totalCompanions).toBe(121)
    expect(stats.percentDisplay).toBe(43.4)
  })

  it('tính đúng điểm dừng chân đã xác thực (chỉ cộng thêm điểm verified)', () => {
    const baseSpot = SHADE_SPOTS[0]
    const extraVerified: ShadeSpot = {
      ...baseSpot,
      id: 'spot-extra-verified',
      verificationStatus: 'verified',
    }
    const extraCommunity: ShadeSpot = {
      ...baseSpot,
      id: 'spot-extra-community',
      verificationStatus: 'community',
    }

    const stats = computeCommunityStats(0, [...SHADE_SPOTS, extraVerified, extraCommunity])
    expect(stats.verifiedSpots).toBe(5)
  })

  it('xử lý an toàn khi localStorage chứa JSON hỏng', () => {
    localStorage.setItem(COMMUNITY_META_KEY, '{invalid-json')
    expect(loadCommunityMeta()).toEqual({ totalEarnedLeaves: 0, hasJoined: false })
  })

  it('hiển thị đúng tổng số liệu đồng bộ từ thiết bị khác qua Supabase', () => {
    const stats = computeCommunityStats(0, SHADE_SPOTS, undefined, {
      extraLeaves: 15,
      extraCompanions: 6,
      extraVerifiedSpots: 2,
    })
    expect(stats.totalLeaves).toBe(443)
    expect(stats.totalCompanions).toBe(126)
    expect(stats.verifiedSpots).toBe(6)
    expect(stats.percentDisplay).toBe(44.3)
  })
})
