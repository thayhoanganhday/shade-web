import { describe, expect, it } from 'vitest'
import { QUESTION_IDS_BY_DIFFICULTY } from '../content/questions'
import { getShopItem } from '../content/shopItems'
import { applyRoundResult, buyItem, startRound, toggleEquip } from './progress'
import { initialProgress } from './storage'

const item = (id: string) => getShopItem(id)!

describe('progress', () => {
  it('startRound rút 10 câu (3 Dễ → 5 Vừa → 2 Khó) khỏi bộ bài ngay', () => {
    const { progress, roundIds } = startRound(initialProgress(), QUESTION_IDS_BY_DIFFICULTY)
    expect(roundIds).toHaveLength(10)
    expect(roundIds.slice(0, 3).every((id) => id.startsWith('E'))).toBe(true)
    expect(roundIds.slice(3, 8).every((id) => id.startsWith('M'))).toBe(true)
    expect(roundIds.slice(8, 10).every((id) => id.startsWith('H'))).toBe(true)
    expect(progress.deck).toHaveLength(40)
    for (const id of roundIds) expect(progress.deck).not.toContain(id)
  })
  it('applyRoundResult cộng 1 lá và 5 xu/câu', () => {
    expect(applyRoundResult(initialProgress(), 6)).toMatchObject({ leaves: 1, coins: 30 })
  })
  it('thiếu xu → từ chối, báo số thiếu', () => {
    expect(buyItem({ ...initialProgress(), coins: 20 }, item('fence-wood'))).toEqual({
      ok: false, reason: 'insufficient', missing: 10,
    })
  })
  it('mua lại món đã có → từ chối', () => {
    const p = { ...initialProgress(), coins: 100, owned: ['fence-wood'] }
    expect(buyItem(p, item('fence-wood'))).toEqual({ ok: false, reason: 'owned' })
  })
  it('mua thành công trừ xu, chưa tự trang bị', () => {
    const r = buyItem({ ...initialProgress(), coins: 45 }, item('fence-wood'))
    expect(r.ok && r.progress).toMatchObject({ coins: 15, owned: ['fence-wood'], equipped: {} })
  })
  it('toggleEquip thay món cùng slot và bỏ khi bấm lại', () => {
    let p = { ...initialProgress(), owned: ['fence-wood', 'fence-white'] }
    p = toggleEquip(p, item('fence-wood'))
    p = toggleEquip(p, item('fence-white'))
    expect(p.equipped.fence).toBe('fence-white')
    expect(toggleEquip(p, item('fence-white')).equipped.fence).toBeUndefined()
  })
  it('không trang bị món chưa sở hữu', () => {
    const p = toggleEquip(initialProgress(), item('scarf-red'))
    expect(p.equipped.scarf).toBeUndefined()
  })
})
