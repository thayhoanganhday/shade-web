import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Counters } from './Counters'
import { Shade } from './Shade'

describe('Shade', () => {
  it('vẽ đúng số lá và nhãn tràn', () => {
    render(<Shade leaves={14} equipped={{}} />)
    expect(screen.getAllByTestId('leaf')).toHaveLength(12)
    expect(screen.getByText('+2')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'SHADE có 14 lá' })).toBeInTheDocument()
  })
  it('0 lá thì cây trụi và mood là bare', () => {
    render(<Shade leaves={0} equipped={{}} />)
    expect(screen.queryAllByTestId('leaf')).toHaveLength(0)
    expect(screen.getByRole('img', { name: 'SHADE có 0 lá' })).toHaveAttribute('data-mood', 'bare')
  })
  it('tự động chuyển biểu cảm theo số lá (1-5 sad, >=6 happy)', () => {
    const { rerender } = render(<Shade leaves={1} equipped={{}} />)
    expect(screen.getByRole('img', { name: 'SHADE có 1 lá' })).toHaveAttribute('data-mood', 'sad')

    rerender(<Shade leaves={5} equipped={{}} />)
    expect(screen.getByRole('img', { name: 'SHADE có 5 lá' })).toHaveAttribute('data-mood', 'sad')

    rerender(<Shade leaves={6} equipped={{}} />)
    expect(screen.getByRole('img', { name: 'SHADE có 6 lá' })).toHaveAttribute('data-mood', 'happy')
  })
  it('ưu tiên prop mood khi truyền tường minh', () => {
    render(<Shade leaves={1} equipped={{}} mood="happy" />)
    expect(screen.getByRole('img', { name: 'SHADE có 1 lá' })).toHaveAttribute('data-mood', 'happy')
  })
  it('vẽ lớp đồ đang trang bị (scarf, fence) và không vẽ background trong SVG của Shade', () => {
    const { container } = render(
      <Shade leaves={1} equipped={{ scarf: 'scarf-red', fence: 'fence-wood', background: 'bg-polka' }} />,
    )
    expect(container.querySelector('[data-item="scarf-red"]')).not.toBeNull()
    expect(container.querySelector('[data-item="fence-wood"]')).not.toBeNull()
    expect(container.querySelector('[data-item="bg-polka"]')).toBeNull()
  })
  it('Counters hiện lá và xu riêng', () => {
    render(<Counters leaves={3} coins={120} />)
    expect(screen.getByText('3 lá')).toBeInTheDocument()
    expect(screen.getByText('120 xu')).toBeInTheDocument()
  })
})
