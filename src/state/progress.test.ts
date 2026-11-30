import { describe, expect, it } from 'vitest'
import { QUESTION_IDS } from '../content/questions'
import { getShopItem } from '../content/shopItems'
import { applyRoundResult, buyItem, startRound, toggleEquip } from './progress'
import { initialProgress } from './storage'

const item = (id: string) => getShopItem(id)!

describe('progress', () => {
  it('startRound rút 5 câu khỏi bộ bài ngay', () => {
    const { progress, roundIds } = startRound(initialProgress(), QUESTION_IDS)
    expect(roundIds).toHaveLength(5)
    expect(progress.deck).toHaveLength(10)
    for (const id of roundIds) expect(progress.deck).not.toContain(id)
  })
  it('applyRoundResult cộng 1 lá và 10 xu/câu', () => {
    expect(applyRoundResult(initialProgress(), 3)).toMatchObject({ leaves: 1, coins: 30 })
  })
  it('thiếu xu → từ chối, báo số thiếu', () => {
    expect(buyItem({ ...initialProgress(), coins: 20 }, item('pot-clay'))).toEqual({
      ok: false, reason: 'insufficient', missing: 10,
    })
  })
  it('mua lại món đã có → từ chối', () => {
    const p = { ...initialProgress(), coins: 100, owned: ['pot-clay'] }
    expect(buyItem(p, item('pot-clay'))).toEqual({ ok: false, reason: 'owned' })
  })
  it('mua thành công trừ xu, chưa tự trang bị', () => {
    const r = buyItem({ ...initialProgress(), coins: 45 }, item('pot-clay'))
    expect(r.ok && r.progress).toMatchObject({ coins: 15, owned: ['pot-clay'], equipped: {} })
  })
  it('toggleEquip thay món cùng slot và bỏ khi bấm lại', () => {
    let p = { ...initialProgress(), owned: ['pot-clay', 'pot-blue'] }
    p = toggleEquip(p, item('pot-clay'))
    p = toggleEquip(p, item('pot-blue'))
    expect(p.equipped.pot).toBe('pot-blue')
    expect(toggleEquip(p, item('pot-blue')).equipped.pot).toBeUndefined()
  })
  it('không trang bị món chưa sở hữu', () => {
    const p = toggleEquip(initialProgress(), item('hat-nonla'))
    expect(p.equipped.hat).toBeUndefined()
  })
})
