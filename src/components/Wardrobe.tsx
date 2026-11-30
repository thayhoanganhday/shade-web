import { useState } from 'react'
import { SHOP_ITEMS, SLOT_LABELS, SLOTS } from '../content/shopItems'
import { useProgress } from '../state/ProgressContext'
import type { Slot } from '../types'
import { ItemArt, SLOT_VIEWBOX } from './Shade'

export function Wardrobe() {
  const { progress, buy, toggleEquip } = useProgress()
  const [slot, setSlot] = useState<Slot>('pot')
  const items = SHOP_ITEMS.filter((i) => i.slot === slot)

  return (
    <div className="rounded-[32px] bg-[#FFF8F1] p-5 md:p-8 shadow-[0_12px_32px_-4px_rgba(74,52,38,0.10)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-bark">Tủ đồ</h2>
          <p className="text-ink text-sm mt-0.5">Dùng xu kiếm được trong trò chơi để trang trí SHADE.</p>
        </div>
        <span className="rounded-full bg-[#FFE7A3] px-3 py-1.5 text-sm font-bold text-[#B7791F]">
          {`${progress.coins} xu sẵn sàng`}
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
            className={`min-h-[44px] px-4 sm:px-5 rounded-full font-bold transition ${
              slot === s ? 'bg-leaf text-white shadow-[0_3px_0_#1B4D1F]' : 'bg-white text-ink hover:bg-[#FFE9DC]'
            }`}
          >
            {SLOT_LABELS[s]}
          </button>
        ))}
      </div>

      <div role="tabpanel" aria-label={SLOT_LABELS[slot]} className="mt-5 grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const owned = progress.owned.includes(item.id)
          const equipped = progress.equipped[item.slot] === item.id
          const missing = item.price - progress.coins
          const headingId = `item-${item.id}`
          return (
            <article
              key={item.id}
              aria-labelledby={headingId}
              className="rounded-[24px] bg-white p-4 shadow-[0_6px_18px_-6px_rgba(74,52,38,0.15)] flex flex-col"
            >
              <div className="rounded-2xl bg-[#FFF1E6] h-32 flex items-center justify-center">
                <svg viewBox={SLOT_VIEWBOX[item.slot]} aria-hidden="true" className="h-24 w-auto max-w-full">
                  <ItemArt id={item.id} />
                </svg>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 id={headingId} className="text-lg font-extrabold text-bark">
                  {item.name}
                </h3>
                <span className="shrink-0 text-sm font-bold text-[#B7791F]">{`${item.price} xu`}</span>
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
                  <button
                    type="button"
                    disabled={missing > 0}
                    onClick={() => buy(item.id)}
                    className="mt-3 min-h-[44px] rounded-full bg-[#FF8A1F] text-white font-bold shadow-[0_3px_0_#C25E00] transition hover:brightness-105 disabled:bg-[#E8DCD2] disabled:text-ink/60 disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    {`Mua · ${item.price} xu`}
                  </button>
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
