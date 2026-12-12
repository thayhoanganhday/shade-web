import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ARCHITECT_TIPS } from '../content/architectTips'
import { SAFETY_CRITERIA, SHADE_SPOTS } from '../content/shadeSpots'
import { ProgressProvider, useProgress } from '../state/ProgressContext'
import { MapPage } from './MapPage'

function LeavesProbe() {
  const { progress } = useProgress()
  return <span data-testid="leaves-count">{progress.leaves}</span>
}

const renderMap = () =>
  render(
    <ProgressProvider>
      <LeavesProbe />
      <MapPage />
    </ProgressProvider>,
  )

describe('MapPage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('hiện tiêu đề Bản đồ Bóng Mát, điểm mẫu và mở/đóng modal chi tiết', async () => {
    const user = userEvent.setup()
    const spot = SHADE_SPOTS[0]
    renderMap()

    expect(screen.getByRole('heading', { name: 'Bản đồ Bóng Mát' })).toBeInTheDocument()
    expect(screen.getAllByText('+5 lá').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'Đóng góp điểm mới' })).toBeInTheDocument()
    expect(screen.getByText('Đã xác thực bởi Keep The SHADE')).toBeInTheDocument()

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
    renderMap()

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

  it('đóng góp điểm mới: chặn khi thiếu tiêu chí/ảnh và cộng +5 lá khi gửi hợp lệ', async () => {
    const user = userEvent.setup()
    renderMap()

    expect(screen.getByTestId('leaves-count')).toHaveTextContent('0')

    await user.click(screen.getByRole('button', { name: 'Đóng góp điểm mới' }))
    const dialog = screen.getByRole('dialog', { name: 'Đóng góp điểm nghỉ chân mới' })

    // Bấm gửi ngay khi chưa điền gì -> hiện lỗi validation
    await user.click(within(dialog).getByRole('button', { name: 'Gửi đóng góp (+5 lá)' }))
    expect(within(dialog).getByText('Vui lòng chọn loại điểm dừng chân.')).toBeInTheDocument()
    expect(
      within(dialog).getByText('Vui lòng xác nhận đủ cả 3 tiêu chí an toàn bắt buộc.'),
    ).toBeInTheDocument()
    expect(
      within(dialog).getByText('Vui lòng tải lên tối thiểu 2 ảnh thực tế của điểm dừng.'),
    ).toBeInTheDocument()

    // Chọn loại điểm, tick đủ 3 tiêu chí, điền thông tin
    await user.click(within(dialog).getByRole('button', { name: /Điểm dừng tại mặt bằng tư nhân/i }))
    for (const criterion of SAFETY_CRITERIA) {
      await user.click(within(dialog).getByLabelText(criterion))
    }

    await user.type(within(dialog).getByLabelText(/Tên điểm dừng/i), 'Hiên quán cà phê Nắng Nhỏ')
    await user.type(within(dialog).getByLabelText(/Tên các thành viên tham gia/i), 'Lan Anh, Minh Đức')
    await user.type(within(dialog).getByLabelText(/Địa chỉ/i), '12 Đào Tấn, Ba Đình, Hà Nội')
    await user.type(within(dialog).getByLabelText(/Vĩ độ/i), '21.0335')
    await user.type(within(dialog).getByLabelText(/Kinh độ/i), '105.8112')

    // Chỉ tải 1 ảnh -> vẫn bị chặn
    const fileInput = within(dialog).getByLabelText(/Ảnh thực tế/i) as HTMLInputElement
    const photo1 = new File(['img1'], 'spot1.jpg', { type: 'image/jpeg' })
    await user.upload(fileInput, photo1)
    expect(within(dialog).getByText('Đã chọn 1/2 ảnh tối thiểu')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Gửi đóng góp (+5 lá)' }))
    expect(
      within(dialog).getByText('Vui lòng tải lên tối thiểu 2 ảnh thực tế của điểm dừng.'),
    ).toBeInTheDocument()

    // Tải thêm ảnh thứ 2 -> gửi thành công
    const photo2 = new File(['img2'], 'spot2.jpg', { type: 'image/jpeg' })
    await user.upload(fileInput, photo2)
    expect(within(dialog).getByText('Đã chọn 2/2 ảnh tối thiểu')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'Gửi đóng góp (+5 lá)' }))

    expect(screen.queryByRole('dialog', { name: 'Đóng góp điểm nghỉ chân mới' })).toBeNull()
    expect(screen.getByTestId('leaves-count')).toHaveTextContent('5')
    expect(screen.getByRole('status')).toHaveTextContent('Cộng đồng đề xuất')
    expect(screen.getByText('Cộng đồng đề xuất')).toBeInTheDocument()
    expect(screen.getByText('Mặt bằng tư nhân')).toBeInTheDocument()

    // Mở chi tiết điểm vừa đăng thấy ảnh và loại điểm dừng
    await user.click(screen.getByRole('button', { name: /Hiên quán cà phê Nắng Nhỏ/i }))
    const detailDialog = screen.getByRole('dialog')
    expect(within(detailDialog).getByText('Cộng đồng đề xuất')).toBeInTheDocument()
    expect(within(detailDialog).getByText('Mặt bằng tư nhân')).toBeInTheDocument()
    expect(within(detailDialog).getAllByAltText(/Hiên quán cà phê Nắng Nhỏ - ảnh/i)).toHaveLength(2)

    // Đóng chi tiết và mở lại modal đóng góp -> form đã được reset sạch
    await user.click(within(detailDialog).getByRole('button', { name: 'Đóng chi tiết' }))
    await user.click(screen.getByRole('button', { name: 'Đóng góp điểm mới' }))
    const freshDialog = screen.getByRole('dialog', { name: 'Đóng góp điểm nghỉ chân mới' })
    expect(within(freshDialog).getByLabelText(/Tên điểm dừng/i)).toHaveValue('')
    expect(within(freshDialog).getByText('Đã chọn 0/2 ảnh tối thiểu')).toBeInTheDocument()
  })
})
