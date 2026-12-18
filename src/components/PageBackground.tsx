import { useState, type CSSProperties } from 'react'
import { useProgress } from '../state/ProgressContext'

export const BG_MOTION_KEY = 'shade:bg-motion:v1'

function loadInitialMotion(): boolean {
  try {
    const saved = localStorage.getItem(BG_MOTION_KEY)
    if (saved === 'true') return true
    if (saved === 'false') return false
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
  } catch {
    // Bỏ qua lỗi storage/matchMedia trong môi trường test
  }
  return true
}

export function getPageBackgroundClass(bgId?: string): string {
  switch (bgId) {
    case 'bg-tet':
      return 'bg-gradient-to-b from-[#FFE8B6] via-[#FFD1A1] to-[#F9A26C]'
    case 'bg-christmas':
      return 'bg-gradient-to-b from-[#1E3A5F] via-[#2B4F7A] to-[#162C49]'
    case 'bg-polka':
    default:
      return 'bg-gradient-to-b from-sky-from via-[#FFD27C] to-sky-to'
  }
}

const TET_PETALS = [
  { left: '6%', duration: '8.5s', delay: '0s', size: 12, color: '#F48FB1' },
  { left: '15%', duration: '10.2s', delay: '1.4s', size: 10, color: '#FBBF24' },
  { left: '26%', duration: '9.4s', delay: '2.8s', size: 13, color: '#F48FB1' },
  { left: '38%', duration: '11s', delay: '0.7s', size: 11, color: '#F59E0B' },
  { left: '49%', duration: '8.8s', delay: '3.2s', size: 12, color: '#F48FB1' },
  { left: '61%', duration: '10.5s', delay: '1.9s', size: 10, color: '#FBBF24' },
  { left: '73%', duration: '9.1s', delay: '0.4s', size: 13, color: '#F48FB1' },
  { left: '84%', duration: '10.8s', delay: '2.5s', size: 11, color: '#F59E0B' },
  { left: '93%', duration: '9.6s', delay: '1.1s', size: 12, color: '#F48FB1' },
]

const TET_FIREWORKS = [
  { left: '16%', top: '12%', duration: '4.2s', delay: '0s', color: '#F59E0B' },
  { left: '50%', top: '8%', duration: '4.8s', delay: '1.4s', color: '#EF4444' },
  { left: '82%', top: '14%', duration: '4.5s', delay: '2.6s', color: '#F59E0B' },
]

const SNOWFLAKES = [
  { left: '5%', duration: '9.5s', delay: '0s', size: 7 },
  { left: '14%', duration: '11.2s', delay: '1.6s', size: 5 },
  { left: '23%', duration: '8.8s', delay: '3.1s', size: 8 },
  { left: '33%', duration: '10.6s', delay: '0.8s', size: 6 },
  { left: '44%', duration: '12s', delay: '2.3s', size: 7 },
  { left: '55%', duration: '9.2s', delay: '1.1s', size: 5 },
  { left: '66%', duration: '11.5s', delay: '2.9s', size: 8 },
  { left: '77%', duration: '9.8s', delay: '0.4s', size: 6 },
  { left: '87%', duration: '10.9s', delay: '1.9s', size: 7 },
  { left: '94%', duration: '8.9s', delay: '3.4s', size: 5 },
]

export function PageBackground() {
  const { progress, previewEquipped } = useProgress()
  const bgId = previewEquipped.background ?? progress.equipped.background
  const [motionEnabled, setMotionEnabled] = useState<boolean>(loadInitialMotion)

  const isAnimatedTheme = bgId === 'bg-tet' || bgId === 'bg-christmas'

  const toggleMotion = () => {
    setMotionEnabled((prev) => {
      const next = !prev
      try {
        localStorage.setItem(BG_MOTION_KEY, String(next))
      } catch {
        // Bỏ qua lỗi storage
      }
      return next
    })
  }

  return (
    <>
      {/* Lớp nền tĩnh */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {bgId === 'bg-polka' ? (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.45) 5px, transparent 5.5px), radial-gradient(circle, rgba(255,255,255,0.25) 4px, transparent 4.5px)',
              backgroundSize: '56px 56px',
              backgroundPosition: '0 0, 28px 28px',
            }}
          />
        ) : bgId === 'bg-tet' ? (
          <>
            {/* Mây xuân mờ */}
            <div className="absolute -top-8 left-8 w-64 h-24 bg-[#FFF3E0]/45 rounded-full blur-xl" />
            <div className="absolute top-20 right-12 w-72 h-28 bg-[#FFF3E0]/35 rounded-full blur-2xl" />
            {/* Đèn lồng đỏ viền vàng 2 góc trên */}
            <svg
              viewBox="0 0 80 110"
              className="absolute top-0 left-3 md:left-8 w-14 md:w-20 opacity-90"
            >
              <line x1="40" y1="0" x2="40" y2="20" stroke="#944A00" strokeWidth="2.5" />
              <rect x="31" y="18" width="18" height="5" rx="2" fill="#FBC02D" />
              <ellipse cx="40" cy="44" rx="20" ry="23" fill="#D32F2F" stroke="#FBC02D" strokeWidth="2.5" />
              <rect x="31" y="65" width="18" height="5" rx="2" fill="#FBC02D" />
              <line x1="40" y1="70" x2="40" y2="92" stroke="#FBC02D" strokeWidth="2.5" />
            </svg>
            <svg
              viewBox="0 0 80 110"
              className="absolute top-0 right-3 md:right-8 w-14 md:w-20 opacity-90"
            >
              <line x1="40" y1="0" x2="40" y2="20" stroke="#944A00" strokeWidth="2.5" />
              <rect x="31" y="18" width="18" height="5" rx="2" fill="#FBC02D" />
              <ellipse cx="40" cy="44" rx="20" ry="23" fill="#D32F2F" stroke="#FBC02D" strokeWidth="2.5" />
              <rect x="31" y="65" width="18" height="5" rx="2" fill="#FBC02D" />
              <line x1="40" y1="70" x2="40" y2="92" stroke="#FBC02D" strokeWidth="2.5" />
            </svg>
          </>
        ) : bgId === 'bg-christmas' ? (
          <>
            {/* Dải tuyết mềm mờ ở đáy */}
            <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-white/20 to-transparent" />
            {/* Dây đèn Giáng Sinh to, rủ võng ngay dưới mép taskbar */}
            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="xMidYMin slice"
              className="absolute inset-x-0 top-[66px] md:top-[84px] w-full h-20 md:h-28 pointer-events-none"
            >
              <path
                d="M0,14 Q150,76 300,16 Q450,76 600,16 Q750,76 900,16 Q1050,76 1200,14"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="2.8"
                strokeOpacity="0.7"
              />
              {[
                { x: 75, y: 38 },
                { x: 150, y: 46 },
                { x: 225, y: 38 },
                { x: 375, y: 38 },
                { x: 450, y: 46 },
                { x: 525, y: 38 },
                { x: 675, y: 38 },
                { x: 750, y: 46 },
                { x: 825, y: 38 },
                { x: 975, y: 38 },
                { x: 1050, y: 46 },
                { x: 1125, y: 38 },
              ].map((pt, idx) => {
                const colors = ['#FDE047', '#F87171', '#34D399', '#FB923C']
                const color = colors[idx % colors.length]
                return (
                  <g key={pt.x}>
                    <rect x={pt.x - 3.5} y={pt.y - 2} width="7" height="7" rx="1.5" fill="#334155" />
                    <circle cx={pt.x} cy={pt.y + 13} r="21" fill={color} opacity="0.28" />
                    <circle cx={pt.x} cy={pt.y + 13} r="9.5" fill={color} />
                  </g>
                )
              })}
            </svg>
          </>
        ) : (
          <div className="opacity-45">
            <div className="absolute -top-8 left-8 w-64 h-24 bg-white rounded-full blur-xl" />
            <div className="absolute top-28 -left-10 w-96 h-36 bg-white rounded-full blur-2xl" />
            <div className="absolute top-14 right-16 w-80 h-32 bg-white rounded-full blur-xl" />
            <div className="absolute top-64 right-1/4 w-72 h-28 bg-white rounded-full blur-xl" />
            <div className="absolute bottom-32 left-1/3 w-96 h-40 bg-white rounded-full blur-2xl" />
          </div>
        )}
      </div>

      {/* Lớp hiệu ứng động (chỉ hiện khi nền động & motionEnabled) */}
      {isAnimatedTheme && motionEnabled && (
        <div
          aria-hidden="true"
          data-testid="page-bg-motion"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          {bgId === 'bg-tet' && (
            <>
              {TET_FIREWORKS.map((fw, idx) => (
                <svg
                  key={`fw-${idx}`}
                  viewBox="0 0 64 64"
                  className="bg-firework-burst absolute w-16 h-16 md:w-20 md:h-20"
                  style={
                    {
                      left: fw.left,
                      top: fw.top,
                      '--fw-duration': fw.duration,
                      '--fw-delay': fw.delay,
                    } as CSSProperties
                  }
                >
                  <g transform="translate(32 32)" stroke={fw.color} strokeWidth="2.4" strokeLinecap="round">
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
                      <line key={a} x1="0" y1="-8" x2="0" y2="-22" transform={`rotate(${a})`} />
                    ))}
                  </g>
                </svg>
              ))}
              {TET_PETALS.map((petal, idx) => (
                <span
                  key={`petal-${idx}`}
                  className="bg-petal-fall absolute -top-6 rounded-full"
                  style={
                    {
                      left: petal.left,
                      width: `${petal.size}px`,
                      height: `${Math.round(petal.size * 0.65)}px`,
                      backgroundColor: petal.color,
                      '--fall-duration': petal.duration,
                      '--fall-delay': petal.delay,
                    } as CSSProperties
                  }
                />
              ))}
            </>
          )}

          {bgId === 'bg-christmas' &&
            SNOWFLAKES.map((flake, idx) => (
              <span
                key={`snow-${idx}`}
                className="bg-snow-fall absolute -top-6 rounded-full bg-white/95 shadow-[0_0_8px_rgba(255,255,255,0.95)]"
                style={
                  {
                    left: flake.left,
                    width: `${flake.size}px`,
                    height: `${flake.size}px`,
                    '--snow-duration': flake.duration,
                    '--snow-delay': flake.delay,
                  } as CSSProperties
                }
              />
            ))}
        </div>
      )}

      {/* Nút bật/tắt hiệu ứng rơi */}
      {isAnimatedTheme && (
        <button
          type="button"
          onClick={toggleMotion}
          aria-pressed={!motionEnabled}
          className="fixed bottom-20 right-4 lg:bottom-5 lg:right-5 z-40 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-md border border-bark/15 shadow-[0_6px_20px_rgba(74,52,38,0.12)] text-xs font-semibold text-bark hover:bg-white transition cursor-pointer"
        >
          {motionEnabled ? 'Tắt hiệu ứng rơi' : 'Bật hiệu ứng rơi'}
        </button>
      )}
    </>
  )
}
