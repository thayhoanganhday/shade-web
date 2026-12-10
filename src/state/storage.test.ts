import { describe, expect, it } from 'vitest'
import { initialProgress, loadProgress, saveProgress } from './storage'

describe('storage', () => {
  it('chưa có dữ liệu → trạng thái mới', () => {
    expect(loadProgress(localStorage)).toEqual(initialProgress())
  })
  it('JSON hỏng → trạng thái mới', () => {
    localStorage.setItem('shade:v1', '{oops')
    expect(loadProgress(localStorage)).toEqual(initialProgress())
  })
  it('sai kiểu dữ liệu → trạng thái mới', () => {
    localStorage.setItem('shade:v1', JSON.stringify({ version: 1, leaves: 'nhiều', coins: 5 }))
    expect(loadProgress(localStorage)).toEqual(initialProgress())
  })
  it('storage ném lỗi → trạng thái mới, save không throw', () => {
    const bad = {
      getItem() { throw new Error('blocked') },
      setItem() { throw new Error('blocked') },
    } as unknown as Storage
    expect(loadProgress(bad)).toEqual(initialProgress())
    expect(() => saveProgress(initialProgress(), bad)).not.toThrow()
    expect(loadProgress(null)).toEqual(initialProgress())
  })
  it('lưu rồi đọc lại', () => {
    const p = { ...initialProgress(), leaves: 2, coins: 70, owned: ['fence-wood'], equipped: { fence: 'fence-wood' as const } }
    saveProgress(p, localStorage)
    expect(loadProgress(localStorage)).toEqual(p)
  })
  it('lọc bỏ slot/ID cũ khi đọc dữ liệu shade:v1 cũ mà vẫn giữ leaves và coins', () => {
    localStorage.setItem(
      'shade:v1',
      JSON.stringify({
        version: 1,
        leaves: 7,
        coins: 150,
        owned: ['pot-clay', 'flower-hoasua', 'bg-hoguom'],
        equipped: { pot: 'pot-clay', flower: 'flower-hoasua', background: 'bg-hoguom' },
        deck: [],
      }),
    )
    expect(loadProgress(localStorage)).toEqual({
      version: 1,
      leaves: 7,
      coins: 150,
      owned: ['flower-hoasua'],
      equipped: { flower: 'flower-hoasua' },
      deck: [],
    })
  })
})
