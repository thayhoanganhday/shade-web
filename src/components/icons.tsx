type IconProps = { className?: string }

export function LeafIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
    </svg>
  )
}

export function CoinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <circle cx={12} cy={12} r={9} fill="currentColor" fillOpacity={0.2} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10m2.5-7.5c0-1.1-1.12-2-2.5-2s-2.5.9-2.5 2 1.12 2 2.5 2 2.5.9 2.5 2-1.12 2-2.5 2-2.5-.9-2.5-2" />
    </svg>
  )
}

export function GamepadIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <rect x={2} y={6} width={20} height={12} rx={6} />
      <path strokeLinecap="round" d="M7 12h4M9 10v4" />
      <circle cx={15.5} cy={10.5} r={1} fill="currentColor" />
      <circle cx={17.5} cy={13} r={1} fill="currentColor" />
    </svg>
  )
}

export function BrushIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 00-2.82 0L8 7l9 9 1.59-1.59a2 2 0 000-2.82L17 10l4.37-4.37a2.12 2.12 0 10-3-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7" />
    </svg>
  )
}

export function BoxIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9-4 9 4v10l-9 4-9-4V7z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 4 9-4M12 11v10" />
    </svg>
  )
}

export function PotIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <rect x={4} y={5} width={16} height={4} rx={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l1.5 10h9L18 9" />
    </svg>
  )
}

export function HatIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16L12 5l9 11H3z" />
    </svg>
  )
}

export function FlowerIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <circle cx={12} cy={12} r={2.5} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4a2.5 2.5 0 012 4 2.5 2.5 0 014 2 2.5 2.5 0 01-2 4 2.5 2.5 0 010 4 2.5 2.5 0 01-4 0 2.5 2.5 0 01-4 0 2.5 2.5 0 010-4 2.5 2.5 0 01-2-4 2.5 2.5 0 014-2 2.5 2.5 0 012-4z" />
    </svg>
  )
}

export function BgIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <rect x={3} y={4} width={18} height={16} rx={3} />
      <circle cx={8.5} cy={9.5} r={1.5} fill="currentColor" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 16l-5-5L5 20" />
    </svg>
  )
}

export function CheckIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function CrossIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ChatIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
    </svg>
  )
}

export function SunIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <circle cx={12} cy={12} r={4} fill="currentColor" fillOpacity={0.25} />
      <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
    </svg>
  )
}

export function FlameIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.5 2C12.5 2 17 6.2 17 11.5C17 14.5 14.8 17 12 17C9.2 17 7 14.5 7 11.5C7 9.4 8.2 7.5 8.2 7.5C8.2 7.5 8.6 9.5 10.2 9.5C11.4 9.5 11.8 8.2 11.8 6.5C11.8 4.6 12.5 2 12.5 2Z" />
      <path d="M12 22C16.4 22 19.5 18.7 19.5 14.2C19.5 10.2 16.5 6.8 16.5 6.8C16.5 6.8 17.8 10.4 16 13.5C14.8 15.6 13.2 16.5 12 16.5C10.8 16.5 9.2 15.6 8 13.5C6.2 10.4 7.5 6.8 7.5 6.8C7.5 6.8 4.5 10.2 4.5 14.2C4.5 18.7 7.6 22 12 22Z" fillOpacity={0.35} />
    </svg>
  )
}

export function LightbulbIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6m-5 3h4M12 3a6 6 0 00-4 10.47c.66.58 1 1.38 1 2.25V16h6v-.28c0-.87.34-1.67 1-2.25A6 6 0 0012 3z" />
    </svg>
  )
}

export function ClockIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <circle cx={12} cy={12} r={9} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  )
}

export function ResetIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 103-6.7L3 8m0-5v5h5" />
    </svg>
  )
}

export function ArrowRightIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
    </svg>
  )
}

export function LandlinePhoneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 9c0-2.2 3.6-4 8-4s8 1.8 8 4v2a1.5 1.5 0 01-1.5 1.5h-2a1.5 1.5 0 01-1.5-1.5V9.8a11 11 0 00-6 0V11A1.5 1.5 0 017.5 12.5h-2A1.5 1.5 0 014 11V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12.5l-1.2 4.5A2 2 0 006.7 19.5h10.6a2 2 0 001.9-2.5L18 12.5" />
      <circle cx={12} cy={16} r={1.2} fill="currentColor" />
    </svg>
  )
}

export function MailboxIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <rect x={3} y={5} width={18} height={14} rx={2.5} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  )
}

export function FacebookIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <rect x={3} y={3} width={18} height={18} rx={5} />
      <circle cx={12} cy={12} r={4} />
      <circle cx={17.5} cy={6.5} r={1} fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TikTokIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  )
}

export function FenceIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 19V7l2-2 2 2v12M10 19V7l2-2 2 2v12M15 19V7l2-2 2 2v12" />
      <path strokeLinecap="round" d="M3 11h18M3 16h18" />
    </svg>
  )
}

export function ScarfIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} className={className}>
      <rect x={4} y={6} width={16} height={5} rx={2.5} />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 11v8l2.5-1.5L18 19v-8" />
    </svg>
  )
}
