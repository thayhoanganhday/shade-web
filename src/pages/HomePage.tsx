import { Link } from 'react-router-dom'
import { Counters } from '../components/Counters'
import { Shade } from '../components/Shade'
import { Wardrobe } from '../components/Wardrobe'
import { shadeLine } from '../lib/shadeLines'
import { useProgress } from '../state/ProgressContext'

export function HomePage() {
  const { progress } = useProgress()

  return (
    <div className="space-y-8 md:space-y-10">
      <Counters leaves={progress.leaves} coins={progress.coins} />

      <section className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-center">
        <div className="relative mx-auto w-full max-w-[320px]">
          <Shade leaves={progress.leaves} equipped={progress.equipped} className="w-full drop-shadow-[0_18px_24px_rgba(74,52,38,0.18)]" />
          <p className="mx-auto -mt-2 w-fit rounded-full bg-white/90 px-4 py-1 text-xs font-bold text-bark shadow">
            SHADE (Bóng)
          </p>
        </div>

        <div className="relative rounded-[28px] bg-white/95 p-6 md:p-7 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.12)]">
          <span
            aria-hidden="true"
            className="hidden md:block absolute -left-3 top-12 w-6 h-6 rotate-45 bg-white/95"
          />
          <p className="text-sm font-extrabold tracking-wide text-leaf">LỜI NHẮN TỪ SHADE</p>
          <p className="mt-2 text-lg leading-relaxed text-bark">{shadeLine(progress.leaves)}</p>
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/tro-choi"
          className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-full bg-leaf text-white text-lg font-extrabold shadow-[0_5px_0_#1B4D1F] hover:brightness-110 active:translate-y-[3px] active:shadow-[0_2px_0_#1B4D1F] transition"
        >
          Chơi ngay
        </Link>
        <a
          href="#tu-do"
          className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-full bg-white text-bark text-lg font-bold shadow-[0_5px_0_rgba(74,52,38,0.15)] hover:bg-[#FFF4E6] transition"
        >
          Trang trí SHADE
        </a>
      </div>

      <section id="tu-do" className="scroll-mt-6">
        <Wardrobe />
      </section>
    </div>
  )
}
