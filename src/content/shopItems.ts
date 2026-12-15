import type { ShopItem, Slot } from '../types'

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'fence-wood', slot: 'fence', name: 'Rào gỗ mộc', price: 30, description: 'Hàng rào gỗ ấm áp che chở gốc cây non.' },
  { id: 'fence-white', slot: 'fence', name: 'Rào trắng công viên', price: 50, description: 'Rào cọc trắng gọn gàng như góc vườn Hà Nội.' },
  { id: 'fence-bamboo', slot: 'fence', name: 'Rào tre xanh', price: 70, description: 'Cọc tre buộc lạt mộc mạc, đậm chất Việt.' },

  { id: 'scarf-red', slot: 'scarf', name: 'Khăn len đỏ', price: 40, description: 'Giữ ấm cho SHADE những ngày gió mùa đông bắc.' },
  { id: 'scarf-plaid', slot: 'scarf', name: 'Khăn caro thu Hà Nội', price: 55, description: 'Họa tiết caro nâu – be thanh lịch ngày trở gió.' },
  { id: 'scarf-knit', slot: 'scarf', name: 'Khăn dệt xanh cốm', price: 70, description: 'Màu xanh cốm dịu mắt, mang hơi thở mùa thu.' },

  { id: 'flower-hoasua', slot: 'flower', name: 'Hoa sữa', price: 50, description: 'Chùm hoa trắng kem dịu hương mùa thu Hà Nội.' },
  { id: 'flower-phuong', slot: 'flower', name: 'Hoa phượng', price: 75, description: 'Đỏ rực góc phố mùa hè sân trường.' },
  { id: 'flower-banglang', slot: 'flower', name: 'Hoa bằng lăng', price: 85, description: 'Sắc tím mộng mơ mỗi độ đầu hạ Hà Nội.' },

  { id: 'bg-polka', slot: 'background', name: 'Chấm bi', price: 60, description: 'Nền vàng ấm chấm bi trắng tươi vui phủ toàn bộ trang web.' },
  { id: 'bg-tet', slot: 'background', name: 'Tết', price: 100, description: 'Nền toàn trang rộn ràng sắc xuân với đèn lồng, hoa đào mai và pháo hoa.' },
  { id: 'bg-christmas', slot: 'background', name: 'Giáng Sinh', price: 100, description: 'Nền toàn trang mùa đông xanh dịu với dây đèn ấm áp và tuyết rơi nhẹ.' },
]

export const SLOT_LABELS: Record<Slot, string> = {
  fence: 'Hàng rào',
  scarf: 'Khăn quàng',
  flower: 'Hoa',
  background: 'Nền',
}

export const SLOTS: Slot[] = ['fence', 'scarf', 'flower', 'background']

export function getShopItem(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((i) => i.id === id)
}
