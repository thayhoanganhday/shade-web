import type { ReactNode } from 'react'
import { overflowLeaves, visibleLeaves } from '../lib/leaves'
import type { Slot } from '../types'

// Hệ toạ độ chung: viewBox 0 0 240 280. Góc lá: 0 = hướng lên.
const LEAF_SLOTS: Array<[x: number, y: number, angle: number]> = [
  [120, 62, 0],
  [76, 80, -42],
  [164, 80, 42],
  [96, 66, -20],
  [144, 66, 20],
  [64, 108, -72],
  [176, 108, 72],
  [100, 96, -14],
  [140, 96, 14],
  [84, 52, -32],
  [156, 52, 32],
  [120, 112, 0],
]

const FLOWER_SPOTS: Array<[number, number]> = [
  [86, 74],
  [154, 74],
  [120, 50],
  [98, 106],
  [142, 106],
]

function Leaf({ x, y, angle, index }: { x: number; y: number; angle: number; index: number }) {
  const fills = ['#2E7D32', '#7CB342', '#4CAF50']
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="leaf">
      <g className="shade-leaf" style={{ animationDelay: `${index * 40}ms` }}>
        <path
          d="M0,0 C-14,-10 -14,-32 0,-42 C14,-32 14,-10 0,0 Z"
          fill={fills[index % fills.length]}
          stroke="#1B4D1F"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M0,-4 L0,-34" stroke="#C5E1A5" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M0,-16 Q5,-20 7,-17 M0,-24 Q-5,-28 -7,-25" stroke="#C5E1A5" strokeWidth={1.2} strokeLinecap="round" fill="none" />
      </g>
    </g>
  )
}

function Blossom({ x, y, petal, center }: { x: number; y: number; petal: string; center: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-5.5} rx={3.8} ry={5.5} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={2.8} fill={center} />
    </g>
  )
}

/** Hình của từng món, vẽ trong hệ toạ độ của SHADE. Dùng lại cho ảnh thu nhỏ trong Tủ đồ. */
export function ItemArt({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'bg-hoguom':
      return (
        <g data-item={id}>
          <rect x={8} y={8} width={224} height={264} rx={28} fill="#CDEBF5" />
          <circle cx={190} cy={48} r={16} fill="#FFE08A" />
          <ellipse cx={120} cy={236} rx={112} ry={34} fill="#6FB7C9" />
          <path d="M20,218 Q70,186 120,206" fill="none" stroke="#D84315" strokeWidth={6} strokeLinecap="round" />
          <rect x={186} y={176} width={22} height={28} fill="#E7D7B5" />
          <path d="M182,178 L197,162 L212,178 Z" fill="#8D6E63" />
          <circle cx={46} cy={150} r={20} fill="#9CCC65" />
          <rect x={43} y={160} width={6} height={30} fill="#795548" />
        </g>
      )
    case 'bg-phoco':
      return (
        <g data-item={id}>
          <rect x={8} y={8} width={224} height={264} rx={28} fill="#B9C6D3" />
          <path d="M14,190 L40,160 L70,190 Z M60,196 L92,168 L124,196 Z M150,192 L182,160 L214,192 Z" fill="#A1553A" />
          <rect x={22} y={190} width={42} height={70} fill="#F3E3C3" />
          <rect x={160} y={192} width={46} height={68} fill="#F7D8A8" />
          <rect x={174} y={210} width={16} height={22} fill="#7A4E2D" />
          {Array.from({ length: 16 }, (_, i) => (
            <line
              key={i}
              x1={18 + ((i * 37) % 206)}
              y1={20 + ((i * 53) % 130)}
              x2={12 + ((i * 37) % 206)}
              y2={36 + ((i * 53) % 130)}
              stroke="#ffffff"
              strokeOpacity={0.8}
              strokeWidth={2}
              strokeLinecap="round"
            />
          ))}
        </g>
      )
    case 'pot-clay':
      return (
        <g data-item={id}>
          <path d="M78,218 L162,218 L152,260 Q150,266 140,266 L100,266 Q90,266 88,260 Z" fill="#FF8A1F" stroke="#944A00" strokeWidth={3} strokeLinejoin="round" />
          <rect x={72} y={208} width={96} height={14} rx={7} fill="#FFB783" stroke="#944A00" strokeWidth={3} />
          <path d="M90,228 L94,256" stroke="#FFE3D3" strokeWidth={2.5} strokeLinecap="round" opacity={0.8} />
          <circle cx={120} cy={243} r={10} fill="#FFFFFF" fillOpacity={0.92} />
          <path d="M116,243 Q120,247 124,243" stroke="#2E7D32" strokeWidth={2} strokeLinecap="round" fill="none" />
        </g>
      )
    case 'pot-blue':
      return (
        <g data-item={id}>
          <path d="M78,218 L162,218 L152,260 Q150,266 140,266 L100,266 Q90,266 88,260 Z" fill="#EAF7EB" stroke="#005312" strokeWidth={3} strokeLinejoin="round" />
          <rect x={72} y={208} width={96} height={14} rx={7} fill="#FFFFFF" stroke="#005312" strokeWidth={3} />
          <path d="M84,215 H156" stroke="#2E7D32" strokeDasharray="5 3" strokeWidth={2} strokeLinecap="round" />
          <path d="M120,231 C116,238 112,242 108,242 C108,237 114,233 120,231 Z" fill="#2E7D32" />
          <path d="M120,231 C124,238 128,242 132,242 C132,237 126,233 120,231 Z" fill="#2E7D32" />
          <circle cx={120} cy={245} r={3} fill="#2E7D32" />
          <path d="M114,252 Q120,255 126,252" stroke="#2E7D32" strokeWidth={2} strokeLinecap="round" fill="none" />
        </g>
      )
    case 'hat-nonla':
      return (
        <g data-item={id}>
          <path d="M78,42 L120,6 L162,42 Z" fill="#EBCB82" stroke="#9C7A35" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M99,24 L141,24 M89,33 L151,33" stroke="#9C7A35" strokeWidth={1.6} />
        </g>
      )
    case 'hat-wool':
      return (
        <g data-item={id}>
          <path d="M90,42 Q90,10 120,10 Q150,10 150,42 Z" fill="#C62828" stroke="#7F1D1D" strokeWidth={2.5} />
          <rect x={86} y={35} width={68} height={11} rx={5.5} fill="#FFF3E0" stroke="#7F1D1D" strokeWidth={2} />
          <circle cx={120} cy={9} r={7} fill="#FFF3E0" stroke="#7F1D1D" strokeWidth={2} />
        </g>
      )
    case 'flower-hoasua':
      return (
        <g data-item={id}>
          {FLOWER_SPOTS.map(([x, y]) => (
            <Blossom key={`${x}-${y}`} x={x} y={y} petal="#FFFBEA" center="#D7C77A" />
          ))}
        </g>
      )
    case 'flower-phuong':
      return (
        <g data-item={id}>
          {FLOWER_SPOTS.map(([x, y]) => (
            <Blossom key={`${x}-${y}`} x={x} y={y} petal="#E53935" center="#FDD835" />
          ))}
        </g>
      )
    default:
      return null
  }
}

/** Khung nhìn quanh từng nhóm đồ, cho ảnh thu nhỏ. */
export const SLOT_VIEWBOX: Record<Slot, string> = {
  background: '8 8 224 264',
  pot: '66 202 108 70',
  hat: '72 0 96 50',
  flower: '72 34 96 86',
}

type Props = {
  leaves: number
  equipped: Partial<Record<Slot, string>>
  className?: string
}

export function Shade({ leaves, equipped, className }: Props) {
  const shown = visibleLeaves(leaves)
  const extra = overflowLeaves(leaves)
  return (
    <svg viewBox="0 0 240 280" role="img" aria-label={`SHADE có ${leaves} lá`} className={className}>
      {equipped.background && <ItemArt id={equipped.background} />}

      {/* Bóng đổ dưới chân */}
      <ellipse cx={120} cy={266} rx={68} ry={9} fill="#944A00" opacity={0.14} />

      {/* Ụ đất khi chưa trang bị chậu */}
      {!equipped.pot && (
        <g>
          <path
            d="M66,246 Q74,218 120,218 Q166,218 174,246 Q176,256 160,258 L80,258 Q64,256 66,246 Z"
            fill="#8B5E3C"
            stroke="#6B4329"
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <ellipse cx={120} cy={224} rx={42} ry={8} fill="#714627" />
          <path d="M84,242 Q96,238 106,242 M136,245 Q148,240 156,245" stroke="#A6744F" strokeWidth={2.5} strokeLinecap="round" fill="none" />
          <path d="M80,224 Q76,214 70,218 M158,223 Q163,213 169,217" stroke="#7CB342" strokeWidth={2.5} strokeLinecap="round" fill="none" />
        </g>
      )}

      {/* Cành cây */}
      <g stroke="#713700" strokeWidth={8} strokeLinecap="round" fill="none">
        <path d="M120,130 Q100,104 76,80" />
        <path d="M120,130 Q140,104 164,80" />
        <path d="M120,130 L120,62" />
        <path d="M108,106 Q88,96 64,108" strokeWidth={6} />
        <path d="M132,106 Q152,96 176,108" strokeWidth={6} />
      </g>

      {/* Tay cành vẫy chào (phong cách Stitch) */}
      <g fill="#944A00" stroke="#713700" strokeWidth={3} strokeLinejoin="round">
        <path d="M98,176 Q76,180 62,158 Q56,150 51,154 Q47,160 56,170 Q72,190 98,188 Z" />
        <path d="M142,176 Q164,180 178,158 Q184,150 189,154 Q193,160 184,170 Q168,190 142,188 Z" />
      </g>

      {/* Thân cây tròn trịa ấm áp */}
      <path
        d="M92,226 Q92,182 98,136 Q102,118 120,118 Q138,118 142,136 Q148,182 148,226 Z"
        fill="#944A00"
        stroke="#713700"
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      <path d="M104,196 Q106,158 109,134" stroke="#B66A20" strokeWidth={3} strokeLinecap="round" opacity={0.5} fill="none" />

      {/* Mặt biểu cảm dễ thương */}
      <ellipse cx={108} cy={156} rx={7.5} ry={9.5} fill="#29170B" />
      <ellipse cx={110.5} cy={153} rx={2.8} ry={3.8} fill="#FFFFFF" />
      <circle cx={105.5} cy={160} r={1.4} fill="#FFFFFF" />

      <ellipse cx={132} cy={156} rx={7.5} ry={9.5} fill="#29170B" />
      <ellipse cx={134.5} cy={153} rx={2.8} ry={3.8} fill="#FFFFFF" />
      <circle cx={129.5} cy={160} r={1.4} fill="#FFFFFF" />

      <ellipse cx={97} cy={166} rx={5.5} ry={3.2} fill="#FF8A1F" fillOpacity={0.7} />
      <ellipse cx={143} cy={166} rx={5.5} ry={3.2} fill="#FF8A1F" fillOpacity={0.7} />

      {shown > 0 ? (
        <g>
          <path d="M112,167 Q120,179 128,167 Z" fill="#713700" stroke="#29170B" strokeWidth={2} strokeLinejoin="round" />
          <path d="M115,172 Q120,169 125,172 Q120,177 115,172 Z" fill="#FF8A1F" />
        </g>
      ) : (
        <path d="M112,172 Q120,166 128,172" stroke="#29170B" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      )}

      {equipped.pot && <ItemArt id={equipped.pot} />}

      {LEAF_SLOTS.slice(0, shown).map(([x, y, a], i) => (
        <Leaf key={i} x={x} y={y} angle={a} index={i} />
      ))}

      {equipped.flower && <ItemArt id={equipped.flower} />}
      {equipped.hat && <ItemArt id={equipped.hat} />}

      {extra > 0 && (
        <g transform="translate(204 34)">
          <circle r={18} fill="#2E7D32" stroke="#fff" strokeWidth={3} />
          <text textAnchor="middle" dy="0.35em" fontSize={14} fontWeight={800} fill="#fff">
            {`+${extra}`}
          </text>
        </g>
      )}
    </svg>
  )
}
