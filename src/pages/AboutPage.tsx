import { Link } from 'react-router-dom'
import sponsorPannatureWhite from '../assets/sponsor-pannature-white.jpg'
import sponsorTpgWhite from '../assets/sponsor-tpg-white.png'
import { Shade } from '../components/Shade'
import { ABOUT_HERO, ABOUT_SECTIONS } from '../content/about'
import { useProgress } from '../state/ProgressContext'

const TAG_TONES = [
  'bg-[#FFE0CC]/85 text-bark',
  'bg-leaf-soft/90 text-leaf',
  'bg-[#FF8A1F] text-white',
  'bg-leaf text-white',
]

export function AboutPage() {
  const { reset } = useProgress()
  const [problem, why, shade, mission] = ABOUT_SECTIONS

  function handleReset() {
    if (window.confirm('Xoá toàn bộ lá, xu và đồ trang trí của SHADE?')) reset()
  }

  return (
    <div className="max-w-[780px] mx-auto space-y-10 md:space-y-12 pb-4">
      <header data-on-page-bg="true" className="text-center max-w-[680px] mx-auto pt-2">
        <h1 className="text-3xl md:text-4xl font-extrabold text-bark tracking-tight">
          {ABOUT_HERO.title}
        </h1>
        <p className="mt-3 text-base md:text-lg text-ink leading-relaxed">
          {ABOUT_HERO.subtitle}
        </p>
      </header>

      <section data-on-page-bg="true" className="space-y-3">
        <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${TAG_TONES[0]}`}>
          {problem.tag}
        </span>
        <h2 className="text-xl md:text-2xl font-extrabold text-bark">{problem.heading}</h2>
        <div className="space-y-3 text-ink leading-relaxed text-[15px] md:text-base">
          {problem.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      <section data-on-page-bg="true" className="border-t border-bark/10 pt-8 md:pt-10 space-y-3">
        <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${TAG_TONES[1]}`}>
          {why.tag}
        </span>
        <h2 className="text-xl md:text-2xl font-extrabold text-bark">{why.heading}</h2>
        <div className="space-y-3 text-ink leading-relaxed text-[15px] md:text-base">
          {why.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      <section data-on-page-bg="true" className="border-t border-bark/10 pt-8 md:pt-10 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div className="space-y-3">
          <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${TAG_TONES[2]}`}>
            {shade.tag}
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-bark">{shade.heading}</h2>
          <div className="space-y-3 text-ink leading-relaxed text-[15px] md:text-base">
            {shade.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
        <Shade
          leaves={7}
          equipped={{ fence: 'fence-wood' }}
          className="w-52 md:w-64 mx-auto drop-shadow-[0_12px_20px_rgba(74,52,38,0.14)]"
        />
      </section>

      <section data-on-page-bg="true" className="rounded-[28px] bg-white/30 backdrop-blur-sm border border-white/45 p-6 md:p-8 space-y-3">
        <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${TAG_TONES[3]}`}>
          {mission.tag}
        </span>
        <h2 className="text-xl md:text-2xl font-extrabold text-bark">{mission.heading}</h2>
        <div className="space-y-3 text-ink leading-relaxed text-[15px] md:text-base">
          {mission.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      <section data-on-page-bg="true" className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-[560px] mx-auto py-2">
        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-sm md:text-base font-bold text-bark/85 tracking-wide">
            Đồng hành truyền thông
          </p>
          <a
            href="https://nature.org.vn/vn/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PanNature — Đồng hành truyền thông"
            className="group inline-flex rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
          >
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-white p-2 shadow-[0_8px_24px_rgba(74,52,38,0.14)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <img
                src={sponsorPannatureWhite}
                alt="PanNature"
                className="w-full h-full object-contain"
              />
            </div>
          </a>
        </div>

        <div className="flex flex-col items-center text-center gap-3">
          <p className="text-sm md:text-base font-bold text-bark/85 tracking-wide">
            Cố vấn chuyên môn
          </p>
          <a
            href="https://sanchoi.org/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Think Playgrounds — Cố vấn chuyên môn"
            className="group inline-flex rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
          >
            <img
              src={sponsorTpgWhite}
              alt="Think Playgrounds"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-[0_8px_24px_rgba(74,52,38,0.14)] transition-transform duration-200 group-hover:scale-105"
            />
          </a>
        </div>
      </section>

      <section className="pt-2 flex flex-col items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
          <Link
            to="/ban-do"
            className="w-full sm:w-auto min-h-[48px] px-6 rounded-full bg-white/80 border border-white text-bark font-extrabold text-sm md:text-base flex items-center justify-center hover:bg-white transition"
          >
            Khám phá Bản đồ Bóng Mát
          </Link>

          <Link
            to="/tro-choi"
            className="w-full sm:w-auto min-h-[48px] px-7 rounded-full bg-leaf text-white font-extrabold text-sm md:text-base flex items-center justify-center shadow-[0_4px_0_#1B4D1F] hover:brightness-105 active:translate-y-0.5 transition"
          >
            Thử thách kiến thức cùng SHADE
          </Link>
        </div>

        <button
          type="button"
          data-on-page-bg="muted"
          onClick={handleReset}
          className="min-h-[40px] px-4 rounded-full text-xs md:text-sm font-semibold text-bark/80 hover:text-bark hover:bg-white/30 transition"
        >
          Chơi lại từ đầu
        </button>
      </section>
    </div>
  )
}
