import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import StoreButtons from './StoreButtons.jsx'
import { Reveal } from './Motion.jsx'

export default function DownloadBanner() {
  const { t } = useLanguage()

  return (
    <section className="pb-20 lg:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-14 text-center sm:px-12 lg:py-16">
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.24, 0.34, 0.24] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -left-24 -top-28 h-[340px] w-[340px] rounded-full"
              style={{ background: 'radial-gradient(circle, #CE1920 0%, rgba(206,25,32,0) 70%)' }}
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.28, 0.2] }}
              transition={{ duration: 10, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-28 -right-24 h-[340px] w-[340px] rounded-full"
              style={{ background: 'radial-gradient(circle, #DF931C 0%, rgba(223,147,28,0) 70%)' }}
            />

            <div className="relative mx-auto max-w-[600px]">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-bold text-white/90 ring-1 ring-white/15">
                <span className="h-2 w-2 rounded-full bg-[#17A34A]" />
                {t.banner.badge}
              </span>
              <h2 className="mt-5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] text-white sm:text-[42px]">
                {t.banner.title}
              </h2>
              <p className="mt-4 text-[16px] font-medium leading-[1.6] text-white/75">
                {t.banner.subtitle}
              </p>
              <div className="mt-8 flex justify-center">
                <StoreButtons variant="light" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
