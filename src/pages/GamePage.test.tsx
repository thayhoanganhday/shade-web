import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { FUN_FACTS, pickRandomFact } from '../content/funFacts'
import { QUESTIONS } from '../content/questions'
import { ProgressProvider } from '../state/ProgressContext'
import { GamePage } from './GamePage'

function renderGame() {
  return render(
    <MemoryRouter>
      <ProgressProvider>
        <GamePage />
      </ProgressProvider>
    </MemoryRouter>,
  )
}

function currentQuestion() {
  const prompt = screen.getByRole('heading', { level: 2 }).textContent
  const q = QUESTIONS.find((x) => x.prompt === prompt)
  if (!q) throw new Error(`Không tìm thấy câu: ${prompt}`)
  return q
}

function optionButton(text: string) {
  return within(screen.getByRole('group', { name: 'Các đáp án' })).getByRole('button', { name: text })
}

const stored = () => JSON.parse(localStorage.getItem('shade:v1')!)

const DIFFICULTY_LABEL = { easy: 'Dễ', medium: 'Vừa', hard: 'Khó' } as const
const DIFFICULTY_CARD_BG = {
  easy: 'bg-[#C8E6C9]',
  medium: 'bg-[#F3DCAB]',
  hard: 'bg-[#B91C1C]',
} as const

function expectDifficultyCard(difficulty: keyof typeof DIFFICULTY_CARD_BG) {
  expect(screen.getByText(DIFFICULTY_LABEL[difficulty])).toBeInTheDocument()
  const card = screen.getByTestId('question-card')
  expect(card).toHaveAttribute('data-difficulty', difficulty)
  expect(card).toHaveClass(DIFFICULTY_CARD_BG[difficulty])
}

async function playRound(user: ReturnType<typeof userEvent.setup>, answerCorrect = true) {
  const seen: string[] = []
  for (let i = 0; i < 10; i++) {
    expect(screen.getByText(`Câu ${i + 1}/10`)).toBeInTheDocument()
    const q = currentQuestion()
    expectDifficultyCard(q.difficulty)
    seen.push(q.id)
    const pick = answerCorrect ? q.correctIndex : (q.correctIndex + 1) % 4
    await user.click(optionButton(q.options[pick]))
    await user.click(screen.getByRole('button', { name: i < 9 ? 'Câu tiếp' : 'Xem kết quả' }))
  }
  return seen
}

describe('GamePage', () => {
  it('chơi hết 10 câu theo thứ tự Dễ → Vừa → Khó thì +1 lá và hiện xu đúng', async () => {
    const user = userEvent.setup()
    renderGame()
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    const q = currentQuestion()
    expectDifficultyCard(q.difficulty)
    await user.click(optionButton(q.options[q.correctIndex]))
    expect(screen.getByRole('status')).toHaveTextContent(/Chính xác/)
    await user.click(screen.getByRole('button', { name: 'Câu tiếp' }))
    const seen = [q.id]
    for (let i = 1; i < 10; i++) {
      expect(screen.getByText(`Câu ${i + 1}/10`)).toBeInTheDocument()
      const qi = currentQuestion()
      expectDifficultyCard(qi.difficulty)
      seen.push(qi.id)
      await user.click(optionButton(qi.options[qi.correctIndex]))
      await user.click(screen.getByRole('button', { name: i < 9 ? 'Câu tiếp' : 'Xem kết quả' }))
    }
    expect(seen.slice(0, 3).every((id) => id.startsWith('E'))).toBe(true)
    expect(seen.slice(3, 8).every((id) => id.startsWith('M'))).toBe(true)
    expect(seen.slice(8, 10).every((id) => id.startsWith('H'))).toBe(true)
    expect(screen.getByText('Bạn trả lời đúng 10/10 câu')).toBeInTheDocument()
    expect(screen.getByText('+1 lá')).toBeInTheDocument()
    expect(screen.getByText('+50 xu')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /\+1 lá/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /\+50 xu/i })).toHaveAttribute('href', '/#tu-do')
    expect(stored()).toMatchObject({ leaves: 1, coins: 50 })
  })

  it('đã chọn đáp án thì các nút khoá lại và hiện đáp án đúng', async () => {
    const user = userEvent.setup()
    renderGame()
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    const q = currentQuestion()
    await user.click(optionButton(q.options[(q.correctIndex + 1) % 4]))
    for (const opt of q.options) expect(optionButton(opt)).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent(`Chưa đúng. Đáp án: ${q.options[q.correctIndex]}`)
    expect(screen.getByRole('status')).toHaveTextContent(q.explanation)
    expect(screen.getByText('Đã chốt đáp án')).toBeInTheDocument()
    const group = screen.getByRole('group', { name: 'Các đáp án' })
    expect(within(group).getByTestId('icon-correct')).toBeInTheDocument()
    expect(within(group).getByTestId('icon-wrong')).toBeInTheDocument()
  })

  it('trả lời sai hết vẫn được 1 lá, 0 xu', async () => {
    const user = userEvent.setup()
    renderGame()
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    await playRound(user, false)
    expect(screen.getByText('+0 xu')).toBeInTheDocument()
    expect(stored()).toMatchObject({ leaves: 1, coins: 0 })
  })

  it('bấm "Xem kết quả" hai lần chỉ thưởng một lần', async () => {
    const user = userEvent.setup()
    renderGame()
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    for (let i = 0; i < 9; i++) {
      const q = currentQuestion()
      await user.click(optionButton(q.options[q.correctIndex]))
      await user.click(screen.getByRole('button', { name: 'Câu tiếp' }))
    }
    const q = currentQuestion()
    await user.click(optionButton(q.options[q.correctIndex]))
    await user.dblClick(screen.getByRole('button', { name: 'Xem kết quả' }))
    expect(stored()).toMatchObject({ leaves: 1, coins: 50 })
  })

  it('"Chơi lượt mới" bắt đầu lượt với câu chưa gặp', async () => {
    const user = userEvent.setup()
    renderGame()
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    const first = await playRound(user)
    await user.click(screen.getByRole('button', { name: 'Chơi lượt mới' }))
    const second = await playRound(user)
    expect(second.filter((id) => first.includes(id))).toEqual([])
    expect(stored()).toMatchObject({ leaves: 2, coins: 100 })
  })

  it('màn hình bắt đầu và kết quả hiện box "Có thể bạn chưa biết" và không còn Campus rank', async () => {
    const user = userEvent.setup()
    renderGame()

    expect(screen.getByText('Có thể bạn chưa biết')).toBeInTheDocument()
    expect(screen.queryByText('Mẹo Xanh Hà Nội Hôm Nay')).toBeNull()
    expect(FUN_FACTS.some((f) => screen.queryByText(f) !== null)).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    await playRound(user)

    expect(screen.queryByText(/Campus rank/i)).toBeNull()
    expect(screen.getByText('Có thể bạn chưa biết')).toBeInTheDocument()
    expect(FUN_FACTS.some((f) => screen.queryByText(f) !== null)).toBe(true)
  })

  it('pickRandomFact trả về fact trong FUN_FACTS và tôn trọng exclude', () => {
    const fact = pickRandomFact()
    expect(FUN_FACTS).toContain(fact)

    const excluded = FUN_FACTS[0]
    for (let i = 0; i < 10; i++) {
      const picked = pickRandomFact(excluded, () => i / 10)
      expect(FUN_FACTS).toContain(picked)
      expect(picked).not.toBe(excluded)
    }
  })

  it('hiển thị Lượt chơi còn lại hôm nay: 3/3 và khóa nút sau khi hoàn thành 3 lượt', async () => {
    const user = userEvent.setup()
    const { unmount } = renderGame()

    expect(screen.getByText('Lượt chơi còn lại hôm nay: 3/3')).toBeInTheDocument()

    // Lượt 1
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    await playRound(user)
    await user.click(screen.getByRole('button', { name: 'Chơi lượt mới' }))

    // Lượt 2
    await playRound(user)
    await user.click(screen.getByRole('button', { name: 'Chơi lượt mới' }))

    // Lượt 3
    await playRound(user)
    const lockedAgainBtn = screen.getByRole('button', { name: 'Đã hết 3 lượt hôm nay' })
    expect(lockedAgainBtn).toBeDisabled()

    unmount()
    renderGame()
    expect(screen.getByText('Lượt chơi còn lại hôm nay: 0/3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Đã hết lượt hôm nay' })).toBeDisabled()
  })

  it('người chơi ngày 1 (kể cả sau khi chơi xong lượt 1) không thấy chuỗi xanh', async () => {
    const user = userEvent.setup()
    renderGame()

    expect(screen.queryByText(/Chuỗi thử thách xanh/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Chuỗi xanh/i)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    expect(screen.queryByText(/Chuỗi xanh/i)).not.toBeInTheDocument()

    await playRound(user)
    expect(screen.queryByText(/Chuỗi xanh/i)).not.toBeInTheDocument()
    expect(screen.getByText('Lượt chơi còn lại hôm nay: 2/3')).toBeInTheDocument()
  })

  it('chơi ngày thứ 2 liên tiếp hiển thị Chuỗi xanh: 2 ngày liên tiếp', async () => {
    const now = new Date()
    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
    const yyyy = yesterday.getFullYear()
    const mm = String(yesterday.getMonth() + 1).padStart(2, '0')
    const dd = String(yesterday.getDate()).padStart(2, '0')
    localStorage.setItem(
      'shade:play-streak:v1',
      JSON.stringify({ lastPlayedDate: `${yyyy}-${mm}-${dd}`, streak: 1 }),
    )

    const user = userEvent.setup()
    renderGame()

    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    await playRound(user)

    expect(screen.getByText('Chuỗi xanh: 2 ngày liên tiếp')).toBeInTheDocument()
  })
})
