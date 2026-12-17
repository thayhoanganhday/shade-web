import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { QUESTION_IDS_BY_DIFFICULTY } from '../content/questions'
import { getShopItem } from '../content/shopItems'
import {
  fetchRemoteCommunityTotals,
  hasSyncedCompanion,
  incrementRemoteCommunityStats,
  loadCachedRemoteTotals,
  type RemoteCommunityTotals,
} from '../lib/supabaseCommunityStats'
import type { Progress } from '../types'
import { recordCommunityContribution } from './communityStats'
import {
  consumeDailyPlay,
  DAILY_PLAYS_KEY,
  getDailyLimitState,
  type DailyLimitState,
} from './dailyLimit'
import * as logic from './progress'
import type { BuyResult } from './progress'
import { initialProgress, loadProgress, saveProgress } from './storage'

type ProgressApi = {
  progress: Progress
  dailyLimit: DailyLimitState
  remoteStats: RemoteCommunityTotals | null
  refreshCommunityStats(): void
  startRound(): string[]
  finishRound(correct: number): boolean
  addLeaves(count: number): void
  buy(itemId: string): BuyResult
  toggleEquip(itemId: string): void
  reset(): void
}

const isJsdom = () => typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)

const ProgressContext = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Giữ bản mới nhất trong ref để các hàm gọi liên tiếp (vd. bấm hai lần) không đọc state cũ.
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [dailyLimit, setDailyLimit] = useState<DailyLimitState>(() => getDailyLimitState())
  const [remoteStats, setRemoteStats] = useState<RemoteCommunityTotals | null>(() =>
    loadCachedRemoteTotals(),
  )
  const current = useRef<Progress>(progress)
  const dailyLimitRef = useRef<DailyLimitState>(dailyLimit)
  const mountedRef = useRef(true)
  // Lượt đang mở chỉ nằm trong bộ nhớ: F5 là huỷ lượt, không làm mất câu trong deck.
  const activeRound = useRef<string[] | null>(null)
  const pendingDeck = useRef<string[] | null>(null)

  const commit = useCallback((next: Progress) => {
    current.current = next
    saveProgress(next)
    setProgress(next)
  }, [])

  const syncDailyLimit = useCallback(() => {
    const latest = getDailyLimitState()
    dailyLimitRef.current = latest
    setDailyLimit(latest)
    return latest
  }, [])

  const refreshCommunityStats = useCallback(() => {
    if (isJsdom()) return
    void fetchRemoteCommunityTotals().then((totals) => {
      if (mountedRef.current && totals) setRemoteStats(totals)
    })
  }, [])

  useEffect(() => {
    mountedRef.current = true
    refreshCommunityStats()
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === DAILY_PLAYS_KEY) syncDailyLimit()
    }
    const onFocus = () => {
      syncDailyLimit()
      refreshCommunityStats()
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncDailyLimit()
        refreshCommunityStats()
      }
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      mountedRef.current = false
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [syncDailyLimit, refreshCommunityStats])

  const startRound = useCallback(() => {
    const latestLimit = syncDailyLimit()
    if (!latestLimit.canPlay) return []
    const { progress: next, roundIds } = logic.startRound(current.current, QUESTION_IDS_BY_DIFFICULTY)
    activeRound.current = roundIds
    pendingDeck.current = next.deck
    const nextLimit = consumeDailyPlay()
    dailyLimitRef.current = nextLimit
    setDailyLimit(nextLimit)
    return roundIds
  }, [syncDailyLimit])

  const finishRound = useCallback(
    (correct: number) => {
      if (!activeRound.current) return false
      activeRound.current = null
      const deckToCommit = pendingDeck.current
      pendingDeck.current = null
      const base = deckToCommit ? { ...current.current, deck: deckToCommit } : current.current
      const prevLeaves = base.leaves
      const next = logic.applyRoundResult(base, correct)
      const delta = next.leaves - prevLeaves
      if (delta > 0) {
        recordCommunityContribution(delta)
        if (!isJsdom()) {
          const isNewCompanion = !hasSyncedCompanion()
          setRemoteStats((prev) =>
            prev
              ? {
                  ...prev,
                  extraLeaves: prev.extraLeaves + delta,
                  extraCompanions: prev.extraCompanions + (isNewCompanion ? 1 : 0),
                }
              : prev,
          )
          void incrementRemoteCommunityStats(delta, isNewCompanion).then((totals) => {
            if (mountedRef.current && totals) setRemoteStats(totals)
          })
        }
      }
      commit(next)
      syncDailyLimit()
      return true
    },
    [commit, syncDailyLimit],
  )

  const addLeaves = useCallback(
    (count: number) => {
      if (count > 0) {
        recordCommunityContribution(count)
        if (!isJsdom()) {
          const isNewCompanion = !hasSyncedCompanion()
          setRemoteStats((prev) =>
            prev
              ? {
                  ...prev,
                  extraLeaves: prev.extraLeaves + count,
                  extraCompanions: prev.extraCompanions + (isNewCompanion ? 1 : 0),
                }
              : prev,
          )
          void incrementRemoteCommunityStats(count, isNewCompanion).then((totals) => {
            if (mountedRef.current && totals) setRemoteStats(totals)
          })
        }
      }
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
    pendingDeck.current = null
    commit(initialProgress())
  }, [commit])

  const value = useMemo(
    () => ({
      progress,
      dailyLimit,
      remoteStats,
      refreshCommunityStats,
      startRound,
      finishRound,
      addLeaves,
      buy,
      toggleEquip,
      reset,
    }),
    [
      progress,
      dailyLimit,
      remoteStats,
      refreshCommunityStats,
      startRound,
      finishRound,
      addLeaves,
      buy,
      toggleEquip,
      reset,
    ],
  )
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress phải nằm trong ProgressProvider')
  return ctx
}
