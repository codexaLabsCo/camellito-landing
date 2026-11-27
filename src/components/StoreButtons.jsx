import Icon from './Icons.jsx'

const base =
  'group inline-flex items-center gap-3 rounded-2xl px-5 h-[58px] transition-transform duration-200 hover:-translate-y-0.5'

function Label({ top, bottom, tone }) {
  return (
    <span className="flex flex-col items-start leading-none">
      <span className={`text-[11px] font-medium ${tone === 'light' ? 'text-white/70' : 'text-ink-soft'}`}>
        {top}
      </span>
      <span className={`text-[16px] font-bold ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        {bottom}
      </span>
    </span>
  )
}

export default function StoreButtons({ variant = 'dark', className = '' }) {
  const dark = variant === 'dark'
  const style = dark
    ? 'bg-ink text-white shadow-[0_8px_24px_rgba(20,20,20,0.18)]'
    : 'bg-white text-ink ring-1 ring-white/30 shadow-[0_8px_24px_rgba(0,0,0,0.16)]'
  const tone = dark ? 'light' : 'dark'

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href="#ios" className={`${base} ${style}`} aria-label="Download on the App Store">
        <Icon name="phone" className={`w-6 h-6 ${dark ? 'text-white' : 'text-ink'}`} strokeWidth={1.6} />
        <Label top="Download for" bottom="iPhone" tone={tone} />
      </a>
      <a href="#android" className={`${base} ${style}`} aria-label="Get it on Google Play">
        <Icon name="play" className={`w-5 h-5 ${dark ? 'text-white' : 'text-ink'}`} strokeWidth={1.6} />
        <Label top="Download for" bottom="Android" tone={tone} />
      </a>
    </div>
  )
}
