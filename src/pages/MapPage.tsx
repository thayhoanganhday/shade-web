import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import sponsorTpgWhite from '../assets/sponsor-tpg-white.png'
import { ContributeSpotModal } from '../components/ContributeSpotModal'
import { ShadeMap } from '../components/ShadeMap'
import { ArrowRightIcon, CrossIcon, LeafIcon, LightbulbIcon } from '../components/icons'
import { pickRandomTip, type ArchitectTip } from '../content/architectTips'
import {
  SHADE_SPOTS,
  SPOT_CATEGORIES,
  VERIFICATION_LABELS,
  type ShadeSpot,
  type SpotCategory,
  type SpotVerificationStatus,
} from '../content/shadeSpots'
import { useProgress } from '../state/ProgressContext'
import { loadCommunitySpots, saveCommunitySpots } from '../state/spotStorage'

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

const getCategoryLabel = (category: SpotCategory) =>
  SPOT_CATEGORIES.find((c) => c.id === category)?.shortLabel ?? 'Điểm dừng công cộng'

const getVerificationBadgeClass = (status: SpotVerificationStatus) =>
  status === 'verified' ? 'bg-leaf text-white' : 'bg-[#FFE7A3] text-[#944A00]'

export function MapPage() {
  const { addLeaves } = useProgress()
  const [communitySpots, setCommunitySpots] = useState<ShadeSpot[]>(() => loadCommunitySpots())
  const [selectedSpot, setSelectedSpot] = useState<ShadeSpot | null>(null)
  const [isContributeOpen, setIsContributeOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [recenterSignal, setRecenterSignal] = useState(0)
  const [focusTarget, setFocusTarget] = useState<{ lat: number; lng: number; signal: number }>()
  const [currentTip, setCurrentTip] = useState<ArchitectTip>(() => pickRandomTip())
  const [isTipCollapsed, setIsTipCollapsed] = useState(false)

  const allSpots = useMemo(() => [...SHADE_SPOTS, ...communitySpots], [communitySpots])

  function handleContributeSubmit(newSpot: ShadeSpot) {
    const next = [newSpot, ...communitySpots]
    setCommunitySpots(next)
    saveCommunitySpots(next)
    addLeaves(5)
    setIsContributeOpen(false)
    setFocusTarget((prev) => ({
      lat: newSpot.coordinates.lat,
      lng: newSpot.coordinates.lng,
      signal: (prev?.signal ?? 0) + 1,
    }))
    setSuccessMessage(
      `Đã ghi nhận "${newSpot.name}" với nhãn "Cộng đồng đề xuất" (sẽ chuyển sang "Đã xác thực bởi Keep The SHADE" sau khi kiểm duyệt). SHADE vừa được cộng +5 lá!`,
    )
  }

  useEffect(() => {
    if (!selectedSpot) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedSpot(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedSpot])

  return (
    <div className="max-w-[960px] mx-auto space-y-6 md:space-y-8 pb-4">
      <header data-on-page-bg="true" className="text-center max-w-[680px] mx-auto pt-2">
        <h1 className="text-3xl md:text-4xl font-extrabold text-bark tracking-tight">
          Bản đồ Bóng Mát
        </h1>
        <p className="mt-3 text-base md:text-lg text-ink leading-relaxed">
          Khám phá các điểm dừng chân râm mát dành cho người lao động ngoài trời tại Hà Nội. Bấm vào
          dấu xanh trên bản đồ để xem thông tin chi tiết.
        </p>
      </header>

      <section
        aria-label="Thưởng đóng góp điểm nghỉ chân"
        className="rounded-[24px] bg-white/85 backdrop-blur-sm border border-white/90 px-5 py-4 md:px-6 md:py-5 shadow-[0_8px_24px_-4px_rgba(74,52,38,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start sm:items-center gap-3.5">
          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-leaf-soft text-leaf px-3.5 py-1.5 text-sm font-extrabold">
            <LeafIcon className="w-4 h-4" />
            <span>+5 lá</span>
          </span>
          <p className="text-sm md:text-base font-medium text-ink leading-snug">
            Mỗi khi bạn dựng và đóng góp một điểm nghỉ chân mới lên Bản đồ Bóng Mát, SHADE sẽ được
            cộng thêm <strong className="font-extrabold text-bark">+5 lá</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsContributeOpen(true)}
          className="shrink-0 min-h-[44px] px-5 rounded-full bg-leaf text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[0_3px_0_#1B4D1F] hover:brightness-105 transition"
        >
          <span>Đóng góp điểm mới</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </section>

      {successMessage && (
        <div
          role="status"
          className="rounded-2xl bg-leaf-soft border border-leaf/25 px-5 py-3.5 text-sm font-semibold text-bark flex items-start justify-between gap-3"
        >
          <p className="leading-snug">{successMessage}</p>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            aria-label="Đóng thông báo"
            className="shrink-0 w-7 h-7 rounded-full bg-white/80 text-bark flex items-center justify-center hover:bg-white transition"
          >
            <CrossIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <section className="relative rounded-[28px] overflow-hidden border-2 border-white/80 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.12)] h-[440px] md:h-[540px] bg-white/60">
        <ShadeMap
          spots={allSpots}
          onSelectSpot={(spot) => setSelectedSpot(spot)}
          recenterSignal={recenterSignal}
          focusTarget={focusTarget}
        />

        <button
          type="button"
          onClick={() => setRecenterSignal((n) => n + 1)}
          className="absolute top-3 left-3 z-10 min-h-[40px] px-4 rounded-full bg-white/95 text-bark text-xs md:text-sm font-bold shadow-md border border-bark/10 hover:bg-leaf hover:text-white transition-colors"
        >
          Về điểm nghỉ chân
        </button>

        <div className="absolute bottom-3 left-3 right-12 sm:right-auto z-10">
          {isTipCollapsed ? (
            <button
              type="button"
              onClick={() => setIsTipCollapsed(false)}
              className="inline-flex items-center gap-2 rounded-full bg-leaf/95 backdrop-blur-md border border-white/25 shadow-[0_12px_28px_rgba(27,77,31,0.30)] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-leaf transition"
            >
              <span className="w-5 h-5 rounded-full bg-[#FFE7A3] text-[#944A00] inline-flex items-center justify-center shrink-0">
                <LightbulbIcon className="w-3.5 h-3.5" />
              </span>
              <span>Mẹo nhỏ cho các Kiến trúc sư xanh</span>
            </button>
          ) : (
            <aside
              aria-label="Mẹo nhỏ cho các Kiến trúc sư xanh"
              className="w-full sm:w-[270px] lg:w-[340px] max-w-[340px] rounded-2xl bg-leaf/95 backdrop-blur-md border border-white/25 shadow-[0_12px_28px_rgba(27,77,31,0.30)] text-white p-2.5 sm:p-3 lg:p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#FFE7A3] text-[#944A00] inline-flex items-center justify-center shrink-0">
                    <LightbulbIcon className="w-4 h-4" />
                  </span>
                  <h2 className="text-xs lg:text-[13px] font-extrabold text-white leading-tight">
                    Mẹo nhỏ cho các Kiến trúc sư xanh
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTipCollapsed(true)}
                  aria-label="Thu gọn mẹo"
                  className="w-6 h-6 rounded-full bg-white/15 text-white hover:bg-white hover:text-leaf inline-flex items-center justify-center shrink-0 transition-colors"
                >
                  <CrossIcon className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="max-h-[56px] sm:max-h-[78px] lg:max-h-[132px] overflow-y-auto pr-1 space-y-1">
                <p className="text-xs lg:text-[13px] font-bold text-white leading-snug">
                  {currentTip.title}
                </p>
                <p className="text-xs lg:text-[13px] leading-relaxed text-white/95">
                  {currentTip.content}
                </p>
              </div>

              <div className="pt-1.5 border-t border-white/20 flex items-center justify-between gap-2">
                <a
                  href="https://sanchoi.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/90 hover:text-white transition-colors"
                >
                  <img
                    src={sponsorTpgWhite}
                    alt="Think Playgrounds"
                    className="w-5 h-5 rounded-full object-cover shrink-0"
                  />
                  <span>Cố vấn: Think Playgrounds</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCurrentTip((prev) => pickRandomTip(prev.id))}
                  className="shrink-0 rounded-full bg-white text-leaf hover:bg-leaf-soft font-bold text-[11px] px-2.5 py-1 transition-colors"
                >
                  Mẹo khác
                </button>
              </div>
            </aside>
          )}
        </div>
      </section>

      <section aria-label="Danh sách điểm nghỉ chân" className="space-y-3">
        <h2 data-on-page-bg="heading" className="text-lg md:text-xl font-extrabold text-bark">
          Điểm nghỉ chân hiện có ({allSpots.length})
        </h2>
        <div className="grid gap-4">
          {allSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedSpot(spot)}
              className="w-full text-left rounded-[24px] bg-white/85 backdrop-blur-sm border border-white/80 p-5 md:p-6 shadow-[0_8px_24px_-4px_rgba(74,52,38,0.08)] hover:bg-white transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${getVerificationBadgeClass(spot.verificationStatus)}`}
                  >
                    {VERIFICATION_LABELS[spot.verificationStatus]}
                  </span>
                  <span className="inline-block rounded-full bg-[#FFF1E6] text-bark px-3 py-0.5 text-xs font-bold">
                    {getCategoryLabel(spot.category)}
                  </span>
                  {spot.isSample && (
                    <span className="inline-block rounded-full bg-[#FFE0CC] text-bark px-3 py-0.5 text-xs font-bold">
                      Điểm mẫu
                    </span>
                  )}
                </div>
                <h3 className="text-lg md:text-xl font-extrabold text-bark">{spot.name}</h3>
                <p className="text-sm text-ink">{spot.address}</p>
                <p className="text-xs font-semibold text-ink/80">Dựng lúc: {spot.builtAt}</p>
              </div>
              <span className="shrink-0 inline-flex items-center justify-center min-h-[40px] px-5 rounded-full bg-leaf-soft text-leaf font-extrabold text-sm">
                Xem chi tiết
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedSpot &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="spot-modal-title"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-bark/45 backdrop-blur-sm"
            onClick={() => setSelectedSpot(null)}
          >
          <div
            className="w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-6 md:p-7 shadow-[0_24px_60px_rgba(74,52,38,0.28)] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${getVerificationBadgeClass(selectedSpot.verificationStatus)}`}
                  >
                    {VERIFICATION_LABELS[selectedSpot.verificationStatus]}
                  </span>
                  <span className="inline-block rounded-full bg-[#FFF1E6] text-bark px-3 py-0.5 text-xs font-bold">
                    {getCategoryLabel(selectedSpot.category)}
                  </span>
                  {selectedSpot.isSample && (
                    <span className="inline-block rounded-full bg-[#FFE0CC] text-bark px-3 py-0.5 text-xs font-bold">
                      Điểm mẫu
                    </span>
                  )}
                </div>
                <h2 id="spot-modal-title" className="text-xl md:text-2xl font-extrabold text-bark">
                  {selectedSpot.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSpot(null)}
                aria-label="Đóng chi tiết"
                className="w-10 h-10 rounded-full bg-[#FFF1E6] text-bark flex items-center justify-center hover:bg-bark hover:text-white transition-colors shrink-0"
              >
                <CrossIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#FFF8EC] p-4 space-y-1.5 text-sm text-ink">
              <p>
                <strong className="text-bark">Địa chỉ:</strong> {selectedSpot.address}
              </p>
              <p>
                <strong className="text-bark">Tọa độ:</strong> {selectedSpot.coordinates.lat},{' '}
                {selectedSpot.coordinates.lng}
              </p>
              <p>
                <strong className="text-bark">Ngày giờ dựng:</strong> {selectedSpot.builtAt}
              </p>
            </div>

            <p className="text-sm md:text-base text-ink leading-relaxed">
              {selectedSpot.description}
            </p>

            {selectedSpot.photos && selectedSpot.photos.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold text-bark">Ảnh thực tế tại điểm</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {selectedSpot.photos.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`${selectedSpot.name} - ảnh ${idx + 1}`}
                      className="w-full h-36 object-cover rounded-2xl border border-bark/10"
                    />
                  ))}
                </div>
              </div>
            )}

            {selectedSpot.amenities.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold text-bark">Tiện ích tại điểm</h3>
                <ul className="flex flex-wrap gap-2">
                  {selectedSpot.amenities.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-leaf-soft text-leaf px-3 py-1 text-xs font-bold"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedSpot.safetyCommitments && selectedSpot.safetyCommitments.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold text-bark">Cam kết an toàn đã xác nhận</h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-ink bg-[#FFF8EC] rounded-2xl p-3.5">
                  {selectedSpot.safetyCommitments.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-leaf font-extrabold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2.5">
              <h3 className="text-sm font-extrabold text-bark">
                Cá nhân tham gia dựng ({selectedSpot.participants.length})
              </h3>
              <ul className="flex flex-wrap gap-2">
                {selectedSpot.participants.map((person, idx) => (
                  <li
                    key={`${person}-${idx}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E6] pr-3 pl-1.5 py-1 text-xs font-bold text-bark"
                  >
                    <span
                      aria-hidden="true"
                      className="w-6 h-6 rounded-full bg-white text-leaf font-extrabold flex items-center justify-center text-[10px]"
                    >
                      {initials(person)}
                    </span>
                    <span>{person}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedSpot.coordinates.lat},${selectedSpot.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] px-6 rounded-full bg-leaf text-white font-extrabold text-sm md:text-base flex items-center justify-center shadow-[0_4px_0_#1B4D1F] hover:brightness-105 transition"
              >
                Chỉ đường trên Google Maps
              </a>
              <button
                type="button"
                onClick={() => setSelectedSpot(null)}
                className="min-h-[46px] px-5 rounded-full bg-[#FFF1E6] text-bark font-bold text-sm hover:bg-[#FFE0CC] transition"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>,
          document.body,
        )}

      <ContributeSpotModal
        isOpen={isContributeOpen}
        onClose={() => setIsContributeOpen(false)}
        onSubmit={handleContributeSubmit}
      />
    </div>
  )
}
