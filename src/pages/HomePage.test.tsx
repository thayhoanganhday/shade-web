import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { HANOI_WEATHER_CACHE_KEY, todayDateKey } from '../lib/hanoiWeather'
import { shadeLine } from '../lib/shadeLines'
import { ProgressProvider } from '../state/ProgressContext'
import { initialProgress } from '../state/storage'
import { HomePage } from './HomePage'

const renderHome = () =>
  render(
    <MemoryRouter>
      <ProgressProvider>
        <HomePage />
      </ProgressProvider>
    </MemoryRouter>,
  )

describe('HomePage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('người mới: 0 lá, 0 xu, câu thoại trụi lá, nút Chơi ngay dẫn tới game', () => {
    renderHome()
    expect(screen.getByText('0 lá')).toBeInTheDocument()
    expect(screen.getByText('0 xu')).toBeInTheDocument()
    expect(screen.getByText(shadeLine(0))).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Chơi ngay' })).toHaveAttribute('href', '/tro-choi')
    expect(screen.getByText(/Mỗi chiếc lá bạn trồng trong trò chơi/i)).toBeInTheDocument()
    expect(screen.queryByText(/sinh viên/i)).toBeNull()
    expect(screen.getByRole('heading', { name: 'Hành trình 1.000 bóng râm' })).toBeInTheDocument()
    expect(screen.queryByText(/10\.000 bóng râm/i)).toBeNull()
    expect(screen.getByRole('link', { name: 'Tìm hiểu thêm' })).toHaveAttribute('href', '/ve-chung-toi')

    expect(screen.getByText('428')).toBeInTheDocument()
    expect(screen.getByText('120')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Tiến trình phủ xanh mục tiêu 1.000 bóng râm' })).toBeInTheDocument()
    expect(screen.getByText(/Cộng đồng đã phủ xanh/i)).toHaveTextContent(
      'Cộng đồng đã phủ xanh 42,8% cho mục tiêu 1.000 bóng râm',
    )
  })

  it('đọc tiến trình đã lưu', () => {
    localStorage.setItem('shade:v1', JSON.stringify({ ...initialProgress(), leaves: 3, coins: 120 }))
    renderHome()
    expect(screen.getByText('3 lá')).toBeInTheDocument()
    expect(screen.getByText('120 xu')).toBeInTheDocument()
    expect(screen.getAllByTestId('leaf')).toHaveLength(3)

    expect(screen.getByText('431')).toBeInTheDocument()
    expect(screen.getByText('121')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText(/Cộng đồng đã phủ xanh/i)).toHaveTextContent(
      'Cộng đồng đã phủ xanh 43,1% cho mục tiêu 1.000 bóng râm',
    )
    expect(screen.getByText('Số liệu giả định')).toBeInTheDocument()
  })

  it('hiển thị nhiệt độ từ cache hôm nay: < 25°C dùng "bảo vệ", > 25°C dùng "che nắng"', () => {
    localStorage.setItem(
      HANOI_WEATHER_CACHE_KEY,
      JSON.stringify({ date: todayDateKey(), temperature: 21 }),
    )
    const { unmount } = renderHome()
    expect(screen.getByText('Hôm nay Hà Nội 21°C')).toBeInTheDocument()
    expect(screen.getByText(shadeLine(0, 21))).toBeInTheDocument()
    unmount()

    localStorage.setItem(
      HANOI_WEATHER_CACHE_KEY,
      JSON.stringify({ date: todayDateKey(), temperature: 31 }),
    )
    renderHome()
    expect(screen.getByText('Hôm nay Hà Nội 31°C')).toBeInTheDocument()
    expect(screen.getByText(shadeLine(0, 31))).toBeInTheDocument()
  })
})
