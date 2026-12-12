import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { NavBar } from './NavBar'

describe('NavBar', () => {
  it('hiện đủ 4 mục điều hướng và đánh dấu trang hiện tại', () => {
    render(
      <MemoryRouter initialEntries={['/tro-choi']}>
        <NavBar />
      </MemoryRouter>,
    )
    const links = screen.getAllByRole('link')
    expect(links.map((l) => l.textContent)).toEqual([
      'Trang chủ',
      'Trò chơi',
      'Bản đồ Bóng Mát',
      'Về chúng tôi',
    ])
    expect(screen.getByRole('link', { name: 'Trang chủ' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Trò chơi' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Bản đồ Bóng Mát' })).toHaveAttribute('href', '/ban-do')
    expect(screen.getByRole('link', { name: 'Về chúng tôi' })).toHaveAttribute('href', '/ve-chung-toi')
  })
})
