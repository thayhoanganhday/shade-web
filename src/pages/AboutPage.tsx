import { Shade } from '../components/Shade'
import { ABOUT_SECTIONS, TEAM } from '../content/about'
import { useProgress } from '../state/ProgressContext'

const TAGS = ['01 · Thực trạng', '02 · Câu hỏi lớn', '03 · Linh vật', '04 · Sứ mệnh', '05 · Đội ngũ']
const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')

export function AboutPage() {
  const { reset } = useProgress()
  const [problem, why, shade, mission, team] = ABOUT_SECTIONS

  function handleReset() {
    if (window.confirm('Xoá toàn bộ lá, xu và đồ trang trí của SHADE?')) reset()
  }

  const cardBase = 'rounded-[28px] p-6 md:p-8 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)]'
  const tag = (i: number, tone = 'bg-[#FFE0CC] text-bark') => (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{TAGS[i]}</span>
  )

  return (
    <div className="space-y-5 md:space-y-6">
      <header className="text-center max-w-[640px] mx-auto">
        <h1 className="text-3xl md:text-4xl font-extrabold text-bark">Hành trình ươm mầm bóng mát</h1>
        <p className="mt-2 text-ink">Chiến dịch SHADE (Bóng) của nhóm Aura Farmers.</p>
      </header>

      <section className={`${cardBase} bg-white/95`}>
        {tag(0)}
        <h2 className="mt-3 text-xl md:text-2xl font-extrabold text-bark">{problem.heading}</h2>
        <p className="mt-2 text-ink leading-relaxed">{problem.body}</p>
      </section>

      <section className={`${cardBase} bg-white/95`}>
        {tag(1, 'bg-leaf-soft text-leaf')}
        <h2 className="mt-3 text-xl md:text-2xl font-extrabold text-bark">{why.heading}</h2>
        <p className="mt-2 text-ink leading-relaxed">{why.body}</p>
      </section>

      <section className={`${cardBase} bg-white/95 grid gap-4 md:grid-cols-[1.6fr_1fr] md:items-center`}>
        <div>
          {tag(2, 'bg-[#FF8A1F] text-white')}
          <h2 className="mt-3 text-xl md:text-2xl font-extrabold text-bark">{shade.heading}</h2>
          <p className="mt-2 text-ink leading-relaxed">{shade.body}</p>
        </div>
        <Shade leaves={7} equipped={{ pot: 'pot-clay' }} className="w-40 md:w-48 mx-auto" />
      </section>

      <section className={`${cardBase} bg-leaf-soft`}>
        {tag(3, 'bg-leaf text-white')}
        <h2 className="mt-3 text-xl md:text-2xl font-extrabold text-bark">{mission.heading}</h2>
        <p className="mt-2 text-ink leading-relaxed">{mission.body}</p>
      </section>

      <section className={`${cardBase} bg-white/95`}>
        {tag(4, 'bg-[#F2CF6B] text-bark')}
        <h2 className="mt-3 text-xl md:text-2xl font-extrabold text-bark">{team.heading}</h2>
        <p className="mt-1 font-semibold text-ink">{team.body}</p>
        <ul className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3" aria-label="Thành viên">
          {TEAM.map((name) => (
            <li key={name} className="rounded-3xl bg-[#FFF1E6] p-4 text-center">
              <span
                aria-hidden="true"
                className="mx-auto w-11 h-11 rounded-full bg-white text-leaf font-extrabold flex items-center justify-center"
              >
                {initials(name)}
              </span>
              <p className="mt-2 font-extrabold text-bark">{name}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] px-5 rounded-full bg-white/80 text-sm font-semibold text-ink hover:bg-white transition"
        >
          Chơi lại từ đầu
        </button>
      </div>
    </div>
  )
}
