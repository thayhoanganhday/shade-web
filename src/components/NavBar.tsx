import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', end: true, icon: 'home' },
  { to: '/tro-choi', label: 'Trò chơi', end: false, icon: 'quiz' },
  { to: '/ve-chung-toi', label: 'Về chúng tôi', end: false, icon: 'info' },
] as const

function NavIcon({ name }: { name: (typeof NAV_ITEMS)[number]['icon'] | 'map' }) {
  if (name === 'home') {
    return (
      <svg aria-hidden="true" className="w-5 h-5 lg:w-4 lg:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    )
  }
  if (name === 'quiz') {
    return (
      <svg aria-hidden="true" className="w-5 h-5 lg:w-4 lg:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 9a3.5 3.5 0 116.4 1.95c-.65.9-1.9 1.4-1.9 2.55v.5m0 3.5h.01M12 21a9 9 0 100-18 9 9 0 000 18z" />
      </svg>
    )
  }
  if (name === 'info') {
    return (
      <svg aria-hidden="true" className="w-5 h-5 lg:w-4 lg:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H2v-2a4 4 0 014-4h3m4-4a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" className="w-5 h-5 lg:w-4 lg:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  )
}

export function NavBar() {
  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 border-t border-bark/10 px-1 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(74,52,38,0.08)] lg:static lg:bg-[#fff1ea]/80 lg:border-0 lg:p-1 lg:rounded-full lg:shadow-none lg:gap-1.5"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            [
              'min-h-[44px] lg:min-h-0 px-2.5 py-1.5 lg:px-4 lg:py-2 rounded-2xl lg:rounded-full flex flex-col lg:flex-row items-center justify-center gap-0.5 lg:gap-1.5 text-[11px] lg:text-[15px] font-bold transition-all whitespace-nowrap',
              isActive
                ? 'bg-leaf text-white shadow-[0_3px_0_#1B4D1F]'
                : 'text-ink hover:text-bark hover:bg-[#ffdbc7]/60',
            ].join(' ')
          }
        >
          <NavIcon name={item.icon} />
          <span>{item.label}</span>
        </NavLink>
      ))}

      <span
        aria-disabled="true"
        className="relative min-h-[44px] lg:min-h-0 px-2 py-1.5 lg:pl-3.5 lg:pr-2.5 lg:py-2 rounded-2xl lg:rounded-full flex flex-col lg:flex-row items-center justify-center gap-0.5 lg:gap-1.5 text-[11px] lg:text-[15px] font-bold text-ink opacity-50 cursor-not-allowed select-none whitespace-nowrap"
      >
        <NavIcon name="map" />
        <span>Bản đồ</span>
        <span className="px-1.5 py-0.5 rounded-full bg-[#ffdbc7] text-bark text-[9px] lg:text-[11px] font-bold leading-none">
          Sắp ra mắt
        </span>
      </span>
    </nav>
  )
}
