import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { NavBar } from './NavBar'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-from via-[#FFD27C] to-sky-to font-sans text-ink relative flex flex-col overflow-x-hidden selection:bg-leaf selection:text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-45">
        <div className="absolute -top-8 left-8 w-64 h-24 bg-white rounded-full blur-xl" />
        <div className="absolute top-28 -left-10 w-96 h-36 bg-white rounded-full blur-2xl" />
        <div className="absolute top-14 right-16 w-80 h-32 bg-white rounded-full blur-xl" />
        <div className="absolute top-64 right-1/4 w-72 h-28 bg-white rounded-full blur-xl" />
        <div className="absolute bottom-32 left-1/3 w-96 h-40 bg-white rounded-full blur-2xl" />
      </div>

      <header className="relative z-40 w-full max-w-[1080px] mx-auto px-4 md:px-10 pt-3 md:pt-4">
        <div className="h-16 md:h-20 px-4 md:px-6 flex items-center justify-between rounded-3xl bg-white/85 md:backdrop-blur-md shadow-[0_12px_32px_-4px_rgba(74,52,38,0.08)]">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              aria-hidden="true"
              className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-leaf flex items-center justify-center shadow-[0_4px_0_#1B4D1F] transition-transform group-hover:scale-105"
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L6.5 11h3.2L5 18h6v4h2v-4h6l-4.7-7h3.2L12 2z" />
              </svg>
            </div>
            <span className="text-2xl md:text-[28px] font-extrabold tracking-tight text-leaf group-hover:text-bark transition-colors">
              SHADE
            </span>
          </Link>

          <NavBar />
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-[1080px] mx-auto px-4 md:px-10 py-6 md:py-10">
        {children}
      </main>

      <footer className="relative z-10 w-full max-w-[1080px] mx-auto px-4 md:px-10 pt-2 pb-24 md:pb-8 bg-transparent text-center">
        <p className="text-sm md:text-base font-bold text-ink">
          Keep The SHADE - Aura Farmers
        </p>
        <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs md:text-sm font-medium text-ink/90">
          <span>
            Email:{' '}
            <a
              href="mailto:keeptheshade@gmail.com"
              className="underline-offset-2 hover:text-leaf hover:underline transition-colors"
            >
              keeptheshade@gmail.com
            </a>
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>
            Số điện thoại:{' '}
            <a
              href="tel:0773208956"
              className="underline-offset-2 hover:text-leaf hover:underline transition-colors"
            >
              0773208956
            </a>
          </span>
        </p>
      </footer>
    </div>
  )
}
