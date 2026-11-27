import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import Icon from './Icons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from './Motion.jsx'

export default function Services() {
  const { t } = useLanguage()
  const { navigate } = useRouter()

  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
              {t.services.title}
            </h2>
          </div>
          <p className="max-w-[340px] text-[15px] font-medium leading-[1.6] text-ink-soft">
            {t.services.subtitle}
          </p>
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4" stagger={0.055}>
          {t.services.items.map((s) => (
            <StaggerItem key={s.icon}>
              <motion.a
                href="#download"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('#download')
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-white p-5 transition-colors duration-200 hover:border-brand/35 hover:shadow-[0_22px_45px_-24px_rgba(206,25,32,0.28)] sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-tint-subtle text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-ink-soft transition-colors group-hover:bg-brand-tint-subtle group-hover:text-brand">
                      {s.rate}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-extrabold text-ink">{s.label}</h3>
                  <p className="mt-1 text-[13px] font-medium text-ink-soft">{s.note}</p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-[12px] font-bold text-brand opacity-0 transition-all duration-200 group-hover:opacity-100">
                  <span>{t.services.bookCta}</span>
                  <Icon name="arrow" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {t.services.extraTrades.map((trade, idx) => (
            <span
              key={idx}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold ${
                idx === t.services.extraTrades.length - 1
                  ? 'bg-brand-tint-subtle font-bold text-brand'
                  : 'border border-line bg-muted/70 text-ink-soft'
              }`}
            >
              {trade}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
