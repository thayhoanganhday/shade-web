import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ProgressProvider } from '../state/ProgressContext'
import { initialProgress, loadProgress, saveProgress } from '../state/storage'
import { Layout } from './Layout'
import { Wardrobe } from './Wardrobe'

describe('Layout', () => {
  beforeEach(() => {
    localStorage.clear()
  })
  it('hiện thông tin PanNature và Think Playgrounds trong Footer', () => {
    render(
      <MemoryRouter>
        <ProgressProvider>
          <Layout>
            <div>Nội dung</div>
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )
    expect(screen.getByText('Bảo trợ truyền thông')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /PanNature — Bảo trợ truyền thông/i }),
    ).toHaveAttribute('href', 'https://nature.org.vn/vn/')
    expect(screen.getByText('Cố vấn chuyên môn')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /Think Playgrounds — Cố vấn chuyên môn/i }),
    ).toHaveAttribute('href', 'https://sanchoi.org/')
  })

  it('cuộn tới phần tử #tu-do khi mở route /#tu-do', () => {
    const scrollIntoViewMock = vi.fn()
    render(
      <MemoryRouter initialEntries={['/#tu-do']}>
        <ProgressProvider>
          <Layout>
            <section
              id="tu-do"
              ref={(el) => {
                if (el) el.scrollIntoView = scrollIntoViewMock
              }}
            >
              Tủ đồ
            </section>
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' })
  })

  it('hiển thị nền toàn trang bg-polka và không hiện nút tắt hiệu ứng rơi', () => {
    const p = initialProgress()
    p.owned.push('bg-polka')
    p.equipped.background = 'bg-polka'
    saveProgress(p)

    const { container } = render(
      <MemoryRouter>
        <ProgressProvider>
          <Layout>
            <div>Nội dung</div>
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )
    expect(container.querySelector('[data-page-bg="bg-polka"]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: /hiệu ứng rơi/i })).toBeNull()
  })

  it('hiển thị nền động bg-tet và bg-christmas cùng nút bật/tắt hiệu ứng rơi', () => {
    const p = initialProgress()
    p.owned.push('bg-tet', 'bg-christmas')
    p.equipped.background = 'bg-tet'
    saveProgress(p)

    const { container, unmount } = render(
      <MemoryRouter>
        <ProgressProvider>
          <Layout>
            <div>Nội dung</div>
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )
    expect(container.querySelector('[data-page-bg="bg-tet"]')).not.toBeNull()
    expect(screen.getByTestId('page-bg-motion')).toBeInTheDocument()

    const toggleBtn = screen.getByRole('button', { name: 'Tắt hiệu ứng rơi' })
    fireEvent.click(toggleBtn)
    expect(screen.queryByTestId('page-bg-motion')).toBeNull()
    expect(screen.getByRole('button', { name: 'Bật hiệu ứng rơi' })).toBeInTheDocument()
    unmount()

    p.equipped.background = 'bg-christmas'
    saveProgress(p)
    const res2 = render(
      <MemoryRouter>
        <ProgressProvider>
          <Layout>
            <div>Nội dung</div>
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )
    expect(res2.container.querySelector('[data-page-bg="bg-christmas"]')).not.toBeNull()
  })

  it('bấm Thử nền chưa mua sẽ đổi data-page-bg trên Layout và không lưu vào localStorage', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <MemoryRouter>
        <ProgressProvider>
          <Layout>
            <Wardrobe />
          </Layout>
        </ProgressProvider>
      </MemoryRouter>,
    )

    expect(container.querySelector('[data-page-bg="default"]')).not.toBeNull()
    await user.click(screen.getByRole('tab', { name: 'Nền' }))
    const tetCard = screen.getByRole('heading', { name: 'Tết' }).closest('article')!
    const tryBtn = Array.from(tetCard.querySelectorAll('button')).find((b) => b.textContent === 'Thử')!
    await user.click(tryBtn)

    expect(container.querySelector('[data-page-bg="bg-tet"]')).not.toBeNull()
    expect(loadProgress().equipped.background).toBeUndefined()
  })
})
