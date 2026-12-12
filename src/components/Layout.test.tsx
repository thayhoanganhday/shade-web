import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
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
})
