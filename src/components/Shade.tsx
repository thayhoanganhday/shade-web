import type { ReactNode } from 'react'
import shadeBaseImg from '../assets/shade-base.png'
import { overflowLeaves, visibleLeaves } from '../lib/leaves'
import type { Slot } from '../types'

// Hệ toạ độ chung: viewBox 0 0 240 280. Góc lá: 0 = hướng lên.
// Căn theo các đầu cành thực tế của shade-base.png (x: 10..230, y: 42..228).
const LEAF_SLOTS: Array<[x: number, y: number, angle: number]> = [
  [128, 48, 8],
  [79, 70, -14],
  [175, 78, 42],
  [98, 86, -38],
  [156, 98, 46],
  [48, 84, -46],
  [196, 94, 58],
  [36, 94, -56],
  [182, 92, 32],
  [72, 102, -52],
  [132, 68, 24],
  [112, 94, -22],
]

const FLOWER_SPOTS: Array<[number, number]> = [
  [82, 76],
  [168, 84],
  [128, 52],
  [54, 90],
  [188, 96],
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
      <ellipse
        cx={120}
        cy={equipped.pot ? 266 : 228}
        rx={equipped.pot ? 68 : 50}
        ry={equipped.pot ? 9 : 7}
        fill="#944A00"
        opacity={0.14}
      />

      {/* Mascot Cây gốc */}
      <image
        href={shadeBaseImg}
        x={10}
        y={40}
        width={220}
        height={190}
        preserveAspectRatio="xMidYMid meet"
      />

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
