export interface ShadeSpot {
  id: string
  name: string
  address: string
  coordinates: { lat: number; lng: number }
  status: 'Đã dựng' | 'Đang chuẩn bị'
  builtAt: string
  participants: string[]
  amenities: string[]
  description: string
  isSample?: boolean
}

export const SHADE_SPOTS: ShadeSpot[] = [
  {
    id: 'phan-dinh-phung-01',
    name: 'Trạm Bóng Mát Phan Đình Phùng',
    address: 'Vỉa hè phố Phan Đình Phùng, quận Ba Đình, Hà Nội',
    coordinates: { lat: 21.0406, lng: 105.8408 },
    status: 'Đã dựng',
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
