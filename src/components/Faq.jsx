import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import Icon from './Icons.jsx'
import { EASE, Reveal } from './Motion.jsx'

export default function Faq() {
  const { t } = useLanguage()
  const { navigate } = useRouter()
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
        <Reveal>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
            {t.faq.title}
          </h2>
          <p className="mt-5 text-[16px] font-medium leading-[1.65] text-ink-soft">
            {t.faq.subtitlePrefix}{' '}
            <a href="mailto:hola@camellito.ec" className="font-bold text-brand hover:underline">
              hola@camellito.ec
            </a>{' '}
            {t.faq.subtitleSuffix}{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                navigate('/contact')
              }}
              className="font-bold text-brand hover:underline"
            >
              {t.faq.contactLinkLabel}
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={0.08} className="space-y-3">
          {t.faq.items.map((f, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen ? 'border-brand/30 bg-brand-tint-subtle/35' : 'border-line bg-white hover:border-ink/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className="text-[17px] font-bold leading-snug text-ink sm:text-[18px]">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen ? 'bg-brand text-white' : 'bg-muted text-ink'
                    }`}
                  >
                    <Icon name="chevron" className="h-4 w-4" strokeWidth={2.2} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[680px] px-6 pb-6 text-[15.5px] font-medium leading-[1.7] text-ink-soft">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
