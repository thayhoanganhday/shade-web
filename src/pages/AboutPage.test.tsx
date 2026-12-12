import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { ABOUT_SECTIONS } from '../content/about'
import { ProgressProvider } from '../state/ProgressContext'
import { initialProgress } from '../state/storage'
import { AboutPage } from './AboutPage'

const renderAbout = () =>
  render(
    <MemoryRouter>
      <ProgressProvider>
        <AboutPage />
      </ProgressProvider>
    </MemoryRouter>,
  )

describe('AboutPage', () => {
  it('hiện đủ 4 mục nội dung và 2 nút chuyển hướng cuối trang', () => {
    renderAbout()
    for (const s of ABOUT_SECTIONS) {
      expect(screen.getByRole('heading', { name: s.heading })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: /Khám phá Bản đồ Bóng Mát/i })).toHaveAttribute(
      'href',
      '/ban-do',
    )
    expect(screen.getByRole('link', { name: /Thử thách kiến thức cùng SHADE/i })).toHaveAttribute(
      'href',
      '/tro-choi',
    )
    expect(screen.getByText('Đồng hành truyền thông')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /PanNature — Đồng hành truyền thông/i }),
    ).toHaveAttribute('href', 'https://nature.org.vn/vn/')
    expect(screen.getByText('Cố vấn chuyên môn')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /Think Playgrounds — Cố vấn chuyên môn/i }),
    ).toHaveAttribute('href', 'https://sanchoi.org/')
  })

  it('Chơi lại từ đầu: huỷ thì giữ, xác nhận thì xoá', async () => {
    const user = userEvent.setup()
    localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), leaves: 3, coins: 90 }))
    renderAbout()
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
    await user.click(screen.getByRole('button', { name: 'Chơi lại từ đầu' }))
    expect(JSON.parse(localStorage.getItem('shade:v1')!).leaves).toBe(3)
    await user.click(screen.getByRole('button', { name: 'Chơi lại từ đầu' }))
    expect(JSON.parse(localStorage.getItem('shade:v1')!)).toMatchObject({ leaves: 0, coins: 0 })
    expect(confirm).toHaveBeenCalledWith('Xoá toàn bộ lá, xu và đồ trang trí của SHADE?')
    confirm.mockRestore()
  })
})
