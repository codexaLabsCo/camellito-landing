const paths = {
  wrench: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94L14.7 6.3z',
  bolt: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  appliance: 'M5 3h14v18H5zM5 10h14M9 6.5v1M9 14v3',
  snow: 'M12 2.5v19M4.1 7.25l15.8 9.5M19.9 7.25l-15.8 9.5M12 6.6l2.4-2.4M12 6.6 9.6 4.2M12 17.4l2.4 2.4M12 17.4l-2.4 2.4',
  hammer: 'M3.5 16.5 16.5 3.5l4 4-13 13zM7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2',
  brush: 'M3.5 4h13v5.5h-13zM16.5 6.75H20v4.75h-6.5v2.25M13.5 13.75h-1.75v7.25h3.5v-7.25z',
  sparkle: 'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9zM19 16l.8 2 2 .8-2 .8L19 22l-.8-2.4-2-.8 2-.8z',
  key: 'M5 10.5h14v10.5H5zM8.5 10.5v-3a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 11.5l2 2 4-4',
  card: 'M3 6h18v12H3zM3 10.5h18M6.5 14.5h4',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z',
  pinDot: 'M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.5-4.5',
  check: 'm4.5 12.5 5 5 10-11',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3.5 2',
  arrow: 'M4 12h15M13 5l7 7-7 7',
  chevron: 'm6 9.5 6 6 6-6',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  user: 'M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  phone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10.5 19h3',
  play: 'M7 3.5v17l14-8.5z',
}

export default function Icon({ name, className = 'w-6 h-6', strokeWidth = 1.75 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d={paths[name]}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {name === 'pin' && (
        <path d={paths.pinDot} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

export function Star({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.68l-5.9 3.09 1.13-6.57L2.45 9.54l6.6-.96z" />
    </svg>
  )
}

export function Logo({ className = 'h-8' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-full w-auto" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#CE1920" />
        <path
          d="M10 20.5c0-4.1 2.4-7.5 6-7.5 1.7 0 3 .7 3.9 1.8"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="21.5" cy="11.5" r="2.5" fill="#DF931C" />
      </svg>
      <span className="text-[20px] font-extrabold tracking-tight text-ink">
        camellito
      </span>
    </div>
  )
}
