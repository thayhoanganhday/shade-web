import { beforeEach, describe, expect, it } from 'vitest'
import type { ShadeSpot } from '../content/shadeSpots'
import { COMMUNITY_SPOTS_KEY, loadCommunitySpots, saveCommunitySpots } from './spotStorage'

const SAMPLE_SPOT: ShadeSpot = {
  id: 'community-1',
  name: 'Gốc cây xà cừ ngõ 12 Đào Tấn',
  address: 'Ngõ 12 Đào Tấn, Ba Đình, Hà Nội',
  coordinates: { lat: 21.033, lng: 105.81 },
  status: 'Đã dựng',
  category: 'public',
  verificationStatus: 'community',
  builtAt: '10:00 · 12/12/2026',
  participants: ['An', 'Bình'],
  amenities: [],
  description: 'Điểm dừng công cộng',
  photos: ['data:image/jpeg;base64,abc', 'data:image/jpeg;base64,def'],
}

describe('spotStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('lưu và đọc danh sách điểm cộng đồng hợp lệ', () => {
    expect(saveCommunitySpots([SAMPLE_SPOT])).toBe(true)
    expect(loadCommunitySpots()).toEqual([SAMPLE_SPOT])
  })

  it('lọc bỏ dữ liệu lỗi khi đọc từ localStorage', () => {
    const missingAmenities = { ...SAMPLE_SPOT, id: 'bad-1', amenities: undefined }
    const outOfRangeCoords = { ...SAMPLE_SPOT, id: 'bad-2', coordinates: { lat: 120, lng: 105 } }
    localStorage.setItem(
      COMMUNITY_SPOTS_KEY,
      JSON.stringify([SAMPLE_SPOT, missingAmenities, outOfRangeCoords, { bad: true }, null]),
    )
    expect(loadCommunitySpots()).toEqual([SAMPLE_SPOT])
  })

  it('trả về mảng rỗng nếu JSON hỏng', () => {
    localStorage.setItem(COMMUNITY_SPOTS_KEY, '{not-json')
    expect(loadCommunitySpots()).toEqual([])
  })
})
