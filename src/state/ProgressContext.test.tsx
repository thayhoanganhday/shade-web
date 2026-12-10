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

  it('F5 giữa lượt: không thưởng, lượt sau không lặp câu', () => {
    const h = renderProvider()
    let first: string[] = []
    act(() => { first = h.result.current.startRound() })
    h.unmount()
    const h2 = renderProvider()
    let rewarded = true
    act(() => { rewarded = h2.result.current.finishRound(10) })
    expect(rewarded).toBe(false)
    let second: string[] = []
    act(() => { second = h2.result.current.startRound() })
    expect(second.filter((id) => first.includes(id))).toEqual([])
    expect(h2.result.current.progress.leaves).toBe(0)
  })

  it('mua và trang bị qua hook', () => {
    localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), coins: 50 }))
    const h = renderProvider()
    act(() => { h.result.current.buy('scarf-red') })
    act(() => { h.result.current.toggleEquip('scarf-red') })
    expect(h.result.current.progress).toMatchObject({ coins: 10, owned: ['scarf-red'], equipped: { scarf: 'scarf-red' } })
  })

  it('reset xoá tiến trình', () => {
    const h = renderProvider()
    act(() => { h.result.current.startRound() })
    act(() => { h.result.current.finishRound(5) })
    act(() => { h.result.current.reset() })
    expect(h.result.current.progress).toEqual(initialProgress())
    expect(JSON.parse(localStorage.getItem('shade:v1')!)).toEqual(initialProgress())
  })
})
