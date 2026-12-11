import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ARCHITECT_TIPS } from '../content/architectTips'
import { SHADE_SPOTS } from '../content/shadeSpots'
import { MapPage } from './MapPage'

describe('MapPage', () => {
  it('hiện tiêu đề Bản đồ Bóng Mát, điểm mẫu và mở/đóng modal chi tiết', async () => {
    const user = userEvent.setup()
    const spot = SHADE_SPOTS[0]
    render(<MapPage />)

    expect(screen.getByRole('heading', { name: 'Bản đồ Bóng Mát' })).toBeInTheDocument()
    expect(screen.getAllByText('+5 lá').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Đóng góp điểm mới' })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:keeptheshade@gmail.com'),
    )
    const cardBtn = screen.getByRole('button', { name: new RegExp(spot.name) })
    expect(cardBtn).toBeInTheDocument()

    await user.click(cardBtn)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByText(spot.address)).toBeInTheDocument()
    expect(within(dialog).getByText(spot.builtAt)).toBeInTheDocument()
    for (const person of spot.participants) {
      expect(within(dialog).getByText(person)).toBeInTheDocument()
    }
    expect(within(dialog).getByRole('link', { name: 'Chỉ đường trên Google Maps' })).toHaveAttribute(
      'href',
      `https://www.google.com/maps/dir/?api=1&destination=${spot.coordinates.lat},${spot.coordinates.lng}`,
    )

    await user.click(screen.getByRole('button', { name: 'Đóng chi tiết' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('hiện ô Mẹo nhỏ cho các Kiến trúc sư xanh, đổi mẹo khác và thu gọn/mở lại', async () => {
    const user = userEvent.setup()
    render(<MapPage />)

    const tipCard = screen.getByRole('complementary', {
      name: 'Mẹo nhỏ cho các Kiến trúc sư xanh',
    })
    expect(tipCard).toBeInTheDocument()

    const initialTip = ARCHITECT_TIPS.find((t) => within(tipCard).queryByText(t.title))
    expect(initialTip).toBeDefined()
    expect(within(tipCard).getByText(initialTip!.content)).toBeInTheDocument()

    expect(
      within(tipCard).getByRole('link', { name: /Cố vấn: Think Playgrounds/i }),
    ).toHaveAttribute('href', 'https://sanchoi.org/')

    await user.click(within(tipCard).getByRole('button', { name: 'Mẹo khác' }))
    const nextTip = ARCHITECT_TIPS.find((t) => within(tipCard).queryByText(t.title))
    expect(nextTip).toBeDefined()
    expect(nextTip!.id).not.toBe(initialTip!.id)

    await user.click(within(tipCard).getByRole('button', { name: 'Thu gọn mẹo' }))
    expect(
      screen.queryByRole('complementary', { name: 'Mẹo nhỏ cho các Kiến trúc sư xanh' }),
    ).toBeNull()

    const expandBtn = screen.getByRole('button', { name: 'Mẹo nhỏ cho các Kiến trúc sư xanh' })
    await user.click(expandBtn)
    expect(
      screen.getByRole('complementary', { name: 'Mẹo nhỏ cho các Kiến trúc sư xanh' }),
    ).toBeInTheDocument()
  })
})
