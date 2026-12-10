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
  it('0 lá thì cây trụi', () => {
    render(<Shade leaves={0} equipped={{}} />)
    expect(screen.queryAllByTestId('leaf')).toHaveLength(0)
  })
  it('vẽ lớp đồ đang trang bị', () => {
    const { container } = render(<Shade leaves={1} equipped={{ scarf: 'scarf-red', background: 'bg-polka' }} />)
    expect(container.querySelector('[data-item="scarf-red"]')).not.toBeNull()
    expect(container.querySelector('[data-item="bg-polka"]')).not.toBeNull()
  })
  it('Counters hiện lá và xu riêng', () => {
    render(<Counters leaves={3} coins={120} />)
    expect(screen.getByText('3 lá')).toBeInTheDocument()
    expect(screen.getByText('120 xu')).toBeInTheDocument()
  })
})
