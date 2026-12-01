import { CoinIcon, LeafIcon } from './icons'

export function Counters({ leaves, coins }: { leaves: number; coins: number }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex items-center gap-2.5 rounded-full bg-white/95 pl-2 pr-4 py-1.5 shadow-[0_8px_20px_-4px_rgba(74,52,38,0.10)]">
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-full bg-[#A0F399] text-leaf flex items-center justify-center shadow-[0_3px_0_#217128]"
        >
          <LeafIcon className="w-5 h-5" />
        </span>
        <span className="font-extrabold text-leaf text-lg">{`${leaves} lá`}</span>
      </div>
      <div className="flex items-center gap-2.5 rounded-full bg-white/95 pl-2 pr-4 py-1.5 shadow-[0_8px_20px_-4px_rgba(74,52,38,0.10)]">
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-full bg-[#FFE087] text-[#944A00] flex items-center justify-center shadow-[0_3px_0_#CBA51F]"
        >
          <CoinIcon className="w-5 h-5" />
        </span>
        <span className="font-extrabold text-[#B7791F] text-lg">{`${coins} xu`}</span>
      </div>
    </div>
  )
}
