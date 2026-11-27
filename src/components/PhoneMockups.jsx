import Icon, { Star } from './Icons.jsx'

function Phone({ children, className = '', width = 300 }) {
  return (
    <div
      className={`rounded-[42px] bg-ink p-[10px] shadow-[0_32px_70px_-20px_rgba(20,20,20,0.45)] ${className}`}
      style={{ width }}
    >
      <div className="relative overflow-hidden rounded-[33px] bg-white">
        <div className="absolute left-1/2 top-[9px] h-[22px] w-[82px] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  )
}

function Chip({ icon, label }) {
  return (
    <div className="flex w-[62px] flex-col items-center gap-1.5">
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-muted text-brand">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <span className="text-[9px] font-semibold text-ink-soft">{label}</span>
    </div>
  )
}

function TechCard({ name, trade, rating, price, initials }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[13px] font-extrabold text-brand">
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[12px] font-extrabold text-ink">{name}</p>
          <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full text-white" style={{ background: '#17A34A' }}>
            <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.5} />
          </span>
        </div>
        <p className="truncate text-[10px] font-medium text-ink-soft">{trade}</p>
        <div className="mt-1 flex items-center gap-1 text-gold">
          <Star className="h-2.5 w-2.5" />
          <span className="text-[10px] font-bold text-ink">{rating}</span>
          <span className="text-[10px] font-medium text-ink-soft">(128)</span>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[12px] font-extrabold text-ink">{price}</p>
        <p className="text-[9px] font-medium text-ink-soft">per hour</p>
      </div>
    </div>
  )
}

export function HomePhone({ className = '' }) {
  return (
    <Phone className={className} width={300}>
      <div className="px-4 pb-5 pt-[44px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-soft">Location</p>
            <div className="mt-0.5 flex items-center gap-1 text-brand">
              <Icon name="pin" className="h-3.5 w-3.5" />
              <span className="text-[12px] font-extrabold text-ink">Quito, Ecuador</span>
              <Icon name="chevron" className="h-3 w-3 text-ink-soft" />
            </div>
          </div>
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-muted">
            <Icon name="bell" className="h-4 w-4 text-ink" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-brand" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-muted px-3 py-3">
          <Icon name="search" className="h-4 w-4 text-ink-soft" />
          <span className="text-[11px] font-medium text-ink-soft">What do you need fixed?</span>
        </div>

        <div className="mt-5 flex justify-between">
          <Chip icon="wrench" label="Plumbing" />
          <Chip icon="bolt" label="Electrical" />
          <Chip icon="appliance" label="Appliance" />
          <Chip icon="snow" label="Cooling" />
        </div>

        <div className="mt-5 flex items-baseline justify-between">
          <p className="text-[13px] font-extrabold text-ink">Verified technicians</p>
          <span className="text-[10px] font-bold text-brand">See all</span>
        </div>

        <div className="mt-2.5 space-y-2.5">
          <TechCard initials="JM" name="Jorge Mora" trade="Plumbing · 6 years" rating="4.9" price="$18" />
          <TechCard initials="AC" name="Ana Cevallos" trade="Electrical · 4 years" rating="4.8" price="$22" />
          <TechCard initials="LP" name="Luis Paredes" trade="Appliances · 9 years" rating="5.0" price="$20" />
        </div>
      </div>
    </Phone>
  )
}

export function BookingPhone({ className = '' }) {
  return (
    <Phone className={className} width={252}>
      <div className="px-3.5 pb-4 pt-[40px]">
        <p className="text-[12px] font-extrabold text-ink">Review and pay</p>

        <div className="mt-3 rounded-2xl border border-line p-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-tint text-brand">
              <Icon name="wrench" className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-ink">Leak repair</p>
              <p className="text-[9px] font-medium text-ink-soft">Jorge Mora · 4.9</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1.5 text-[9px] font-semibold text-ink">
              <Icon name="clock" className="h-3 w-3" /> Today 15:30
            </span>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1.5 text-[9px] font-semibold text-ink">
              2 hours
            </span>
          </div>
        </div>

        <div className="mt-3 space-y-2 rounded-2xl bg-muted p-3">
          <div className="flex justify-between text-[10px] font-medium text-ink-soft">
            <span>Service 2 h</span>
            <span className="font-bold text-ink">$36.00</span>
          </div>
          <div className="flex justify-between text-[10px] font-medium text-ink-soft">
            <span>Platform fee</span>
            <span className="font-bold text-ink">$3.60</span>
          </div>
          <div className="h-px bg-line" />
          <div className="flex justify-between text-[12px] font-extrabold text-ink">
            <span>Total</span>
            <span>$39.60</span>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-line p-2.5">
          <Icon name="card" className="h-4 w-4 text-ink" />
          <span className="text-[10px] font-bold text-ink">PayPhone</span>
          <span className="ml-auto text-[9px] font-semibold text-gold-text">Secure</span>
        </div>

        <button className="mt-3 h-10 w-full rounded-2xl bg-brand text-[12px] font-bold text-white">
          Pay $39.60
        </button>
        <p className="mt-2 text-center text-[8px] font-medium text-ink-soft">
          Money is released after the job is marked done
        </p>
      </div>
    </Phone>
  )
}
