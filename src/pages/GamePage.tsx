import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Shade } from '../components/Shade'
import { getQuestion } from '../content/questions'
import { shuffle } from '../game/deck'
import { COINS_PER_CORRECT, ROUND_SIZE, roundReward } from '../game/rewards'
import { useProgress } from '../state/ProgressContext'
import type { Question } from '../types'

type Round = {
  questions: Question[]
  orders: number[][] // thứ tự hiển thị 4 đáp án, xáo một lần cho mỗi câu
}

type Phase =
  | { kind: 'start' }
  | { kind: 'question'; round: Round; index: number; selected: number | null; correct: number }
  | { kind: 'result'; correct: number }

const LETTERS = ['A', 'B', 'C', 'D']
const card = 'rounded-[28px] bg-white/90 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)]'
const primaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-[#FF8A1F] text-white text-lg font-extrabold shadow-[0_5px_0_#C25E00] hover:brightness-105 active:translate-y-[3px] active:shadow-[0_2px_0_#C25E00] transition'
const secondaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-white text-bark text-lg font-bold shadow-[0_5px_0_rgba(74,52,38,0.15)] hover:bg-[#FFF4E6] active:translate-y-[3px] transition'

export function GamePage() {
  const { progress, startRound, finishRound } = useProgress()
  const [phase, setPhase] = useState<Phase>({ kind: 'start' })
  const feedbackRef = useRef<HTMLDivElement>(null)
  const answeredKey = phase.kind === 'question' && phase.selected !== null ? `${phase.index}` : null

  // Trên điện thoại phần giải thích nằm dưới màn hình: cuộn tới khi vừa trả lời.
  useEffect(() => {
    if (answeredKey !== null) feedbackRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' })
  }, [answeredKey])

  // Sang câu mới hoặc màn kết quả thì về đầu trang.
  const screenKey = phase.kind === 'question' ? `q${phase.index}` : phase.kind
  useEffect(() => {
    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } catch {
        // jsdom không hỗ trợ
      }
    }
  }, [screenKey])

  function begin() {
    const ids = startRound()
    const questions = ids.map((id) => getQuestion(id)).filter((q): q is Question => Boolean(q))
    setPhase({
      kind: 'question',
      round: { questions, orders: questions.map(() => shuffle([0, 1, 2, 3])) },
      index: 0,
      selected: null,
      correct: 0,
    })
  }

  if (phase.kind === 'start') return <StartScreen onStart={begin} />

  if (phase.kind === 'result') {
    return <ResultScreen correct={phase.correct} leaves={progress.leaves} equipped={progress.equipped} onAgain={begin} />
  }

  const { round, index, selected } = phase
  const q = round.questions[index]
  const order = round.orders[index]
  const answered = selected !== null
  const isLast = index === round.questions.length - 1

  function choose(optionIndex: number) {
    if (phase.kind !== 'question' || phase.selected !== null) return
    setPhase({ ...phase, selected: optionIndex, correct: phase.correct + (optionIndex === q.correctIndex ? 1 : 0) })
  }

  function next() {
    if (phase.kind !== 'question') return
    if (!isLast) {
      setPhase({ ...phase, index: phase.index + 1, selected: null })
      return
    }
    finishRound(phase.correct)
    setPhase({ kind: 'result', correct: phase.correct })
  }

  return (
    <div className="space-y-5 md:space-y-6">
      <div className={`${card} px-5 py-4 md:px-7`}>
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-leaf text-white font-extrabold flex items-center justify-center shrink-0">
            {index + 1}
          </span>
          <p className="font-extrabold text-bark text-lg">{`Câu ${index + 1}/${ROUND_SIZE}`}</p>
          <span className="ml-auto rounded-full bg-[#FFE7A3] px-3 py-1 text-sm font-bold text-[#B7791F]">
            {`+${COINS_PER_CORRECT} xu/câu đúng`}
          </span>
        </div>
        <div className="mt-3 h-2.5 rounded-full bg-[#FFE9DC] overflow-hidden" aria-hidden="true">
          <div
            className="h-full rounded-full bg-leaf transition-all duration-500"
            style={{ width: `${((index + (answered ? 1 : 0)) / ROUND_SIZE) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-[32px] bg-leaf p-5 md:p-8 shadow-[0_14px_36px_-6px_rgba(27,77,31,0.45)] grid gap-6 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-[#DCEDC1]">
            MINI-GAME ĐỐ VUI XANH
          </span>
          <h2 className="mt-4 text-2xl md:text-[30px] leading-snug font-extrabold text-white">{q.prompt}</h2>
        </div>
        <div role="group" aria-label="Các đáp án" className="grid gap-3">
          {order.map((optIndex, pos) => {
            const isCorrect = optIndex === q.correctIndex
            const isPicked = optIndex === selected
            let tone = 'bg-white text-bark hover:bg-[#F1F8E9]'
            if (answered && isCorrect) tone = 'bg-[#1B5E20] text-white ring-4 ring-[#A5D6A7]'
            else if (answered && isPicked) tone = 'bg-[#FFEBEE] text-[#B71C1C] ring-4 ring-[#EF9A9A]'
            else if (answered) tone = 'bg-white/60 text-ink/70'
            return (
              <button
                key={optIndex}
                type="button"
                disabled={answered}
                onClick={() => choose(optIndex)}
                className={`flex items-center gap-3 min-h-[56px] w-full rounded-2xl px-4 py-3 text-left font-bold transition ${tone} disabled:cursor-default`}
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 shrink-0 rounded-full bg-leaf-soft text-leaf flex items-center justify-center font-extrabold"
                >
                  {LETTERS[pos]}
                </span>
                <span>{q.options[optIndex]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {answered && (
        <div ref={feedbackRef} role="status" className="rounded-[28px] bg-leaf-soft p-5 md:p-7 flex gap-4">
          <span aria-hidden="true" className="text-3xl leading-none">
            {selected === q.correctIndex ? '🌱' : '💡'}
          </span>
          <div>
            <p className="text-lg md:text-xl font-extrabold text-leaf">
              {selected === q.correctIndex ? 'Chính xác! ' : `Chưa đúng. Đáp án: ${q.options[q.correctIndex]}`}
            </p>
            <p className="mt-1.5 text-ink leading-relaxed">{q.explanation}</p>
          </div>
        </div>
      )}

      {answered && (
        <div className="flex justify-end">
          <button type="button" onClick={next} className={primaryBtn}>
            {isLast ? 'Xem kết quả' : 'Câu tiếp'}
          </button>
        </div>
      )}
    </div>
  )
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className={`${card} p-4 md:p-8`}>
      <div className="rounded-[28px] bg-leaf p-6 md:p-10 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-[#DCEDC1]">
            MINI-GAME ĐỐ VUI XANH
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-white">Bạn có biết?</h1>
          <p className="mt-2 text-lg font-bold text-[#C5E1A5]">Cây xanh & thời tiết thất thường ở Hà Nội</p>
          <p className="mt-3 text-white/90 leading-relaxed">
            5 câu hỏi về cách cây chống chọi với nắng gắt, ngập úng, rét đậm và bão. Hoàn thành lượt chơi để SHADE mọc
            thêm 1 lá, mỗi câu đúng được +10 xu.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf">🍃 +1 lá mỗi lượt</span>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#B7791F]">🪙 +10 xu mỗi câu đúng</span>
          </div>
        </div>
        <Shade leaves={0} equipped={{}} className="w-44 md:w-56 mx-auto drop-shadow-xl" />
      </div>
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
        <p className="text-ink font-semibold">5 câu trắc nghiệm · khoảng 2 phút</p>
        <button type="button" onClick={onStart} className={primaryBtn}>
          Bắt đầu
        </button>
      </div>
    </div>
  )
}

function ResultScreen({
  correct,
  leaves,
  equipped,
  onAgain,
}: {
  correct: number
  leaves: number
  equipped: Parameters<typeof Shade>[0]['equipped']
  onAgain: () => void
}) {
  const reward = roundReward(correct)
  const headline = correct >= 4 ? 'Xuất sắc!' : correct >= 2 ? 'Làm tốt lắm!' : 'Cảm ơn bạn đã chơi!'
  return (
    <div className={`${card} max-w-[640px] mx-auto p-6 md:p-10 text-center`}>
      <span className="inline-block rounded-full bg-leaf-soft px-4 py-1.5 font-bold text-leaf">{headline}</span>
      <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-bark">{`Bạn trả lời đúng ${correct}/${ROUND_SIZE} câu`}</h1>
      <p className="mt-2 text-ink">SHADE vừa mọc thêm một chiếc lá mới 🌱</p>
      <div className="mt-6 rounded-[28px] bg-gradient-to-b from-[#FFF4E6] to-white py-4">
        <Shade leaves={leaves} equipped={equipped} className="w-48 md:w-56 mx-auto" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
        <div className="rounded-3xl bg-leaf-soft p-4 shadow-[0_4px_0_#A5D6A7]">
          <p className="text-3xl font-extrabold text-leaf">{`+${reward.leaves} lá`}</p>
          <p className="text-sm text-ink mt-1">Lá xanh cho SHADE</p>
        </div>
        <div className="rounded-3xl bg-[#FFF3C4] p-4 shadow-[0_4px_0_#F2CF6B]">
          <p className="text-3xl font-extrabold text-[#B7791F]">{`+${reward.coins} xu`}</p>
          <p className="text-sm text-ink mt-1">Dùng mua đồ trang trí</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className={primaryBtn}>
          Xem SHADE
        </Link>
        <button type="button" onClick={onAgain} className={secondaryBtn}>
          Chơi lượt mới
        </button>
      </div>
    </div>
  )
}
