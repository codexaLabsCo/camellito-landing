import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Icon from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'
import { HomePhone, BookingPhone } from './PhoneMockups.jsx'
import { EASE } from './Motion.jsx'

export default function Hero() {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const homeY = useTransform(scrollYProgress, [0, 1], [0, -28])
  const bookingY = useTransform(scrollYProgress, [0, 1], [0, 34])

  return (
    <section id="top" ref={sectionRef} className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_35%,#000_40%,transparent_100%)]"
      />

      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.22, 0.16] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-40 -top-56 h-[640px] w-[640px] rounded-full"
        style={{ background: 'radial-gradient(circle, #CE1920 0%, rgba(206,25,32,0) 70%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.14, 0.2, 0.14] }}
        transition={{ duration: 12, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-52 top-36 h-[540px] w-[540px] rounded-full"
        style={{ background: 'radial-gradient(circle, #DF931C 0%, rgba(223,147,28,0) 70%)' }}
      />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1fr_minmax(0,530px)] lg:gap-10 lg:pb-24 lg:pt-20">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full bg-gold-soft px-4 py-2 text-[13px] font-bold text-gold-text ring-1 ring-gold/25"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            {t.hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-6 text-[40px] font-extrabold leading-[1.03] tracking-[-0.025em] text-ink sm:text-[54px] lg:text-[62px]"
          >
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2}
            <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">
              {' '}
              {t.hero.titleAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-[520px] text-[17px] font-medium leading-[1.65] text-ink-soft sm:text-[18.5px]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            id="download"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
            className="mt-9 scroll-mt-28"
          >
            <StoreButtons />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
            className="mt-10 flex flex-col gap-3.5 border-t border-line pt-7 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3"
          >
            {t.hero.trust.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-tint-subtle text-brand">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                <span className="text-[13.5px] font-semibold text-ink">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative mx-auto flex h-[510px] w-full max-w-[530px] items-start justify-center sm:h-[610px] lg:h-[670px]">
          <div className="origin-top scale-[0.73] sm:scale-[0.88] lg:scale-100">
            <div className="relative mx-auto h-[660px] w-[460px]">
              <motion.div
                initial={{ opacity: 0, y: 28, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
                transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
                style={{ y: homeY }}
                className="absolute left-0 top-2"
              >
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <HomePhone />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 36, rotate: 9 }}
                animate={{ opacity: 1, y: 0, rotate: 6 }}
                transition={{ duration: 0.75, delay: 0.26, ease: EASE }}
                style={{ y: bookingY }}
                className="absolute left-[196px] top-[204px] z-10"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <BookingPhone />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45, ease: EASE }}
                className="absolute right-0 top-[54px] z-20"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-[0_18px_40px_-15px_rgba(20,20,20,0.22)] backdrop-blur-md"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#17A34A] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#17A34A]" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold text-ink">{t.hero.floatEtaTitle}</p>
                    <p className="text-[9.5px] font-medium text-ink-soft">{t.hero.floatEtaSub}</p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.58, ease: EASE }}
                className="absolute bottom-[48px] left-1 z-20"
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5.5, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-[0_18px_40px_-15px_rgba(20,20,20,0.22)] backdrop-blur-md"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gold-soft text-gold-text">
                    <Icon name="shield" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold text-ink">{t.hero.floatEscrowTitle}</p>
                    <p className="text-[9.5px] font-medium text-ink-soft">{t.hero.floatEscrowSub}</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
