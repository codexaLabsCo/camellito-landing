import camellitoLogo from '../assets/camellito-logo.png'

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
  camera: 'M4 7h3l2-2.5h6L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  lock: 'M5 11h14v9H5zM8 11V7a4 4 0 0 1 8 0v4',
  navigation: 'M3 11l19-9-9 19-2-8-8-2z',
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

export function AppleMark({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  )
}

export function PlayMark({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3.6 2.3A1.6 1.6 0 0 0 3 3.6v16.8c0 .53.22.97.6 1.3l.1.08 9.4-9.4v-.22L3.7 2.22l-.1.08z" fill="#32BBFF" />
      <path d="m16.2 15.5-3.1-3.13v-.22l3.13-3.13.07.04 3.7 2.1c1.06.6 1.06 1.58 0 2.18l-3.7 2.1-.1.06z" fill="#FFBE00" />
      <path d="M16.3 15.44 13.1 12.24 3.6 21.72c.35.37.94.42 1.6.05l11.1-6.33z" fill="#FF3A44" />
      <path d="M16.3 8.56 5.2 2.23c-.66-.37-1.25-.32-1.6.05l9.5 9.48 3.2-3.2z" fill="#00F076" />
    </svg>
  )
}

export function Logo({ className = 'h-9' }) {
  return (
    <img
      src={camellitoLogo}
      alt="Camellito — Work and Enjoy"
      draggable={false}
      className={`${className} w-auto select-none object-contain`}
    />
  )
}
