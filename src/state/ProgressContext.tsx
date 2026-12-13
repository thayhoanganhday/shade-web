import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { QUESTION_IDS_BY_DIFFICULTY } from '../content/questions'
import { getShopItem } from '../content/shopItems'
import type { Progress } from '../types'
import { recordCommunityContribution } from './communityStats'
import * as logic from './progress'
import type { BuyResult } from './progress'
import { initialProgress, loadProgress, saveProgress } from './storage'

type ProgressApi = {
  progress: Progress
  startRound(): string[]
  finishRound(correct: number): boolean
  addLeaves(count: number): void
  buy(itemId: string): BuyResult
  toggleEquip(itemId: string): void
  reset(): void
}

const ProgressContext = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Giữ bản mới nhất trong ref để các hàm gọi liên tiếp (vd. bấm hai lần) không đọc state cũ.
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const current = useRef<Progress>(progress)
  // Lượt đang mở chỉ nằm trong bộ nhớ: F5 là huỷ lượt.
  const activeRound = useRef<string[] | null>(null)

  const commit = useCallback((next: Progress) => {
    current.current = next
    saveProgress(next)
    setProgress(next)
  }, [])

  const startRound = useCallback(() => {
    const { progress: next, roundIds } = logic.startRound(current.current, QUESTION_IDS_BY_DIFFICULTY)
    activeRound.current = roundIds
    commit(next)
    return roundIds
  }, [commit])

  const finishRound = useCallback(
    (correct: number) => {
      if (!activeRound.current) return false
      activeRound.current = null
      const prevLeaves = current.current.leaves
      const next = logic.applyRoundResult(current.current, correct)
      const delta = next.leaves - prevLeaves
      if (delta > 0) recordCommunityContribution(delta)
      commit(next)
      return true
    },
    [commit],
  )

  const addLeaves = useCallback(
    (count: number) => {
      if (count > 0) recordCommunityContribution(count)
      commit(logic.addLeaves(current.current, count))
    },
    [commit],
  )

  const buy = useCallback(
    (itemId: string): BuyResult => {
      const item = getShopItem(itemId)
      if (!item) return { ok: false, reason: 'owned' }
      const result = logic.buyItem(current.current, item)
      if (result.ok) commit(result.progress)
      return result
    },
    [commit],
  )

  const toggleEquip = useCallback(
    (itemId: string) => {
      const item = getShopItem(itemId)
      if (item) commit(logic.toggleEquip(current.current, item))
    },
    [commit],
  )

  const reset = useCallback(() => {
    activeRound.current = null
    commit(initialProgress())
  }, [commit])

  const value = useMemo(
    () => ({ progress, startRound, finishRound, addLeaves, buy, toggleEquip, reset }),
    [progress, startRound, finishRound, addLeaves, buy, toggleEquip, reset],
  )
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress phải nằm trong ProgressProvider')
  return ctx
}
