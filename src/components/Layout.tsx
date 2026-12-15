import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import sponsorPannatureWhite from '../assets/sponsor-pannature-white.jpg'
import sponsorTpgBrown from '../assets/sponsor-tpg-brown.png'
import {
  FacebookIcon,
  InstagramIcon,
  LandlinePhoneIcon,
  MailboxIcon,
  TikTokIcon,
} from './icons'
import { NavBar } from './NavBar'

const SOCIAL_LINKS = {
  facebook: '#',
  instagram: '#',
  tiktok: '#',
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (target && typeof target.scrollIntoView === 'function') {
        try {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } catch {
          // jsdom không hỗ trợ
        }
        return
      }
    }

    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      } catch {
        // jsdom không hỗ trợ
      }
    }
  }, [pathname, hash])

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
        <div className="h-16 md:h-20 px-4 md:px-6 flex items-center justify-between rounded-3xl bg-white/85 lg:backdrop-blur-md shadow-[0_12px_32px_-4px_rgba(74,52,38,0.08)]">
          <Link to="/" className="flex items-center group shrink-0 -translate-y-1 sm:-translate-y-1.5 md:-translate-y-2">
            <img
              src={logoImg}
              alt="Keep The SHADE"
              className="h-9 sm:h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-[1.03]"
            />
          </Link>

          <NavBar />
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-[1080px] mx-auto px-4 md:px-10 py-6 md:py-10">
        {children}
      </main>

      <footer className="relative z-10 w-full bg-white/90 backdrop-blur-md border-t border-white/70 shadow-[0_-8px_30px_rgba(74,52,38,0.06)]">
        <div className="max-w-[1080px] mx-auto px-4 md:px-10 pt-6 pb-24 lg:py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <Link to="/" className="shrink-0">
            <img
              src={logoImg}
              alt="Keep The SHADE"
              className="h-14 lg:h-16 xl:h-20 w-auto object-contain"
            />
          </Link>

          <div className="flex flex-col items-center lg:items-start gap-2.5 text-sm md:text-base font-medium text-ink">
            <a
              href="tel:0773208956"
              className="inline-flex items-center gap-2.5 hover:text-leaf transition-colors"
            >
              <LandlinePhoneIcon className="w-5 h-5 text-leaf shrink-0" />
              <span>0773208956</span>
            </a>
            <a
              href="mailto:keeptheshade@gmail.com"
              className="inline-flex items-center gap-2.5 hover:text-leaf transition-colors"
            >
              <MailboxIcon className="w-5 h-5 text-leaf shrink-0" />
              <span>keeptheshade@gmail.com</span>
            </a>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-3">
            <div className="flex items-center gap-3.5">
              <a
                href={SOCIAL_LINKS.facebook}
                onClick={SOCIAL_LINKS.facebook === '#' ? (e) => e.preventDefault() : undefined}
                aria-label="Facebook Keep The SHADE"
                className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FFF1E6] text-bark flex items-center justify-center hover:bg-leaf hover:text-white transition-colors"
              >
                <FacebookIcon className="w-[26px] h-[26px]" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                onClick={SOCIAL_LINKS.instagram === '#' ? (e) => e.preventDefault() : undefined}
                aria-label="Instagram Keep The SHADE"
                className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FFF1E6] text-bark flex items-center justify-center hover:bg-leaf hover:text-white transition-colors"
              >
                <InstagramIcon className="w-6 h-6" />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                onClick={SOCIAL_LINKS.tiktok === '#' ? (e) => e.preventDefault() : undefined}
                aria-label="TikTok Keep The SHADE"
                className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FFF1E6] text-bark flex items-center justify-center hover:bg-leaf hover:text-white transition-colors"
              >
                <TikTokIcon className="w-[26px] h-[26px]" />
              </a>
            </div>

            <div className="flex items-start justify-center lg:justify-end gap-5 md:gap-6">
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-xs font-semibold text-bark/80 tracking-tight whitespace-nowrap">
                  Bảo trợ truyền thông
                </span>
                <a
                  href="https://nature.org.vn/vn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="PanNature — Bảo trợ truyền thông"
                  className="group inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white p-1 shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                    <img
                      src={sponsorPannatureWhite}
                      alt="PanNature"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </a>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <span className="text-xs font-semibold text-bark/80 tracking-tight whitespace-nowrap">
                  Cố vấn chuyên môn
                </span>
                <a
                  href="https://sanchoi.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Think Playgrounds — Cố vấn chuyên môn"
                  className="group inline-flex rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                >
                  <img
                    src={sponsorTpgBrown}
                    alt="Think Playgrounds"
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover shadow-sm transition-transform duration-200 group-hover:scale-105"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
