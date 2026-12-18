import { useEffect, useState } from 'react'
import { CheckIcon, LeafIcon } from './icons'

type Props = {
  totalLeaves: number
  totalCompanions: number
  verifiedSpots: number
  goal: number
  percentDisplay: number
  progressWidth: number
}

function shouldSkipAnimation(): boolean {
  if (typeof window === 'undefined') return true
  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return true
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

function useCountUp(target: number, duration = 900): number {
  const [value, setValue] = useState(() => (shouldSkipAnimation() ? target : 0))

  useEffect(() => {
    if (shouldSkipAnimation()) {
      setValue(target)
      return
    }

    let rafId = 0
    let startTime: number | null = null

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration])

  return value
}

function CompanionsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export function CommunityStatsBoard({
  totalLeaves,
  totalCompanions,
  verifiedSpots,
  goal,
  percentDisplay,
  progressWidth,
}: Props) {
  const animatedLeaves = useCountUp(totalLeaves)
  const animatedCompanions = useCountUp(totalCompanions)
  const animatedSpots = useCountUp(verifiedSpots)
  const percentFormatted = percentDisplay.toLocaleString('vi-VN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })

  return (
    <section
      aria-label="Bảng số liệu cộng đồng SHADE"
      className="rounded-[28px] bg-white/90 backdrop-blur-sm border border-white/90 p-5 md:p-6 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)] space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        <div className="rounded-2xl bg-[#F3FAF2] px-4 py-3.5 flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-leaf-soft text-leaf flex items-center justify-center shrink-0"
          >
            <LeafIcon className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-2xl md:text-3xl font-extrabold text-leaf tabular-nums leading-tight">
              {animatedLeaves.toLocaleString('vi-VN')}
            </p>
            <p className="text-xs font-semibold text-ink mt-0.5">Tổng số lá đã thêm</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFF6EE] px-4 py-3.5 flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-[#FFE3D3] text-[#944A00] flex items-center justify-center shrink-0"
          >
            <CompanionsIcon className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-2xl md:text-3xl font-extrabold text-bark tabular-nums leading-tight">
              {animatedCompanions.toLocaleString('vi-VN')}
            </p>
            <p className="text-xs font-semibold text-ink mt-0.5">Tổng số người đã đồng hành cùng SHADE</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFF9EB] px-4 py-3.5 flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-[#FFF3C4] text-[#B7791F] flex items-center justify-center shrink-0"
          >
            <CheckIcon className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-2xl md:text-3xl font-extrabold text-[#B7791F] tabular-nums leading-tight">
              {animatedSpots.toLocaleString('vi-VN')}
            </p>
            <p className="text-xs font-semibold text-ink mt-0.5">Điểm dừng chân đã xác thực</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div
          role="progressbar"
          aria-label="Tiến trình phủ xanh mục tiêu 1.000 bóng râm"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={totalLeaves}
          className="h-3.5 rounded-full bg-[#FFF1EA] overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#52B756] to-leaf rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progressWidth}%` }}
          />
        </div>
        <p className="text-xs sm:text-sm text-ink text-center font-medium">
          Cộng đồng đã phủ xanh{' '}
          <span className="font-extrabold text-leaf">{`${percentFormatted}%`}</span>{' '}
          cho mục tiêu 1.000 bóng râm
        </p>
        <p className="text-[11px] text-ink/60 text-center italic">Số liệu giả định</p>
      </div>
    </section>
  )
}
