import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from '../pages/HomePage'
import { ProgressProvider } from '../state/ProgressContext'
import { initialProgress } from '../state/storage'

function seed(p: Partial<ReturnType<typeof initialProgress>>) {
  localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), ...p }))
}

const renderHome = () =>
  render(
    <MemoryRouter>
      <ProgressProvider>
        <HomePage />
      </ProgressProvider>
    </MemoryRouter>,
  )

const card = (name: string) => screen.getByRole('article', { name })

describe('Wardrobe', () => {
  it('4 tab nhóm đồ: Chậu, Mũ, Hoa, Nền', async () => {
    const user = userEvent.setup()
    renderHome()
    for (const t of ['Chậu', 'Mũ', 'Hoa', 'Nền']) expect(screen.getByRole('tab', { name: t })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Chậu' })).toHaveAttribute('aria-selected', 'true')
    await user.click(screen.getByRole('tab', { name: 'Nền' }))
    expect(card('Hồ Gươm')).toBeInTheDocument()
    expect(screen.queryByRole('article', { name: 'Chậu đất nung' })).toBeNull()
  })

  it('thiếu xu: nút mua bị khoá và ghi số còn thiếu', () => {
    seed({ coins: 20 })
    renderHome()
    expect(within(card('Chậu đất nung')).getByRole('button', { name: /Mua/ })).toBeDisabled()
    expect(within(card('Chậu đất nung')).getByText('Còn thiếu 10 xu')).toBeInTheDocument()
  })

  it('mua rồi trang bị: xu giảm, SHADE có lớp đồ, bấm lại thì bỏ ra', async () => {
    const user = userEvent.setup()
    seed({ coins: 45 })
    renderHome()
    await user.click(within(card('Chậu đất nung')).getByRole('button', { name: 'Mua · 30 xu' }))
    expect(screen.getByText('15 xu')).toBeInTheDocument()
    await user.click(within(card('Chậu đất nung')).getByRole('button', { name: 'Trang bị' }))
    expect(screen.getByRole('img', { name: /SHADE có/ }).querySelector('[data-item="pot-clay"]')).not.toBeNull()
    expect(within(card('Chậu đất nung')).getByText('Đang dùng')).toBeInTheDocument()
    await user.click(within(card('Chậu đất nung')).getByRole('button', { name: 'Bỏ ra' }))
    expect(screen.getByRole('img', { name: /SHADE có/ }).querySelector('[data-item="pot-clay"]')).toBeNull()
    expect(within(card('Chậu đất nung')).queryByText('Đang dùng')).toBeNull()
  })
})
