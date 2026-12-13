import type { ReactNode } from 'react'
import leafDarkImg from '../assets/leaf-dark.png'
import leafLightImg from '../assets/leaf-light.png'
import shadeBaseImg from '../assets/shade-base.png'
import shadeHappyImg from '../assets/shade-happy.png'
import shadeSadImg from '../assets/shade-sad.png'
import { overflowLeaves, visibleLeaves } from '../lib/leaves'
import type { Slot } from '../types'

// Hệ toạ độ chung: viewBox 0 0 240 280. Góc lá: 0 = hướng lên.
// Căn men theo dọc thân cành trái, giữa, phải của shade-base.png (x: 10..230, y: 42..228),
// chừa phần đầu cành thoáng và không che mặt SHADE.
const LEAF_SLOTS: Array<[x: number, y: number, angle: number]> = [
  [124, 62, 54],
  [88, 82, -52],
  [162, 88, 56],
  [118, 76, -54],
  [148, 102, 58],
  [64, 92, -58],
  [182, 98, 62],
  [52, 98, -64],
  [172, 106, -42],
  [78, 104, 48],
  [128, 92, 60],
  [104, 98, -50],
]

const FLOWER_SPOTS: Array<[number, number]> = [
  [82, 76],
  [168, 84],
  [128, 52],
  [54, 90],
  [188, 96],
]

function Leaf({ x, y, angle, index }: { x: number; y: number; angle: number; index: number }) {
  const href = index % 2 === 0 ? leafDarkImg : leafLightImg
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} data-testid="leaf">
      <g className="shade-leaf" style={{ animationDelay: `${index * 40}ms` }}>
        <image href={href} x={-8} y={-38} width={16} height={38} preserveAspectRatio="xMidYMax meet" />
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
    case 'bg-polka':
      return (
        <g data-item={id}>
          <rect x={8} y={8} width={224} height={264} rx={28} fill="#FFF0E1" />
          {[
            [36, 40, 12, '#FFB783'],
            [92, 32, 8, '#A5D6A7'],
            [164, 44, 14, '#FFE082'],
            [204, 86, 10, '#FFAB91'],
            [42, 104, 10, '#81C784'],
            [196, 152, 13, '#FFE082'],
            [34, 174, 14, '#FFCC80'],
            [86, 224, 11, '#A5D6A7'],
            [168, 228, 12, '#FFB783'],
            [48, 242, 9, '#FFAB91'],
            [202, 244, 8, '#81C784'],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} fillOpacity={0.7} />
          ))}
        </g>
      )
    case 'bg-tet':
      return (
        <g data-item={id}>
          <rect x={8} y={8} width={224} height={264} rx={28} fill="#FFE4CC" />
          {/* Đèn lồng đỏ góc trên */}
          <line x1={44} y1={8} x2={44} y2={24} stroke="#944A00" strokeWidth={2} />
          <ellipse cx={44} cy={38} rx={14} ry={16} fill="#D32F2F" stroke="#FBC02D" strokeWidth={2} />
          <rect x={38} y={21} width={12} height={4} rx={1.5} fill="#FBC02D" />
          <rect x={38} y={52} width={12} height={4} rx={1.5} fill="#FBC02D" />
          <line x1={44} y1={56} x2={44} y2={66} stroke="#FBC02D" strokeWidth={2} />

          <line x1={196} y1={8} x2={196} y2={24} stroke="#944A00" strokeWidth={2} />
          <ellipse cx={196} cy={38} rx={14} ry={16} fill="#D32F2F" stroke="#FBC02D" strokeWidth={2} />
          <rect x={190} y={21} width={12} height={4} rx={1.5} fill="#FBC02D" />
          <rect x={190} y={52} width={12} height={4} rx={1.5} fill="#FBC02D" />
          <line x1={196} y1={56} x2={196} y2={66} stroke="#FBC02D" strokeWidth={2} />

          {/* Tia pháo hoa vàng */}
          {[
            [120, 34],
            [176, 102],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx} ${cy})`} stroke="#F59E0B" strokeWidth={2} strokeLinecap="round">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <line key={a} x1={0} y1={-4} x2={0} y2={-11} transform={`rotate(${a})`} />
              ))}
            </g>
          ))}

          {/* Cánh hoa đào hồng phớt */}
          {[
            [36, 128],
            [198, 168],
            [46, 226],
            [184, 238],
            [86, 68],
          ].map(([x, y], idx) => (
            <ellipse key={idx} cx={x} cy={y} rx={5.5} ry={3.2} fill="#F48FB1" transform={`rotate(${idx * 35} ${x} ${y})`} />
          ))}
        </g>
      )
    case 'bg-christmas':
      return (
        <g data-item={id}>
          <rect x={8} y={8} width={224} height={264} rx={28} fill="#1E3A5F" />
          {/* Dây sao vàng */}
          <path d="M12,32 Q120,56 228,32" fill="none" stroke="#93C5FD" strokeWidth={1.6} strokeOpacity={0.7} />
          {[36, 78, 120, 162, 204].map((x, idx) => (
            <circle key={idx} cx={x} cy={idx === 2 ? 44 : idx === 1 || idx === 3 ? 40 : 35} r={4.5} fill="#FDE047" />
          ))}
          {/* Bông tuyết trắng */}
          {[
            [44, 86, 3.5],
            [194, 94, 4],
            [34, 152, 3],
            [202, 162, 3.5],
            [68, 124, 2.5],
            [172, 134, 2.5],
          ].map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill="#FFFFFF" fillOpacity={0.85} />
          ))}
          {/* Nền tuyết mềm dưới chân */}
          <path d="M8,242 Q64,226 120,238 Q176,250 232,234 L232,256 Q232,272 216,272 L24,272 Q8,272 8,256 Z" fill="#F0F9FF" />
        </g>
      )
    case 'fence-wood':
      return (
        <g data-item={id}>
          <rect x={54} y={214} width={132} height={7} rx={3} fill="#A6744F" stroke="#6B4329" strokeWidth={2} />
          <rect x={54} y={228} width={132} height={7} rx={3} fill="#A6744F" stroke="#6B4329" strokeWidth={2} />
          {[62, 86, 110, 134, 158].map((x) => (
            <path
              key={x}
              d={`M${x},242 L${x},208 L${x + 8},200 L${x + 16},208 L${x + 16},242 Z`}
              fill="#C68B59"
              stroke="#6B4329"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
          ))}
        </g>
      )
    case 'fence-white':
      return (
        <g data-item={id}>
          <rect x={54} y={215} width={132} height={6} rx={3} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.8} />
          <rect x={54} y={229} width={132} height={6} rx={3} fill="#E2E8F0" stroke="#94A3B8" strokeWidth={1.8} />
          {[62, 86, 110, 134, 158].map((x) => (
            <path
              key={x}
              d={`M${x},242 L${x},209 Q${x + 8},199 ${x + 16},209 L${x + 16},242 Z`}
              fill="#FFFFFF"
              stroke="#94A3B8"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          ))}
        </g>
      )
    case 'fence-bamboo':
      return (
        <g data-item={id}>
          <rect x={54} y={214} width={132} height={6} rx={3} fill="#8BC34A" stroke="#33691E" strokeWidth={1.8} />
          <rect x={54} y={228} width={132} height={6} rx={3} fill="#8BC34A" stroke="#33691E" strokeWidth={1.8} />
          {[62, 86, 110, 134, 158].map((x) => (
            <g key={x}>
              <rect x={x + 2} y={202} width={12} height={40} rx={4} fill="#7CB342" stroke="#33691E" strokeWidth={2} />
              <line x1={x + 2} y1={217} x2={x + 14} y2={217} stroke="#33691E" strokeWidth={1.6} />
              <line x1={x + 2} y1={231} x2={x + 14} y2={231} stroke="#33691E" strokeWidth={1.6} />
            </g>
          ))}
        </g>
      )
    case 'scarf-red':
      return (
        <g data-item={id} strokeLinejoin="round" strokeLinecap="round">
          {/* Tà ngắn phía sau */}
          <path
            d="M124,193 C122,204 120,213 121,219 C125,221 129,220 131,218 C131,210 132,201 134,193 Z"
            fill="#C93B34"
            stroke="#7F1D1D"
            strokeWidth={1.5}
          />
          {/* Tà dài rủ cong mềm */}
          <path
            d="M130,192 C137,202 141,213 139,224 C135,226 130,225 127,223 C129,213 127,202 124,193 Z"
            fill="#E5534B"
            stroke="#7F1D1D"
            strokeWidth={1.6}
          />
          {/* Tua rua mềm */}
          <path
            d="M129,224 L128,228 M133,225 L133,229 M137,225 L138,228"
            stroke="#FFCDD2"
            strokeWidth={1.5}
          />
          {/* Vòng khăn uốn cong ôm cổ */}
          <path
            d="M95,186 Q120,195 144,186 C147,186 147,194 143,195 Q120,204 96,195 C92,194 92,186 95,186 Z"
            fill="#E5534B"
            stroke="#7F1D1D"
            strokeWidth={1.6}
          />
          {/* Nút thắt bo tròn mềm bên phải */}
          <path
            d="M126,188 C131,186 137,188 138,193 C138,197 132,199 127,197 C124,195 123,190 126,188 Z"
            fill="#C93B34"
            stroke="#7F1D1D"
            strokeWidth={1.5}
          />
          {/* Đường chỉ đứt nét cong + nhấn sáng */}
          <path
            d="M101,191 Q114,196 125,193"
            fill="none"
            stroke="#FFCDD2"
            strokeWidth={1.7}
            strokeDasharray="3.5 3"
          />
          <path
            d="M99,188 Q118,195 140,188"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1.4}
            opacity={0.35}
          />
        </g>
      )
    case 'scarf-plaid':
      return (
        <g data-item={id} strokeLinejoin="round" strokeLinecap="round">
          {/* Tà ngắn phía sau */}
          <path
            d="M124,193 C122,204 120,213 121,219 C125,221 129,220 131,218 C131,210 132,201 134,193 Z"
            fill="#B58D6F"
            stroke="#4E342E"
            strokeWidth={1.5}
          />
          {/* Tà dài rủ cong mềm */}
          <path
            d="M130,192 C137,202 141,213 139,224 C135,226 130,225 127,223 C129,213 127,202 124,193 Z"
            fill="#E6D7C7"
            stroke="#4E342E"
            strokeWidth={1.6}
          />
          {/* Sọc caro mềm trên tà */}
          <path
            d="M132,198 Q135,210 133,223 M129,211 Q134,213 139,211"
            fill="none"
            stroke="#B58D6F"
            strokeWidth={1.5}
          />
          {/* Tua rua kem */}
          <path
            d="M129,224 L128,228 M133,225 L133,229 M137,225 L138,228"
            stroke="#FFF8EC"
            strokeWidth={1.5}
          />
          {/* Vòng khăn uốn cong ôm cổ */}
          <path
            d="M95,186 Q120,195 144,186 C147,186 147,194 143,195 Q120,204 96,195 C92,194 92,186 95,186 Z"
            fill="#E6D7C7"
            stroke="#4E342E"
            strokeWidth={1.6}
          />
          {/* Sọc caro uốn cong theo vòng khăn */}
          <path
            d="M104,189 Q105,194 104,197 M114,191 Q115,196 114,199 M124,190 Q125,195 124,198"
            fill="none"
            stroke="#B58D6F"
            strokeWidth={1.6}
          />
          <path
            d="M98,191 Q119,199 141,191"
            fill="none"
            stroke="#8D6E63"
            strokeWidth={1.4}
          />
          {/* Nút thắt bo tròn mềm */}
          <path
            d="M126,188 C131,186 137,188 138,193 C138,197 132,199 127,197 C124,195 123,190 126,188 Z"
            fill="#B58D6F"
            stroke="#4E342E"
            strokeWidth={1.5}
          />
          <path
            d="M99,188 Q118,195 140,188"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1.4}
            opacity={0.35}
          />
        </g>
      )
    case 'scarf-knit':
      return (
        <g data-item={id} strokeLinejoin="round" strokeLinecap="round">
          {/* Tà ngắn phía sau */}
          <path
            d="M124,193 C122,204 120,213 121,219 C125,221 129,220 131,218 C131,210 132,201 134,193 Z"
            fill="#689F38"
            stroke="#1B5E20"
            strokeWidth={1.5}
          />
          {/* Tà dài rủ cong mềm */}
          <path
            d="M130,192 C137,202 141,213 139,224 C135,226 130,225 127,223 C129,213 127,202 124,193 Z"
            fill="#9CCC65"
            stroke="#1B5E20"
            strokeWidth={1.6}
          />
          {/* Tua rua xanh nhạt */}
          <path
            d="M129,224 L128,228 M133,225 L133,229 M137,225 L138,228"
            stroke="#DCEDC8"
            strokeWidth={1.5}
          />
          {/* Vòng khăn uốn cong ôm cổ */}
          <path
            d="M95,186 Q120,195 144,186 C147,186 147,194 143,195 Q120,204 96,195 C92,194 92,186 95,186 Z"
            fill="#9CCC65"
            stroke="#1B5E20"
            strokeWidth={1.6}
          />
          {/* Sóng len uốn lượn mềm */}
          <path
            d="M100,191 Q105,195 110,192 Q115,196 120,193 Q125,196 129,192"
            fill="none"
            stroke="#DCEDC8"
            strokeWidth={1.7}
          />
          {/* Nút thắt bo tròn mềm */}
          <path
            d="M126,188 C131,186 137,188 138,193 C138,197 132,199 127,197 C124,195 123,190 126,188 Z"
            fill="#689F38"
            stroke="#1B5E20"
            strokeWidth={1.5}
          />
          <path
            d="M99,188 Q118,195 140,188"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1.4}
            opacity={0.35}
          />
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
    case 'flower-banglang':
      return (
        <g data-item={id}>
          {FLOWER_SPOTS.map(([x, y]) => (
            <Blossom key={`${x}-${y}`} x={x} y={y} petal="#9C6ADE" center="#FDE047" />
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
  fence: '44 194 152 54',
  scarf: '86 176 70 58',
  flower: '38 36 166 76',
}

export type ShadeMood = 'auto' | 'bare' | 'sad' | 'happy'
type ResolvedMood = Exclude<ShadeMood, 'auto'>

const MOOD_IMAGES: Record<ResolvedMood, string> = {
  bare: shadeBaseImg,
  sad: shadeSadImg,
  happy: shadeHappyImg,
}

function resolveMood(leaves: number, mood: ShadeMood): ResolvedMood {
  if (mood !== 'auto') return mood
  if (leaves <= 0) return 'bare'
  if (leaves <= 5) return 'sad'
  return 'happy'
}

type Props = {
  leaves: number
  equipped: Partial<Record<Slot, string>>
  mood?: ShadeMood
  className?: string
}

export function Shade({ leaves, equipped, mood = 'auto', className }: Props) {
  const shown = visibleLeaves(leaves)
  const extra = overflowLeaves(leaves)
  const resolvedMood = resolveMood(leaves, mood)
  return (
    <svg
      viewBox="0 0 240 280"
      role="img"
      aria-label={`SHADE có ${leaves} lá`}
      data-mood={resolvedMood}
      className={className}
    >
      {equipped.background && <ItemArt id={equipped.background} />}

      {/* Bóng đổ dưới chân */}
      <ellipse
        cx={120}
        cy={232}
        rx={54}
        ry={7}
        fill="#944A00"
        opacity={0.14}
      />

      {/* Mascot SHADE */}
      <image
        href={MOOD_IMAGES[resolvedMood]}
        x={10}
        y={40}
        width={220}
        height={190}
        preserveAspectRatio="xMidYMid meet"
      />

      {LEAF_SLOTS.slice(0, shown).map(([x, y, a], i) => (
        <Leaf key={i} x={x} y={y} angle={a} index={i} />
      ))}

      {equipped.flower && <ItemArt id={equipped.flower} />}
      {equipped.scarf && <ItemArt id={equipped.scarf} />}
      {equipped.fence && <ItemArt id={equipped.fence} />}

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
