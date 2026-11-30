import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { NavBar } from './NavBar'

describe('NavBar', () => {
  it('hiện 3 mục điều hướng và mục Bản đồ bị vô hiệu', () => {
    render(
      <MemoryRouter initialEntries={['/tro-choi']}>
        <NavBar />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Trang chủ' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Trò chơi' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Về chúng tôi' })).toHaveAttribute('href', '/ve-chung-toi')
    expect(screen.queryByRole('link', { name: /Bản đồ/ })).toBeNull()
    expect(screen.getByText('Sắp ra mắt')).toBeInTheDocument()
  })
})
