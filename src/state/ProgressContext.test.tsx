import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'
import { ProgressProvider, useProgress } from './ProgressContext'
import { initialProgress } from './storage'

const wrapper = ({ children }: { children: ReactNode }) => <ProgressProvider>{children}</ProgressProvider>
const renderProvider = () => renderHook(() => useProgress(), { wrapper })

describe('ProgressContext', () => {
  it('finishRound chỉ thưởng một lần cho một lượt', () => {
    const h = renderProvider()
    act(() => { h.result.current.startRound() })
    let first = false
    let second = true
    act(() => { first = h.result.current.finishRound(4) })
    act(() => { second = h.result.current.finishRound(4) })
    expect(first).toBe(true)
    expect(second).toBe(false)
    expect(h.result.current.progress).toMatchObject({ leaves: 1, coins: 20 })
    expect(JSON.parse(localStorage.getItem('shade:v1')!)).toMatchObject({ leaves: 1, coins: 20 })
  })

  it('F5 giữa lượt: không thưởng và không làm mất câu trong deck', () => {
    const h = renderProvider()
    act(() => { h.result.current.startRound() })
    expect(localStorage.getItem('shade:v1')).toBeNull()
    h.unmount()
    const h2 = renderProvider()
    let rewarded = true
    act(() => { rewarded = h2.result.current.finishRound(10) })
    expect(rewarded).toBe(false)
    expect(h2.result.current.progress.leaves).toBe(0)
  })

  it('mua và trang bị qua hook', () => {
    localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), coins: 50 }))
    const h = renderProvider()
    act(() => { h.result.current.buy('scarf-red') })
    act(() => { h.result.current.toggleEquip('scarf-red') })
    expect(h.result.current.progress).toMatchObject({ coins: 10, owned: ['scarf-red'], equipped: { scarf: 'scarf-red' } })
  })

  it('reset xoá tiến trình nhưng vẫn giữ giới hạn 3 lượt trong ngày', () => {
    const h = renderProvider()
    act(() => { h.result.current.startRound() })
    act(() => { h.result.current.finishRound(5) })
    expect(h.result.current.dailyLimit.remaining).toBe(2)
    act(() => { h.result.current.reset() })
    expect(h.result.current.progress).toEqual(initialProgress())
    expect(JSON.parse(localStorage.getItem('shade:v1')!)).toEqual(initialProgress())
    expect(h.result.current.dailyLimit.remaining).toBe(2)
  })

  it('chặn startRound ngay khi đã dùng hết 3 lượt trong ngày (kể cả khi bỏ dở lượt trước)', () => {
    const h = renderProvider()
    let r1: string[] = []
    let r2: string[] = []
    let r3: string[] = []
    let r4: string[] = ['should-be-empty']
    act(() => { r1 = h.result.current.startRound() })
    act(() => { r2 = h.result.current.startRound() })
    act(() => { r3 = h.result.current.startRound() })
    act(() => { r4 = h.result.current.startRound() })
    expect(r1).toHaveLength(10)
    expect(r2).toHaveLength(10)
    expect(r3).toHaveLength(10)
    expect(r4).toEqual([])
    expect(h.result.current.dailyLimit).toEqual({ used: 3, limit: 3, remaining: 0, canPlay: false })
  })
})
