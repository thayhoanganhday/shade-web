import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { ProgressProvider } from '../state/ProgressContext'
import { Layout } from './Layout'

describe('Layout', () => {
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
})
