export type SpotCategory = 'public' | 'private'
export type SpotVerificationStatus = 'verified' | 'community'

export const SPOT_CATEGORIES: {
  id: SpotCategory
  label: string
  shortLabel: string
  examples: string
}[] = [
  {
    id: 'public',
    label: 'Điểm dừng công cộng',
    shortLabel: 'Điểm dừng công cộng',
    examples: 'Gốc cây, ghế đá, sảnh chờ…',
  },
  {
    id: 'private',
    label: 'Điểm dừng tại mặt bằng tư nhân',
    shortLabel: 'Mặt bằng tư nhân',
    examples: 'Hộ gia đình mặt phố, quán cà phê, cửa hàng tạp hóa,…',
  },
]

export const SAFETY_CRITERIA = [
  'Không nằm sát đường vành đai, trục đường lớn hoặc công trường thi công.',
  'Không cản trở lối đi bộ, không chiếm dụng lòng đường/vỉa hè trái phép.',
  'Có bóng râm / mái che và ánh sáng đèn đường vào buổi tối.',
] as const

export const VERIFICATION_LABELS: Record<SpotVerificationStatus, string> = {
  verified: 'Đã xác thực bởi Keep The SHADE',
  community: 'Cộng đồng đề xuất',
}

export interface ShadeSpot {
  id: string
  name: string
  address: string
  coordinates: { lat: number; lng: number }
  status: 'Đã dựng' | 'Đang chuẩn bị'
  category: SpotCategory
  verificationStatus: SpotVerificationStatus
  builtAt: string
  participants: string[]
  amenities: string[]
  description: string
  photos?: string[]
  safetyCommitments?: string[]
  isSample?: boolean
}

export const SHADE_SPOTS: ShadeSpot[] = [
  {
    id: 'phan-dinh-phung-01',
    name: 'Trạm Bóng Mát Phan Đình Phùng',
    address: 'Vỉa hè phố Phan Đình Phùng, quận Ba Đình, Hà Nội',
    coordinates: { lat: 21.0406, lng: 105.8408 },
    status: 'Đã dựng',
    category: 'public',
    verificationStatus: 'verified',
    builtAt: '08:30 · Chủ nhật, 06/12/2026',
    participants: [
      'Phương Linh',
      'Gia Hân',
      'Minh Khuê',
      'Thanh Vân',
      'Hoàng Anh',
      'Minh Tú',
    ],
    amenities: [
      'Tán cây sấu cổ thụ',
      'Ghế gỗ nghỉ chân',
      'Bình nước mát miễn phí',
      'Ô che nắng dự phòng',
    ],
    description:
      'Điểm dừng chân râm mát dưới hàng sấu cổ thụ, hỗ trợ các cô chú bán hàng rong, shipper và tài xế xe ôm nghỉ ngơi, tiếp nước giữa giờ trưa nắng gắt.',
    isSample: true,
  },
]
