import { useState, type ReactNode } from 'react'
import { getShopItem, SHOP_ITEMS, SLOT_LABELS, SLOTS } from '../content/shopItems'
import { useProgress } from '../state/ProgressContext'
import type { Slot } from '../types'
import { BgIcon, BoxIcon, CheckIcon, CoinIcon, FenceIcon, FlowerIcon, ScarfIcon } from './icons'
import { ItemArt, SLOT_VIEWBOX } from './Shade'

const SLOT_ICONS: Record<Slot, ReactNode> = {
  fence: <FenceIcon className="w-4 h-4" />,
  scarf: <ScarfIcon className="w-4 h-4" />,
  flower: <FlowerIcon className="w-4 h-4" />,
  background: <BgIcon className="w-4 h-4" />,
}

export function Wardrobe() {
  const { progress, previewEquipped, buy, toggleEquip, togglePreview, clearPreview } = useProgress()
  const [slot, setSlot] = useState<Slot>('fence')
  const items = SHOP_ITEMS.filter((i) => i.slot === slot)
  const previewItems = Object.values(previewEquipped)
    .map((id) => (id ? getShopItem(id) : undefined))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  function scrollToShade() {
    document.getElementById('cay-shade')?.scrollIntoView?.({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="rounded-[32px] bg-[#FFF8F1] p-5 md:p-8 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-12 h-12 rounded-2xl bg-[#FFDCC5] text-[#944A00] flex items-center justify-center shrink-0 shadow-[0_4px_0_#FFB783]"
          >
            <BoxIcon className="w-6 h-6" />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold text-bark">Tủ đồ</h2>
            <p className="text-ink text-sm mt-0.5">Dùng xu kiếm được trong trò chơi để trang trí SHADE.</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE7A3] px-3.5 py-1.5 text-sm font-bold text-[#944A00]">
          <CoinIcon className="w-4 h-4 text-[#B7791F]" />
          <span>{`${progress.coins} xu sẵn sàng`}</span>
        </span>
      </div>

      <div role="tablist" aria-label="Nhóm đồ trang trí" className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={slot === s}
            onClick={() => setSlot(s)}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 sm:px-5 rounded-full font-bold transition ${
              slot === s ? 'bg-leaf text-white shadow-[0_3px_0_#1B4D1F]' : 'bg-white text-ink hover:bg-[#FFE9DC]'
            }`}
          >
            {SLOT_ICONS[s]}
            <span>{SLOT_LABELS[s]}</span>
          </button>
        ))}
      </div>

      {previewItems.length > 0 && (
        <div
          role="status"
          className="mt-4 rounded-2xl bg-leaf-soft/75 border border-leaf/20 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs sm:text-sm"
        >
          <p className="font-semibold text-bark">
            Đang mặc thử:{' '}
            <span className="font-extrabold text-leaf">
              {previewItems.map((i) => i.name).join(', ')}
            </span>
          </p>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={scrollToShade}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-leaf shadow-sm hover:bg-leaf-soft transition"
            >
              Xem trên SHADE ↑
            </button>
            <button
              type="button"
              onClick={clearPreview}
              className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-ink hover:bg-white transition"
            >
              Bỏ đồ thử
            </button>
          </div>
        </div>
      )}

      <div role="tabpanel" aria-label={SLOT_LABELS[slot]} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const owned = progress.owned.includes(item.id)
          const equipped = progress.equipped[item.slot] === item.id
          const previewing = !owned && previewEquipped[item.slot] === item.id
          const missing = item.price - progress.coins
          const headingId = `item-${item.id}`
          return (
            <article
              key={item.id}
              aria-labelledby={headingId}
              className="relative rounded-[24px] bg-white p-4 shadow-[0_8px_22px_-6px_rgba(74,52,38,0.12)] flex flex-col"
            >
              {equipped && (
                <span className="absolute top-6 right-6 z-10 inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2.5 py-1 text-xs font-extrabold text-leaf shadow-sm">
                  <CheckIcon className="w-3.5 h-3.5" />
                  <span>Đang dùng</span>
                </span>
              )}
              {previewing && (
                <span className="absolute top-6 right-6 z-10 inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2.5 py-1 text-xs font-extrabold text-leaf shadow-sm ring-1 ring-leaf/30">
                  <span>Đang thử</span>
                </span>
              )}
              <div className="relative rounded-2xl bg-[#FFF1EA] h-40 flex items-center justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20 bg-[radial-gradient(#944a00_1px,transparent_1px)] [background-size:12px_12px]"
                />
                <svg viewBox={SLOT_VIEWBOX[item.slot]} aria-hidden="true" className="relative h-28 w-auto max-w-full drop-shadow-sm">
                  <ItemArt id={item.id} />
                </svg>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 id={headingId} className="text-lg font-extrabold text-bark">
                  {item.name}
                </h3>
                <span className="inline-flex items-center gap-1 shrink-0 text-sm font-bold text-[#B7791F]">
                  <CoinIcon className="w-4 h-4" />
                  <span>{`${item.price} xu`}</span>
                </span>
              </div>
              <p className="text-sm text-ink mt-1 flex-1">{item.description}</p>

              {owned ? (
                <button
                  type="button"
                  onClick={() => toggleEquip(item.id)}
                  className={`mt-3 min-h-[44px] rounded-full font-bold transition ${
                    equipped ? 'bg-white text-leaf ring-2 ring-leaf' : 'bg-leaf-soft text-leaf hover:brightness-95'
                  }`}
                >
                  {equipped ? 'Bỏ ra' : 'Trang bị'}
                </button>
              ) : (
                <>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => togglePreview(item.id)}
                      className={`px-4 shrink-0 min-h-[44px] rounded-full font-bold transition ${
                        previewing
                          ? 'bg-leaf-soft text-leaf ring-2 ring-leaf'
                          : 'bg-[#FFF1EA] text-bark hover:bg-[#FFE3D3]'
                      }`}
                    >
                      {previewing ? 'Bỏ thử' : 'Thử'}
                    </button>
                    <button
                      type="button"
                      disabled={missing > 0}
                      onClick={() => buy(item.id)}
                      className="flex-1 min-h-[44px] rounded-full bg-[#FF8A1F] text-white font-bold shadow-[0_3px_0_#C25E00] transition hover:brightness-105 disabled:bg-[#E8DCD2] disabled:text-ink/60 disabled:shadow-none disabled:cursor-not-allowed"
                    >
                      {`Mua · ${item.price} xu`}
                    </button>
                  </div>
                  {missing > 0 && <p className="mt-1.5 text-center text-xs font-semibold text-ink/70">{`Còn thiếu ${missing} xu`}</p>}
                </>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
