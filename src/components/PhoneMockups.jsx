import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon, { Star } from './Icons.jsx'
import { EASE } from './Motion.jsx'

function Phone({ children, className = '', width = 300 }) {
  return (
    <div
      className={`rounded-[44px] bg-ink p-[10px] ring-1 ring-black/15 shadow-[0_38px_80px_-22px_rgba(20,20,20,0.48)] ${className}`}
      style={{ width }}
    >
      <div className="relative overflow-hidden rounded-[35px] bg-white ring-1 ring-black/5">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-[11px]">
          <span className="text-[10px] font-bold tracking-tight text-ink">9:41</span>
          <div className="absolute left-1/2 top-[9px] h-[21px] w-[82px] -translate-x-1/2 rounded-full bg-ink">
            <span className="absolute right-2.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#1e293b] ring-1 ring-white/10" />
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-[2px] border border-ink/70 p-[1px]">
              <span className="block h-full w-full rounded-[1px] bg-ink" />
            </span>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

function TechCard({ name, trade, rating, reviews, price, initials, perHour }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-white p-2.5 shadow-[0_4px_14px_-8px_rgba(20,20,20,0.12)] transition-colors hover:border-brand/30">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[12px] font-extrabold text-brand">
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[11.5px] font-extrabold text-ink">{name}</p>
          <span
            className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white"
            style={{ background: '#17A34A' }}
          >
            <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.5} />
          </span>
        </div>
        <p className="truncate text-[9.5px] font-medium text-ink-soft">{trade}</p>
        <div className="mt-0.5 flex items-center gap-1 text-gold">
          <Star className="h-2.5 w-2.5" />
          <span className="text-[9.5px] font-bold text-ink">{rating}</span>
          <span className="text-[9.5px] font-medium text-ink-soft">({reviews})</span>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[11.5px] font-extrabold text-ink">{price}</p>
        <p className="text-[8.5px] font-medium text-ink-soft">{perHour}</p>
      </div>
    </div>
  )
}

export function HomePhone({ className = '' }) {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState('plumbing')
  const activeCat = t.phones.categories.find((c) => c.id === activeId) ?? t.phones.categories[0]

  return (
    <Phone className={className} width={300}>
      <div className="px-4 pb-5 pt-[44px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8.5px] font-bold uppercase tracking-[0.12em] text-ink-soft">
              {t.phones.locationLabel}
            </p>
            <div className="mt-0.5 flex items-center gap-1 text-brand">
              <Icon name="pin" className="h-3.5 w-3.5" />
              <span className="text-[12px] font-extrabold text-ink">{t.phones.locationCity}</span>
              <Icon name="chevron" className="h-3 w-3 text-ink-soft" />
            </div>
          </div>
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-muted">
            <Icon name="bell" className="h-4 w-4 text-ink" />
            <span className="absolute right-2 top-2 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-2 rounded-2xl bg-muted px-3 py-2.5 ring-1 ring-line/60">
          <Icon name="search" className="h-3.5 w-3.5 text-ink-soft" />
          <span className="truncate text-[10.5px] font-medium text-ink-soft">
            {t.phones.searchPlaceholder.replace('{category}', activeCat.label.toLowerCase())}
          </span>
        </div>

        <div className="mt-4 flex justify-between gap-1" role="tablist" aria-label="Preview service category">
          {t.phones.categories.map((cat) => {
            const isActive = cat.id === activeId
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className="group relative flex w-[62px] flex-col items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <div
                  className={`relative flex h-[48px] w-[48px] items-center justify-center rounded-2xl transition-colors duration-200 ${
                    isActive ? 'text-white' : 'bg-muted text-brand group-hover:bg-brand-tint-subtle'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="phone-cat-active"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-brand shadow-[0_8px_18px_-6px_rgba(206,25,32,0.65)]"
                    />
                  )}
                  <Icon name={cat.icon} className="relative z-10 h-5 w-5" />
                </div>
                <span
                  className={`text-[9px] font-bold transition-colors ${
                    isActive ? 'text-brand' : 'text-ink-soft'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 flex items-baseline justify-between">
          <p className="text-[12.5px] font-extrabold text-ink">
            {t.phones.verifiedPrefix} · {activeCat.label}
          </p>
          <span className="text-[9.5px] font-bold text-brand">{t.phones.tapFilter}</span>
        </div>

        <div className="mt-2.5 min-h-[214px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCat.id}-${t.phones.perHour}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="space-y-2"
            >
              {activeCat.techs.map((tech) => (
                <TechCard key={tech.name} {...tech} perHour={t.phones.perHour} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Phone>
  )
}

export function BookingPhone({ className = '' }) {
  const { t } = useLanguage()
  const [paid, setPaid] = useState(false)

  return (
    <Phone className={className} width={254}>
      <div className="px-3.5 pb-4 pt-[42px]">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-extrabold text-ink">{t.phones.reviewAndPay}</p>
          <span className="rounded-full bg-gold-soft px-2 py-0.5 text-[8.5px] font-extrabold text-gold-text">
            {t.phones.escrowBadge}
          </span>
        </div>

        <div className="mt-3 rounded-2xl border border-line p-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-tint text-brand">
              <Icon name="wrench" className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold text-ink">{t.phones.jobTitle}</p>
              <p className="text-[9px] font-medium text-ink-soft">{t.phones.jobSub}</p>
            </div>
          </div>
          <div className="mt-2.5 flex gap-1.5">
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[8.5px] font-semibold text-ink">
              <Icon name="clock" className="h-2.5 w-2.5 text-brand" /> {t.phones.todayTime}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[8.5px] font-semibold text-ink">
              {t.phones.duration}
            </span>
          </div>
        </div>

        <div className="mt-2.5 space-y-1.5 rounded-2xl bg-muted p-3">
          <div className="flex justify-between text-[9.5px] font-medium text-ink-soft">
            <span>{t.phones.serviceLine}</span>
            <span className="font-bold text-ink">$36.00</span>
          </div>
          <div className="flex justify-between text-[9.5px] font-medium text-ink-soft">
            <span>{t.phones.platformFee}</span>
            <span className="font-bold text-ink">$3.60</span>
          </div>
          <div className="h-px bg-line" />
          <div className="flex justify-between text-[11.5px] font-extrabold text-ink">
            <span>{t.phones.total}</span>
            <span>$39.60</span>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-2 rounded-2xl border border-line p-2.5">
          <Icon name="card" className="h-4 w-4 text-ink" />
          <span className="text-[10px] font-bold text-ink">PayPhone</span>
          <span className="ml-auto text-[9px] font-semibold text-gold-text">{t.phones.protected}</span>
        </div>

        <motion.button
          type="button"
          onClick={() => setPaid(!paid)}
          whileTap={{ scale: 0.96 }}
          className={`mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-2xl text-[11.5px] font-bold text-white transition-colors duration-200 ${
            paid ? 'bg-[#17A34A]' : 'bg-brand hover:bg-brand-dark'
          }`}
        >
          {paid ? (
            <>
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.8} />
              <span>{t.phones.escrowHeld}</span>
            </>
          ) : (
            <span>{t.phones.payButton}</span>
          )}
        </motion.button>
        <p className="mt-2 text-center text-[8px] font-medium text-ink-soft">
          {paid ? t.phones.resetHint : t.phones.releaseHint}
        </p>
      </div>
    </Phone>
  )
}
