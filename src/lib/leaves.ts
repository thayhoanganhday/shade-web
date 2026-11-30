export const MAX_LEAF_SLOTS = 12

export function visibleLeaves(total: number): number {
  return Math.max(0, Math.min(MAX_LEAF_SLOTS, total))
}

export function overflowLeaves(total: number): number {
  return Math.max(0, total - MAX_LEAF_SLOTS)
}
