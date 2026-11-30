import type { ReactNode } from 'react'
import { overflowLeaves, visibleLeaves } from '../lib/leaves'
import type { Slot } from '../types'

// Hệ toạ độ chung: viewBox 0 0 240 280. Góc lá: 0 = hướng lên.
const LEAF_SLOTS: Array<[x: number, y: number, angle: number]> = [
  [120, 52, 0],
  [74, 70, -45],
  [166, 70, 45],
  [96, 58, -20],
  [144, 58, 20],
  [60, 96, -75],
  [180, 96, 75],
  [100, 86, -12],
  [140, 86, 12],
  [84, 44, -35],
  [156, 44, 35],
  [120, 104, 0],
]

const FLOWER_SPOTS: Array<[number, number]> = [
  [88, 66],
  [152, 66],
  [120, 44],
  [104, 96],
  [140, 100],
]

function Leaf({ x, y, angle, index }: { x: number; y: number; angle: number; index: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="leaf">
      <g className="shade-leaf" style={{ animationDelay: `${index * 40}ms` }}>
        <path
          d="M0,0 C-12,-8 -12,-28 0,-38 C12,-28 12,-8 0,0 Z"
          fill={index % 2 === 0 ? '#2E7D32' : '#7CB342'}
          stroke="#1B4D1F"
          strokeWidth={1.5}
        />
        <path d="M0,-3 L0,-32" stroke="#C5E1A5" strokeWidth={1.4} strokeLinecap="round" />
      </g>
    </g>
  )
}

function Blossom({ x, y, petal, center }: { x: number; y: number; petal: string; center: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-5} rx={3.6} ry={5.2} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={2.6} fill={center} />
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
          <path d="M84,222 L156,222 L148,264 L92,264 Z" fill="#D9773A" stroke="#8A4A1F" strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={78} y={212} width={84} height={14} rx={5} fill="#E8894A" stroke="#8A4A1F" strokeWidth={2.5} />
        </g>
      )
    case 'pot-blue':
      return (
        <g data-item={id}>
          <path d="M84,222 L156,222 L148,264 L92,264 Z" fill="#3F8FC0" stroke="#1E4E6E" strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={78} y={212} width={84} height={14} rx={5} fill="#5AA8D6" stroke="#1E4E6E" strokeWidth={2.5} />
          <path d="M98,242 Q109,232 120,242 Q131,252 142,242" fill="none" stroke="#ffffff" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      )
    case 'hat-nonla':
      return (
        <g data-item={id}>
          <path d="M80,40 L120,6 L160,40 Z" fill="#EBCB82" stroke="#9C7A35" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M100,23 L140,23 M90,32 L150,32" stroke="#9C7A35" strokeWidth={1.5} />
        </g>
      )
    case 'hat-wool':
      return (
        <g data-item={id}>
          <path d="M92,40 Q92,10 120,10 Q148,10 148,40 Z" fill="#C62828" stroke="#7F1D1D" strokeWidth={2.5} />
          <rect x={88} y={34} width={64} height={10} rx={5} fill="#FFF3E0" stroke="#7F1D1D" strokeWidth={2} />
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
  pot: '70 200 100 70',
  hat: '74 0 92 50',
  flower: '74 30 92 84',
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

      <ellipse cx={120} cy={266} rx={66} ry={8} fill="#4A3426" opacity={0.12} />
      {!equipped.pot && <ellipse cx={120} cy={226} rx={46} ry={12} fill="#7A4E2D" />}

      {/* Cành */}
      <g stroke="#6B4329" strokeWidth={9} strokeLinecap="round" fill="none">
        <path d="M120,124 Q100,100 74,70" />
        <path d="M120,124 Q140,100 166,70" />
        <path d="M120,124 L120,52" />
        <path d="M108,100 Q90,90 60,96" strokeWidth={6} />
        <path d="M132,100 Q150,90 180,96" strokeWidth={6} />
      </g>

      {/* Thân + tay */}
      <path d="M100,228 Q104,170 108,118 L132,118 Q136,170 140,228 Z" fill="#8B5E3C" stroke="#6B4329" strokeWidth={3} strokeLinejoin="round" />
      <g stroke="#6B4329" strokeWidth={6} strokeLinecap="round" fill="none">
        <path d="M106,180 Q88,176 78,160" />
        <path d="M134,180 Q152,176 162,160" />
      </g>

      {/* Mặt */}
      <circle cx={112} cy={158} r={6} fill="#fff" />
      <circle cx={128} cy={158} r={6} fill="#fff" />
      <circle cx={113} cy={159} r={3.2} fill="#2B1B12" />
      <circle cx={129} cy={159} r={3.2} fill="#2B1B12" />
      <ellipse cx={104} cy={170} rx={4} ry={2.5} fill="#F48FB1" opacity={0.7} />
      <ellipse cx={136} cy={170} rx={4} ry={2.5} fill="#F48FB1" opacity={0.7} />
      <path
        d={shown > 0 ? 'M113,170 Q120,177 127,170' : 'M113,174 Q120,169 127,174'}
        stroke="#2B1B12"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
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
