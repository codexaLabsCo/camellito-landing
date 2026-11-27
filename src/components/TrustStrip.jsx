import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icons.jsx'
import { EASE, Stagger, StaggerItem } from './Motion.jsx'

export default function TrustStrip() {
  const { t } = useLanguage()

  return (
    <section aria-label={t.trustStrip.ariaLabel} className="border-y border-line bg-white">
      <div className="container-x py-7 lg:py-9">
        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4" stagger={0.07}>
          {t.trustStrip.items.map((item, idx) => {
            const isBrand = item.tone === 'brand'
            return (
              <StaggerItem key={idx} y={14}>
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-muted/45 px-4 py-3.5 transition-all duration-200 hover:border-brand/30 hover:bg-white hover:shadow-[0_14px_30px_-18px_rgba(206,25,32,0.22)]"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                      isBrand
                        ? 'bg-brand-tint-subtle text-brand ring-1 ring-brand/15'
                        : 'bg-gold-soft text-gold-text ring-1 ring-gold/25'
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14.5px] font-extrabold text-ink">{item.title}</p>
                    <p className="mt-0.5 truncate text-[12.5px] font-medium text-ink-soft">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
