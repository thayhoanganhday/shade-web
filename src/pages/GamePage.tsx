import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CoinIcon,
  CrossIcon,
  FlameIcon,
  GamepadIcon,
  LeafIcon,
  LightbulbIcon,
  ResetIcon,
} from '../components/icons'
import { Shade } from '../components/Shade'
import { pickRandomFact } from '../content/funFacts'
import { getQuestion } from '../content/questions'
import { shuffle } from '../game/deck'
import { COINS_PER_CORRECT, ROUND_SIZE, roundReward } from '../game/rewards'
import { useProgress } from '../state/ProgressContext'
import type { Difficulty, Question } from '../types'

type Round = {
  questions: Question[]
  orders: number[][] // thứ tự hiển thị 4 đáp án, xáo một lần cho mỗi câu
}

type Phase =
  | { kind: 'start' }
  | { kind: 'question'; round: Round; index: number; selected: number | null; correct: number }
  | { kind: 'result'; correct: number }

type DifficultyStyle = {
  label: string
  cardClass: string
  promptClass: string
  tagClass: string
  badgeClass: string
  answeredTagClass: string
  optionHoverClass: string
  optionBadgeClass: string
}

const LETTERS = ['A', 'B', 'C', 'D']
const DIFFICULTY_META: Record<Difficulty, DifficultyStyle> = {
  easy: {
    label: 'Dễ',
    cardClass: 'bg-[#C8E6C9] ring-1 ring-[#81C784]/70 shadow-[0_14px_36px_-6px_rgba(46,125,50,0.18)]',
    promptClass: 'text-[#144318]',
    tagClass: 'bg-[#1B5E20]/10 text-[#1B5E20]',
    badgeClass: 'bg-[#2E7D32] text-white',
    answeredTagClass: 'bg-white text-leaf',
    optionHoverClass: 'hover:bg-[#F1F8E9]',
    optionBadgeClass: 'bg-leaf-soft text-leaf',
  },
  medium: {
    label: 'Vừa',
    cardClass: 'bg-[#F3DCAB] ring-1 ring-[#D9B675]/70 shadow-[0_14px_36px_-6px_rgba(148,74,0,0.18)]',
    promptClass: 'text-bark',
    tagClass: 'bg-[#4A3426]/10 text-bark',
    badgeClass: 'bg-[#944A00] text-[#FFF8E7]',
    answeredTagClass: 'bg-white text-[#944A00]',
    optionHoverClass: 'hover:bg-[#FFF9EB]',
    optionBadgeClass: 'bg-[#FFF3C4] text-[#944A00]',
  },
  hard: {
    label: 'Khó',
    cardClass: 'bg-[#B91C1C] shadow-[0_14px_36px_-6px_rgba(127,29,29,0.45)]',
    promptClass: 'text-white',
    tagClass: 'bg-white/15 text-[#FFEBEE]',
    badgeClass: 'bg-[#FFCDD2] text-[#8E0000]',
    answeredTagClass: 'bg-white text-[#B71C1C]',
    optionHoverClass: 'hover:bg-[#FFF5F5]',
    optionBadgeClass: 'bg-[#FFEBEE] text-[#B71C1C]',
  },
}
const card = 'rounded-[28px] bg-white/95 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)]'
const primaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-[#FF8A1F] text-white text-lg font-extrabold shadow-[0_5px_0_#C25E00] hover:brightness-105 active:translate-y-[3px] active:shadow-[0_2px_0_#C25E00] transition'
const secondaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-white text-bark text-lg font-bold shadow-[0_5px_0_rgba(74,52,38,0.15)] hover:bg-[#FFF4E6] active:translate-y-[3px] transition'

export function GamePage() {
  const { progress, dailyLimit, playStreak, startRound, finishRound } = useProgress()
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
    if (questions.length === 0) return
    setPhase({
      kind: 'question',
      round: { questions, orders: questions.map(() => shuffle([0, 1, 2, 3])) },
      index: 0,
      selected: null,
      correct: 0,
    })
  }

  if (phase.kind === 'start') {
    return <StartScreen onStart={begin} dailyLimit={dailyLimit} playStreak={playStreak} />
  }

  if (phase.kind === 'result') {
    return (
      <ResultScreen
        correct={phase.correct}
        leaves={progress.leaves}
        equipped={progress.equipped}
        onAgain={begin}
        dailyLimit={dailyLimit}
        playStreak={playStreak}
      />
    )
  }

  const { round, index, selected } = phase
  const q = round.questions[index]
  const diffMeta = DIFFICULTY_META[q.difficulty]
  const order = round.orders[index]
  const answered = selected !== null
  const isLast = index === round.questions.length - 1
  const pct = Math.round(((index + (answered ? 1 : 0)) / ROUND_SIZE) * 100)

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
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="w-10 h-10 rounded-full bg-leaf text-white font-extrabold flex items-center justify-center shrink-0 shadow-[0_3px_0_#1B4D1F]">
            {index + 1}
          </span>
          <p className="font-extrabold text-bark text-lg">{`Câu ${index + 1}/${ROUND_SIZE}`}</p>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {playStreak >= 2 && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#FFF1EA] px-3 py-1 text-xs font-bold text-[#944A00]">
                <FlameIcon className="w-3.5 h-3.5 text-[#FF8A1F]" />
                <span>{`Chuỗi xanh: ${playStreak} ngày`}</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE7A3] px-3 py-1 text-sm font-bold text-[#944A00]">
              <CoinIcon className="w-4 h-4 text-[#B7791F]" />
              <span>{`+${COINS_PER_CORRECT} xu/câu đúng`}</span>
            </span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3" aria-hidden="true">
          <div className="flex-1 h-2.5 rounded-full bg-[#FFE9DC] overflow-hidden">
            <div className="h-full rounded-full bg-leaf transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-extrabold text-leaf">{`${pct}%`}</span>
        </div>
      </div>

      <div
        data-testid="question-card"
        data-difficulty={q.difficulty}
        className={`rounded-[32px] p-5 md:p-8 space-y-5 transition-colors duration-300 ${diffMeta.cardClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${diffMeta.tagClass}`}
            >
              <GamepadIcon className="w-4 h-4" />
              <span>MINI-GAME ĐỐ VUI XANH</span>
            </span>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold shadow-sm ${diffMeta.badgeClass}`}
            >
              {diffMeta.label}
            </span>
          </div>
          {answered && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold shadow-sm ${diffMeta.answeredTagClass}`}
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#FF8A1F]" />
              <span>Đã chốt đáp án</span>
            </span>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className={`text-2xl md:text-[30px] leading-snug font-extrabold ${diffMeta.promptClass}`}>{q.prompt}</h2>
          </div>
          <div role="group" aria-label="Các đáp án" className="grid gap-3">
            {order.map((optIndex, pos) => {
              const isCorrect = optIndex === q.correctIndex
              const isPicked = optIndex === selected
              let tone = `bg-white text-bark ${diffMeta.optionHoverClass} shadow-[0_4px_0_rgba(0,0,0,0.12)]`
              let badgeTone = diffMeta.optionBadgeClass
              if (answered && isCorrect) {
                tone = 'bg-[#1B5E20] text-white ring-4 ring-[#A5D6A7] shadow-[0_4px_0_#0D3B12]'
                badgeTone = 'bg-white text-[#1B5E20]'
              } else if (answered && isPicked) {
                tone = 'bg-[#FFEBEE] text-[#B71C1C] ring-4 ring-[#EF9A9A]'
                badgeTone = 'bg-[#D32F2F] text-white'
              } else if (answered) {
                tone = 'bg-white/60 text-ink/70'
                badgeTone = 'bg-white/70 text-ink/70'
              }
              return (
                <button
                  key={optIndex}
                  type="button"
                  disabled={answered}
                  onClick={() => choose(optIndex)}
                  className={`flex items-center gap-3 min-h-[58px] w-full rounded-2xl px-4 py-3 text-left font-bold transition ${tone} disabled:cursor-default`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-extrabold ${badgeTone}`}
                  >
                    {LETTERS[pos]}
                  </span>
                  <span className="flex-1">
                    <span className="block">{q.options[optIndex]}</span>
                    {answered && isCorrect && (
                      <span aria-hidden="true" className="block text-xs font-semibold text-[#DCEDC1] mt-0.5">
                        Đáp án đúng
                      </span>
                    )}
                    {answered && isPicked && !isCorrect && (
                      <span aria-hidden="true" className="block text-xs font-semibold text-[#B71C1C]/80 mt-0.5">
                        Lựa chọn của bạn
                      </span>
                    )}
                  </span>
                  {answered && isCorrect && (
                    <span
                      aria-hidden="true"
                      data-testid="icon-correct"
                      className="w-7 h-7 shrink-0 rounded-full bg-white text-[#1B5E20] flex items-center justify-center shadow-sm"
                    >
                      <CheckIcon className="w-4 h-4" />
                    </span>
                  )}
                  {answered && isPicked && !isCorrect && (
                    <span
                      aria-hidden="true"
                      data-testid="icon-wrong"
                      className="w-7 h-7 shrink-0 rounded-full bg-[#D32F2F] text-white flex items-center justify-center shadow-sm"
                    >
                      <CrossIcon className="w-4 h-4" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {answered && (
        <div ref={feedbackRef} role="status" className="rounded-[28px] bg-leaf-soft p-5 md:p-7 flex items-start gap-4">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-full bg-leaf text-white flex items-center justify-center shrink-0 shadow-[0_3px_0_#1B4D1F]"
          >
            {selected === q.correctIndex ? <LeafIcon className="w-5 h-5" /> : <LightbulbIcon className="w-5 h-5" />}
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
            <span>{isLast ? 'Xem kết quả' : 'Câu tiếp'}</span>
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
}

function StartScreen({
  onStart,
  dailyLimit,
  playStreak,
}: {
  onStart: () => void
  dailyLimit: { remaining: number; limit: number; canPlay: boolean }
  playStreak: number
}) {
  const [fact] = useState(() => pickRandomFact())
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {playStreak >= 2 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-bark shadow-sm">
            <FlameIcon className="w-4 h-4 text-[#FF8A1F]" />
            <span>{`Chuỗi thử thách xanh: ${playStreak} ngày liên tiếp`}</span>
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-ink shadow-sm">
          <ClockIcon className="w-4 h-4 text-leaf" />
          <span>{`Lượt chơi còn lại hôm nay: ${dailyLimit.remaining}/${dailyLimit.limit}`}</span>
        </span>
      </div>

      <div className={`${card} p-4 md:p-8`}>
        <div className="rounded-[28px] bg-leaf p-6 md:p-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A0F399] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#005312]">
              <GamepadIcon className="w-4 h-4" />
              <span>MINI-GAME ĐỐ VUI XANH</span>
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-white">Bạn có biết?</h1>
            <p className="mt-2 text-lg font-bold text-[#DCEDC1]">Thử thách sinh thái & thời tiết Hà Nội</p>
            <p className="mt-3 text-white/90 leading-relaxed">
              {`${ROUND_SIZE} câu hỏi về cây xanh và thời tiết thất thường ở Hà Nội. Hoàn thành lượt chơi để SHADE mọc thêm 1 lá, mỗi câu đúng được +${COINS_PER_CORRECT} xu.`}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf shadow-sm">
                <LeafIcon className="w-4 h-4" />
                <span>+1 lá mỗi lượt</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#944A00] shadow-sm">
                <CoinIcon className="w-4 h-4 text-[#B7791F]" />
                <span>{`+${COINS_PER_CORRECT} xu mỗi câu đúng`}</span>
              </span>
            </div>
          </div>
          <Shade leaves={1} equipped={{ fence: 'fence-wood' }} mood="happy" className="w-56 sm:w-64 md:w-72 lg:w-80 mx-auto drop-shadow-xl" />
        </div>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5 text-ink font-semibold">
            <ClockIcon className="w-5 h-5 text-leaf shrink-0" />
            <span>{`${ROUND_SIZE} câu trắc nghiệm · Thời gian dự kiến ~3–4 phút`}</span>
          </div>
          <button
            type="button"
            onClick={onStart}
            disabled={!dailyLimit.canPlay}
            className={`${primaryBtn} disabled:opacity-55 disabled:cursor-not-allowed disabled:hover:brightness-100 disabled:active:translate-y-0`}
          >
            <span>{dailyLimit.canPlay ? 'Bắt đầu' : 'Đã hết lượt hôm nay'}</span>
            {dailyLimit.canPlay && <ArrowRightIcon className="w-5 h-5" />}
          </button>
        </div>
        {!dailyLimit.canPlay && (
          <div className="mt-4 rounded-2xl bg-[#FFF4E6] border border-[#FF8A1F]/25 px-4 py-3 text-sm text-bark flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span>
              Hôm nay bạn đã hoàn thành đủ 3 lượt đố vui rồi. Hãy quay lại vào ngày mai để tiếp tục tích lá và xu nhé!
            </span>
            <Link to="/" className="font-bold text-leaf hover:underline shrink-0">
              Về trang chủ trang trí SHADE →
            </Link>
          </div>
        )}
      </div>

      <FunFactBox fact={fact} />
    </div>
  )
}

function FunFactBox({ fact }: { fact: string }) {
  return (
    <div className="rounded-[24px] bg-white/85 px-5 py-4 flex items-start gap-3 shadow-[0_8px_20px_-6px_rgba(74,52,38,0.08)]">
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-full bg-[#FFE7A3] text-[#944A00] flex items-center justify-center shrink-0"
      >
        <LightbulbIcon className="w-5 h-5" />
      </span>
      <div>
        <p className="text-xs font-extrabold text-bark">Có thể bạn chưa biết</p>
        <p className="text-sm text-ink mt-0.5">{fact}</p>
      </div>
    </div>
  )
}

function ResultScreen({
  correct,
  leaves,
  equipped,
  onAgain,
  dailyLimit,
  playStreak,
}: {
  correct: number
  leaves: number
  equipped: Parameters<typeof Shade>[0]['equipped']
  onAgain: () => void
  dailyLimit: { remaining: number; limit: number; canPlay: boolean }
  playStreak: number
}) {
  const [fact] = useState(() => pickRandomFact())
  const reward = roundReward(correct)
  const headline = correct >= 8 ? 'Xuất sắc!' : correct >= 5 ? 'Làm tốt lắm!' : 'Cảm ơn bạn đã chơi!'
  return (
    <div className="space-y-4 max-w-[660px] mx-auto">
      <div className={`${card} p-6 md:p-10 text-center`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft px-4 py-1.5 font-extrabold text-leaf">
          <LeafIcon className="w-4 h-4" />
          <span>{headline}</span>
        </span>
        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-bark">{`Bạn trả lời đúng ${correct}/${ROUND_SIZE} câu`}</h1>
        <p className="mt-2 text-ink">SHADE vừa mọc thêm một chiếc lá mới để che bóng cho góc phố!</p>

        <div className="mt-6 rounded-[28px] bg-gradient-to-b from-[#FFF4E6] to-white py-2 md:py-3">
          <Shade leaves={leaves} equipped={equipped} mood="happy" className="w-60 sm:w-64 md:w-72 mx-auto" />
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-left">
          <Link
            to="/"
            className="group rounded-3xl bg-leaf-soft p-4 shadow-[0_4px_0_#A5D6A7] flex items-center gap-3.5 transition hover:-translate-y-0.5 hover:brightness-[0.98] active:translate-y-[2px] active:shadow-[0_2px_0_#A5D6A7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
          >
            <span
              aria-hidden="true"
              className="w-12 h-12 rounded-2xl bg-[#A0F399] text-leaf flex items-center justify-center shrink-0 shadow-[0_3px_0_#217128]"
            >
              <LeafIcon className="w-6 h-6" />
            </span>
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-leaf">{`+${reward.leaves} lá`}</p>
              <p className="text-xs sm:text-sm text-ink">Lá xanh cho SHADE</p>
            </div>
            <ArrowRightIcon className="w-4 h-4 ml-auto shrink-0 text-leaf opacity-75 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/#tu-do"
            className="group rounded-3xl bg-[#FFF3C4] p-4 shadow-[0_4px_0_#F2CF6B] flex items-center gap-3.5 transition hover:-translate-y-0.5 hover:brightness-[0.98] active:translate-y-[2px] active:shadow-[0_2px_0_#F2CF6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
          >
            <span
              aria-hidden="true"
              className="w-12 h-12 rounded-2xl bg-[#FFE087] text-[#944A00] flex items-center justify-center shrink-0 shadow-[0_3px_0_#CBA51F]"
            >
              <CoinIcon className="w-6 h-6" />
            </span>
            <div>
              <p className="text-2xl md:text-3xl font-extrabold text-[#B7791F]">{`+${reward.coins} xu`}</p>
              <p className="text-xs sm:text-sm text-ink">Dùng mua đồ trang trí</p>
            </div>
            <ArrowRightIcon className="w-4 h-4 ml-auto shrink-0 text-[#944A00] opacity-75 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-4 rounded-2xl bg-[#FFF1EA] px-4 py-2.5 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-ink">
          {playStreak >= 2 && (
            <>
              <span className="inline-flex items-center gap-1">
                <FlameIcon className="w-4 h-4 text-[#FF8A1F]" />
                <span>{`Chuỗi xanh: ${playStreak} ngày liên tiếp`}</span>
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="inline-flex items-center gap-1">
            <ClockIcon className="w-4 h-4 text-leaf" />
            <span>{`Lượt chơi còn lại hôm nay: ${dailyLimit.remaining}/${dailyLimit.limit}`}</span>
          </span>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className={primaryBtn}>
            <LeafIcon className="w-5 h-5" />
            <span>Xem SHADE</span>
          </Link>
          <button
            type="button"
            onClick={onAgain}
            disabled={!dailyLimit.canPlay}
            className={`${secondaryBtn} disabled:opacity-55 disabled:cursor-not-allowed disabled:hover:bg-white disabled:active:translate-y-0`}
          >
            <ResetIcon className="w-5 h-5" />
            <span>{dailyLimit.canPlay ? 'Chơi lượt mới' : 'Đã hết 3 lượt hôm nay'}</span>
          </button>
        </div>
      </div>

      <FunFactBox fact={fact} />
    </div>
  )
}
