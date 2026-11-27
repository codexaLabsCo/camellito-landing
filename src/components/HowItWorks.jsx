import { useState } from 'react'
import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon, { Star } from './Icons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from './Motion.jsx'

function StepPreview({ type, previews }) {
  if (type === 'request') {
    return (
      <div className="rounded-2xl border border-line bg-muted/70 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-ink-soft">
          <span>{previews.describeIssue}</span>
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-brand ring-1 ring-line">
            {previews.timeEstimate}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-line">
          <Icon name="wrench" className="h-4 w-4 shrink-0 text-brand" />
          <span className="truncate text-[12px] font-bold text-ink">{previews.sampleProblem}</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-semibold text-ink-soft ring-1 ring-line">
            <Icon name="camera" className="h-3 w-3 text-brand" /> {previews.photosAdded}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-1 text-[10px] font-bold text-gold-text">
            {previews.today}
          </span>
        </div>
      </div>
    )
  }

  if (type === 'choose') {
    return (
      <div className="rounded-2xl border border-line bg-muted/70 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-ink-soft">
          <span>{previews.prosNearby}</span>
          <span className="text-[10px] font-bold text-[#17A34A]">{previews.verified}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white p-2.5 ring-1 ring-line">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[11px] font-extrabold text-brand">
            JM
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="truncate text-[12px] font-extrabold text-ink">Jorge Mora</p>
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#17A34A] text-white">
                <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-semibold text-ink-soft">
              <Star className="h-2.5 w-2.5 text-gold" />
              <span className="text-ink">4.9</span> · {previews.proExp}
            </div>
          </div>
          <span className="text-[12px] font-extrabold text-ink">$18/h</span>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-line bg-muted/70 p-3.5">
      <div className="flex items-center justify-between text-[11px] font-semibold text-ink-soft">
        <span>{previews.payphoneEscrow}</span>
        <span className="inline-flex items-center gap-1 font-bold text-[#17A34A]">
          <Icon name="lock" className="h-3 w-3" /> {previews.protected}
        </span>
      </div>
      <div className="mt-2.5 rounded-xl bg-white p-2.5 ring-1 ring-line">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-semibold text-ink-soft">{previews.heldUntilDone}</span>
          <span className="font-extrabold text-ink">$39.60</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            initial={{ width: '35%' }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
            className="h-full rounded-full bg-gradient-to-r from-gold to-[#17A34A]"
          />
        </div>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const { t } = useLanguage()
  const [hoveredStep, setHoveredStep] = useState(null)

  return (
    <section id="how" className="border-b border-line bg-muted py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="max-w-[620px]">
          <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
            {t.how.eyebrow}
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
            {t.how.title}
          </h2>
        </Reveal>

        <div className="mt-12">
          <div className="mb-5 hidden gap-6 md:grid md:grid-cols-3" aria-hidden="true">
            {t.how.steps.map((s, idx) => {
              const isHighlighted = hoveredStep === idx
              return (
                <div key={s.n} className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold transition-all duration-200 ${
                      isHighlighted
                        ? 'scale-105 bg-brand text-white shadow-[0_8px_18px_-6px_rgba(206,25,32,0.65)]'
                        : 'border border-line bg-white text-ink shadow-xs'
                    }`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`text-[13px] font-bold transition-colors ${
                      isHighlighted ? 'text-brand' : 'text-ink-soft'
                    }`}
                  >
                    {s.tag}
                  </span>
                  {idx < t.how.steps.length - 1 ? (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.65, delay: 0.15 + idx * 0.15, ease: EASE }}
                      className="h-[2px] flex-1 origin-left rounded-full bg-gradient-to-r from-brand/40 via-gold/55 to-line"
                    />
                  ) : (
                    <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 text-[11px] font-bold text-[#15803D]">
                      <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                      {t.how.done}
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          <Stagger className="grid gap-6 md:grid-cols-3" stagger={0.1}>
            {t.how.steps.map((s, idx) => {
              const isHighlighted = hoveredStep === idx
              return (
                <StaggerItem key={s.n}>
                  <motion.div
                    onMouseEnter={() => setHoveredStep(idx)}
                    onMouseLeave={() => setHoveredStep(null)}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className={`flex h-full flex-col justify-between rounded-3xl border bg-white p-7 transition-all duration-300 ${
                      isHighlighted
                        ? 'border-brand/35 shadow-[0_24px_50px_-24px_rgba(206,25,32,0.22)]'
                        : 'border-line shadow-[0_8px_24px_-18px_rgba(20,20,20,0.16)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between md:hidden">
                        <span className="inline-flex h-7 items-center rounded-full bg-gold-soft px-3 text-[11.5px] font-extrabold text-gold-text">
                          {s.n} · {s.tag}
                        </span>
                      </div>
                      <h3 className="mt-4 text-[20px] font-extrabold tracking-[-0.01em] text-ink md:mt-0">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] font-medium leading-[1.6] text-ink-soft">
                        {s.body}
                      </p>
                    </div>

                    <div className="mt-6">
                      <StepPreview type={s.type} previews={t.how.previews} />
                    </div>
                  </motion.div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
