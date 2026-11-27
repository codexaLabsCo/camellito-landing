import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import Icon from '../components/Icons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from '../components/Motion.jsx'

export default function LegalDocument({ doc }) {
  const { t } = useLanguage()
  const { navigate } = useRouter()

  return (
    <section className="relative overflow-hidden bg-muted/45 py-14 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_35%,transparent_100%)]"
      />

      <div className="container-x relative max-w-[880px]">
        <Reveal>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-ink shadow-xs transition-colors hover:border-brand/35 hover:text-brand"
          >
            <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" />
            {t.legal.backHome}
          </button>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
              {doc.eyebrow}
            </span>
            <span className="rounded-full bg-gold-soft px-3 py-1 text-[11.5px] font-bold text-gold-text">
              {t.legal.lastUpdated}
            </span>
          </div>

          <h1 className="mt-3 text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[48px]">
            {doc.title}
          </h1>
          <p className="mt-5 max-w-[680px] text-[17px] font-medium leading-[1.65] text-ink-soft">
            {doc.intro}
          </p>
        </Reveal>

        <Stagger className="mt-10 space-y-4" stagger={0.06}>
          {doc.sections.map((section) => (
            <StaggerItem key={section.heading}>
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="rounded-3xl border border-line bg-white p-7 shadow-[0_8px_24px_-18px_rgba(20,20,20,0.12)]"
              >
                <h2 className="text-[19px] font-extrabold text-ink">{section.heading}</h2>
                <p className="mt-3 text-[15.5px] font-medium leading-[1.7] text-ink-soft">
                  {section.body}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
