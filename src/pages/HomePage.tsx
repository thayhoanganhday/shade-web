import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CommunityStatsBoard } from '../components/CommunityStatsBoard'
import { Counters } from '../components/Counters'
import { ArrowRightIcon, BrushIcon, ChatIcon, GamepadIcon, LeafIcon, SunIcon } from '../components/icons'
import { Shade } from '../components/Shade'
import { Wardrobe } from '../components/Wardrobe'
import { SHADE_SPOTS } from '../content/shadeSpots'
import { useHanoiTemperature } from '../lib/hanoiWeather'
import { shadeLine } from '../lib/shadeLines'
import { computeCommunityStats } from '../state/communityStats'
import { useProgress } from '../state/ProgressContext'

export function HomePage() {
  const { progress, previewEquipped, remoteStats, refreshCommunityStats } = useProgress()
  const temperature = useHanoiTemperature()
  const communityStats = computeCommunityStats(progress.leaves, SHADE_SPOTS, undefined, remoteStats)

  useEffect(() => {
    refreshCommunityStats()
  }, [refreshCommunityStats])

  return (
    <div className="space-y-8 md:space-y-10">
      <Counters leaves={progress.leaves} coins={progress.coins} />

      <section id="cay-shade" className="grid gap-6 lg:gap-8 md:grid-cols-[1.25fr_0.85fr] md:items-center">
        <div className="relative mx-auto w-full max-w-[300px] md:max-w-[390px] lg:max-w-[430px]">
          <Shade
            leaves={progress.leaves}
            equipped={{ ...progress.equipped, ...previewEquipped }}
            className="w-full drop-shadow-[0_18px_24px_rgba(74,52,38,0.18)]"
          />
          <p className="mx-auto -mt-2 w-fit rounded-full bg-white/95 px-4 py-1 text-xs font-extrabold text-leaf shadow-sm">
            Bé Mầm SHADE (Bóng)
          </p>
        </div>

        <div className="relative w-full max-w-[360px] mx-auto md:mx-0 md:justify-self-start rounded-[24px] bg-white/95 p-4 md:p-5 shadow-[0_14px_34px_-6px_rgba(74,52,38,0.12)]">
          <span
            aria-hidden="true"
            className="hidden md:block absolute -left-2 top-9 w-4 h-4 rotate-45 bg-white/95"
          />
          <span
            aria-hidden="true"
            className="md:hidden absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-white/95"
          />
          <div className="flex items-center gap-2 text-leaf">
            <ChatIcon className="w-4 h-4" />
            <p className="text-xs font-extrabold tracking-wide">LỜI NHẮN TỪ SHADE</p>
          </div>
          <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-bark font-medium">
            {shadeLine(progress.leaves, temperature)}
          </p>
          <div
            className={`mt-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
              temperature < 25 ? 'bg-[#E8F4FD] text-[#1E5680]' : 'bg-[#FFF1EA] text-[#944A00]'
            }`}
          >
            <SunIcon
              className={`w-4 h-4 ${temperature < 25 ? 'text-[#2B7CB3]' : 'text-[#FF8A1F]'}`}
            />
            <span>Hôm nay Hà Nội {temperature}°C</span>
          </div>
        </div>
      </section>

      <CommunityStatsBoard
        totalLeaves={communityStats.totalLeaves}
        totalCompanions={communityStats.totalCompanions}
        verifiedSpots={communityStats.verifiedSpots}
        goal={communityStats.goal}
        percentDisplay={communityStats.percentDisplay}
        progressWidth={communityStats.progressWidth}
      />

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/tro-choi"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-leaf text-white text-lg font-extrabold shadow-[0_5px_0_#1B4D1F] hover:brightness-110 active:translate-y-[3px] active:shadow-[0_2px_0_#1B4D1F] transition"
        >
          <GamepadIcon className="w-5 h-5" />
          <span>Chơi ngay</span>
        </Link>
        <a
          href="#tu-do"
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-white text-bark text-lg font-bold shadow-[0_5px_0_rgba(74,52,38,0.15)] hover:bg-[#FFF4E6] active:translate-y-[3px] transition"
        >
          <BrushIcon className="w-5 h-5 text-[#FF8A1F]" />
          <span>Trang trí SHADE</span>
        </a>
      </div>

      <section id="tu-do" className="scroll-mt-6">
        <Wardrobe />
      </section>

      <section className="rounded-[28px] bg-white/85 p-5 md:p-6 shadow-[0_12px_28px_-6px_rgba(74,52,38,0.10)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-2xl bg-leaf text-white flex items-center justify-center shrink-0 shadow-[0_3px_0_#1B4D1F]"
          >
            <LeafIcon className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-lg md:text-xl font-extrabold text-bark">Hành trình 1.000 bóng râm</h2>
            <p className="text-base md:text-[17px] font-medium text-ink mt-1 leading-relaxed">
              Mỗi chiếc lá bạn trồng trong trò chơi góp phần lan tỏa kiến thức bảo vệ cây xanh và bóng mát cho
              người lao động ngoài trời tại Hà Nội.
            </p>
          </div>
        </div>
        <Link
          to="/ve-chung-toi"
          className="inline-flex items-center justify-center gap-1.5 shrink-0 min-h-[44px] px-5 rounded-full bg-[#FFF1EA] text-bark text-sm font-bold hover:bg-[#FFE3D3] transition"
        >
          <span>Tìm hiểu thêm</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </section>
    </div>
  )
}
