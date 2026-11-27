import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon, { Star } from './Icons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from './Motion.jsx'

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="border-y border-line bg-muted py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
              {t.reviews.eyebrow}
            </p>
            <h2 className="mt-3 max-w-[520px] text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
              {t.reviews.title}
            </h2>
          </div>
          <div className="inline-flex items-center gap-3 self-start rounded-full border border-line bg-white px-4 py-2.5 shadow-xs sm:self-auto">
            <div className="flex gap-0.5 text-gold">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4.5 w-4.5" />
              ))}
            </div>
            <p className="text-[14px] font-bold text-ink">
              {t.reviews.summaryRating}{' '}
              <span className="font-medium text-ink-soft">· {t.reviews.summarySub}</span>
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.09}>
          {t.reviews.items.map((r) => (
            <StaggerItem key={r.initials}>
              <motion.figure
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-[0_8px_24px_-18px_rgba(20,20,20,0.16)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgba(20,20,20,0.22)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-0.5 text-gold">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-4 w-4" />
                    ))}
                  </div>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-ink-soft">
                    {r.service}
                  </span>
                </div>

                <blockquote className="mt-5 flex-1 text-[15.5px] font-medium leading-[1.68] text-ink">
                  “{r.quote}”
                </blockquote>

                <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint text-[13px] font-extrabold text-brand">
                      {r.initials}
                    </span>
                    <span>
                      <span className="block text-[14.5px] font-extrabold text-ink">{r.name}</span>
                      <span className="block text-[12.5px] font-medium text-ink-soft">{r.city}</span>
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#17A34A]">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                    {t.reviews.verifiedLabel}
                  </span>
                </figcaption>
              </motion.figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
