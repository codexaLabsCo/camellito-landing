import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from './Motion.jsx'

export default function ForProviders() {
  const { t } = useLanguage()

  return (
    <section id="providers" className="py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[32px] px-7 py-14 shadow-[0_30px_70px_-30px_rgba(162,20,26,0.55)] sm:px-14 lg:px-16 lg:py-20"
            style={{ background: 'linear-gradient(135deg, #CE1920 0%, #8E1117 100%)' }}
          >
            <div
              aria-hidden="true"
              className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-50"
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.12, 1], opacity: [0.24, 0.34, 0.24] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full"
              style={{ background: 'radial-gradient(circle, #DF931C 0%, rgba(223,147,28,0) 70%)' }}
            />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-white/75">
                  {t.providers.eyebrow}
                </p>
                <h2 className="mt-3 max-w-[460px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[44px]">
                  {t.providers.title}
                </h2>
                <p className="mt-5 max-w-[460px] text-[16px] font-medium leading-[1.65] text-white/85">
                  {t.providers.subtitle}
                </p>
                <StoreButtons variant="light" className="mt-9" />
              </div>

              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="rounded-2xl bg-white p-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint-subtle px-3 py-1 text-[11px] font-extrabold text-brand">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
                      {t.providers.incomingBadge}
                    </span>
                    <span className="text-[12px] font-bold text-ink-soft">{t.providers.incomingZone}</span>
                  </div>
                  <div className="mt-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[16px] font-extrabold text-ink">{t.providers.incomingJob}</p>
                      <p className="mt-0.5 text-[12.5px] font-medium text-ink-soft">
                        {t.providers.incomingMeta}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[18px] font-extrabold text-[#17A34A]">
                        {t.providers.incomingPayout}
                      </p>
                      <p className="text-[11px] font-semibold text-ink-soft">
                        {t.providers.incomingPayoutLabel}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <Stagger className="space-y-3" stagger={0.08} delay={0.12}>
                  {t.providers.points.map((p, idx) => (
                    <StaggerItem key={idx} y={12}>
                      <div className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-white/15">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
                          <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                        </span>
                        <span className="text-[15px] font-semibold leading-[1.5] text-white">{p}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
