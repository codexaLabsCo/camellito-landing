import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icons.jsx'
import { EASE, Reveal } from './Motion.jsx'

function FeatureShowcase({ activeId, showcase }) {
  if (activeId === 'verify') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">
            {showcase.verifyTitle}
          </span>
          <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
            {showcase.verifyBadge}
          </span>
        </div>
        <div className="space-y-2">
          {showcase.verifyItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-2xl border border-line bg-muted/60 px-3.5 py-2.5"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#17A34A] text-white">
                <Icon name="check" className="h-3 w-3" strokeWidth={3} />
              </span>
              <span className="text-[13px] font-semibold text-ink">{item}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (activeId === 'escrow') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">
            {showcase.escrowTitle}
          </span>
          <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-bold text-gold-text">
            {showcase.escrowBadge}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {showcase.escrowStages.map((stage) => (
            <div
              key={stage.step}
              className={`rounded-2xl border p-3 ${
                stage.active ? 'border-brand/30 bg-brand-tint-subtle/60' : 'border-line bg-muted/60'
              }`}
            >
              <p className="text-[11.5px] font-extrabold text-ink">{stage.step}</p>
              <p className="mt-0.5 text-[10.5px] font-medium text-ink-soft">{stage.sub}</p>
            </div>
          ))}
        </div>
        <p className="text-[12px] font-medium text-ink-soft">
          {showcase.escrowNotePrefix} <strong className="text-ink">{showcase.escrowNoteBold}</strong>.
        </p>
      </div>
    )
  }

  if (activeId === 'map') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">
            {showcase.mapTitle}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#17A34A]" />
            {showcase.mapBadge}
          </span>
        </div>
        <div className="relative h-[126px] overflow-hidden rounded-2xl border border-line bg-muted">
          <div className="bg-dot-grid absolute inset-0 opacity-70" />
          <svg viewBox="0 0 320 120" className="relative h-full w-full" aria-hidden="true">
            <path
              d="M36 92 C 95 92, 115 34, 175 44 C 225 52, 240 28, 282 32"
              fill="none"
              stroke="#E8E9EC"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <motion.path
              d="M36 92 C 95 92, 115 34, 175 44 C 225 52, 240 28, 282 32"
              fill="none"
              stroke="#CE1920"
              strokeWidth="4"
              strokeDasharray="6 6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            <circle cx="36" cy="92" r="9" fill="#CE1920" />
            <circle cx="36" cy="92" r="4" fill="#FFFFFF" />
            <circle cx="282" cy="32" r="9" fill="#141414" />
            <circle cx="282" cy="32" r="3.5" fill="#DF931C" />
          </svg>
          <span className="absolute bottom-2.5 left-3 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-ink shadow-sm ring-1 ring-line">
            {showcase.mapTech}
          </span>
          <span className="absolute right-3 top-2.5 rounded-full bg-ink px-2.5 py-1 text-[10.5px] font-bold text-white shadow-sm">
            {showcase.mapHome}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-ink-soft">
          {showcase.chatTitle}
        </span>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-bold text-ink-soft">
          {showcase.chatBadge}
        </span>
      </div>
      <div className="space-y-2 rounded-2xl border border-line bg-muted/50 p-3">
        <div className="max-w-[82%] rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-[12px] font-medium text-ink ring-1 ring-line">
          {showcase.chatMsg1}
        </div>
        <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-brand px-3.5 py-2 text-[12px] font-medium text-white">
          {showcase.chatMsg2}
        </div>
      </div>
    </div>
  )
}

export default function WhyCamellito() {
  const { lang, t } = useLanguage()
  const [active, setActive] = useState('map')

  return (
    <section id="why" className="border-y border-line bg-muted py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,450px)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
              {t.why.eyebrow}
            </p>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
              {t.why.title}
            </h2>
            <p className="mt-4 text-[16px] font-medium leading-[1.65] text-ink-soft">
              {t.why.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-7">
            <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_18px_45px_-28px_rgba(20,20,20,0.22)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active}-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <FeatureShowcase activeId={active} showcase={t.why.showcase} />
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {t.why.features.map((f, idx) => {
            const isSelected = active === f.id
            return (
              <Reveal key={f.id} delay={idx * 0.06}>
                <motion.button
                  type="button"
                  onClick={() => setActive(f.id)}
                  onMouseEnter={() => setActive(f.id)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className={`flex h-full w-full flex-col items-start rounded-3xl border p-7 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-brand/45 bg-white shadow-[0_22px_50px_-24px_rgba(206,25,32,0.22)] ring-1 ring-brand/15'
                      : 'border-line bg-white hover:border-ink/20'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                        isSelected ? 'bg-brand text-white' : 'bg-gold-soft text-gold-text'
                      }`}
                    >
                      <Icon name={f.icon} className="h-6 w-6" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        isSelected
                          ? 'bg-brand-tint-subtle text-brand'
                          : 'bg-muted text-ink-soft'
                      }`}
                    >
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-extrabold leading-snug text-ink">{f.title}</h3>
                  <p className="mt-2.5 text-[15px] font-medium leading-[1.6] text-ink-soft">{f.body}</p>
                </motion.button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
