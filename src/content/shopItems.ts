import type { ShopItem, Slot } from '../types'

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'pot-clay', slot: 'pot', name: 'Chậu đất nung', price: 30, description: 'Đất nung xốp thoáng, giữ rễ mát.' },
  { id: 'pot-blue', slot: 'pot', name: 'Chậu gốm xanh', price: 60, description: 'Men gốm xanh mát mắt.' },
  { id: 'hat-nonla', slot: 'hat', name: 'Nón lá', price: 40, description: 'Che nắng trưa hè Hà Nội.' },
  { id: 'hat-wool', slot: 'hat', name: 'Mũ len', price: 50, description: 'Ấm áp cho ngày rét đậm.' },
  { id: 'flower-hoasua', slot: 'flower', name: 'Hoa sữa', price: 50, description: 'Mùi hương mùa thu Hà Nội.' },
  { id: 'flower-phuong', slot: 'flower', name: 'Hoa phượng', price: 80, description: 'Đỏ rực mùa hè sân trường.' },
  { id: 'bg-hoguom', slot: 'background', name: 'Hồ Gươm', price: 100, description: 'Mặt hồ xanh và cầu Thê Húc.' },
  { id: 'bg-phoco', slot: 'background', name: 'Phố cổ mùa mưa', price: 120, description: 'Mái ngói phố cổ dưới mưa.' },
]

export const SLOT_LABELS: Record<Slot, string> = {
  pot: 'Chậu',
  hat: 'Mũ',
  flower: 'Hoa',
  background: 'Nền',
}

export const SLOTS: Slot[] = ['pot', 'hat', 'flower', 'background']

export function getShopItem(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((i) => i.id === id)
}
