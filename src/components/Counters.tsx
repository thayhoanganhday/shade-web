export function Counters({ leaves, coins }: { leaves: number; coins: number }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex items-center gap-2 rounded-full bg-white/90 pl-1.5 pr-4 py-1.5 shadow-[0_6px_16px_-4px_rgba(74,52,38,0.12)]">
        <span aria-hidden="true" className="w-8 h-8 rounded-full bg-leaf-soft flex items-center justify-center text-base">
          🍃
        </span>
        <span className="font-extrabold text-leaf text-lg">{`${leaves} lá`}</span>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-white/90 pl-1.5 pr-4 py-1.5 shadow-[0_6px_16px_-4px_rgba(74,52,38,0.12)]">
        <span aria-hidden="true" className="w-8 h-8 rounded-full bg-[#FFE7A3] flex items-center justify-center text-base">
          🪙
        </span>
        <span className="font-extrabold text-[#B7791F] text-lg">{`${coins} xu`}</span>
      </div>
    </div>
  )
}
