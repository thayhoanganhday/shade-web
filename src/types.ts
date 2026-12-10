export type Difficulty = 'easy' | 'medium' | 'hard'

export type Question = {
  id: string
  difficulty: Difficulty
  prompt: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}

export type Slot = 'fence' | 'scarf' | 'flower' | 'background'

export type ShopItem = {
  id: string
  slot: Slot
  name: string
  price: number
  description: string
}

export type Progress = {
  version: 1
  leaves: number
  coins: number
  owned: string[]
  equipped: Partial<Record<Slot, string>>
  deck: string[]
}
