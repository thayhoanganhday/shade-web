import { getShopItem } from '../content/shopItems'
import type { Progress, Slot } from '../types'

export const STORAGE_KEY = 'shade:v1'

export function initialProgress(): Progress {
  return { version: 1, leaves: 0, coins: 0, owned: [], equipped: {}, deck: [] }
}

const SLOT_KEYS: Slot[] = ['fence', 'scarf', 'flower', 'background']
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0
const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')

function sanitizeProgress(v: unknown): Progress {
  if (!v || typeof v !== 'object') return initialProgress()
  const p = v as Record<string, unknown>
  if (p.version !== 1 || !isCount(p.leaves) || !isCount(p.coins)) return initialProgress()
  if (!isStringArray(p.owned) || !isStringArray(p.deck)) return initialProgress()
  if (!p.equipped || typeof p.equipped !== 'object') return initialProgress()

  const owned = p.owned.filter((id) => getShopItem(id) !== undefined)
  const equipped: Partial<Record<Slot, string>> = {}
  for (const [k, val] of Object.entries(p.equipped)) {
    if (SLOT_KEYS.includes(k as Slot) && typeof val === 'string' && getShopItem(val)?.slot === k) {
      equipped[k as Slot] = val
    }
  }

  return {
    version: 1,
    leaves: p.leaves,
    coins: p.coins,
    owned,
    equipped,
    deck: p.deck,
  }
}

function defaultStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function loadProgress(storage: Storage | null = defaultStorage()): Progress {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (!raw) return initialProgress()
    const parsed: unknown = JSON.parse(raw)
    return sanitizeProgress(parsed)
  } catch {
    return initialProgress()
  }
}

export function saveProgress(p: Progress, storage: Storage | null = defaultStorage()): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    // Trình duyệt chặn lưu trữ: web vẫn chạy, chỉ không nhớ sau F5.
  }
}
