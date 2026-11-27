import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import { Logo } from './Icons.jsx'
import { EASE, ScrollProgress } from './Motion.jsx'

function LanguageSwitch({ idPrefix = 'nav' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.langAria}
      className="inline-flex items-center rounded-full border border-line bg-muted p-0.5"
    >
      {(['en', 'es']).map((code) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`relative rounded-full px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-wide transition-colors ${
              active ? 'text-ink' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-lang-pill`}
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full bg-white shadow-xs ring-1 ring-black/5"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        )
      })}
    </div>
  )
}

export default function Nav() {
  const { t } = useLanguage()
  const { navigate } = useRouter()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 16
    if (next !== scrolled) setScrolled(next)
  })

  const handleLink = (e, href) => {
    e.preventDefault()
    setOpen(false)
    navigate(href)
  }

  return (
    <>
      <ScrollProgress />
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-line bg-white/92 shadow-[0_10px_30px_-18px_rgba(20,20,20,0.18)] backdrop-blur-xl'
            : 'border-line/60 bg-white/80 backdrop-blur-lg'
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-3 transition-[height] duration-300 ${
            scrolled ? 'h-[68px]' : 'h-[76px]'
          }`}
        >
          <a
            href="#top"
            onClick={(e) => handleLink(e, '#top')}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <Logo className="h-9 sm:h-10" />
          </a>

          <nav
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHovered(null)}
            aria-label="Primary"
          >
            {t.nav.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleLink(e, l.href)}
                onMouseEnter={() => setHovered(l.href)}
                className="relative rounded-full px-4 py-2 text-[14.5px] font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                {hovered === l.href && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-muted"
                  />
                )}
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitch idPrefix="desktop" />

            <motion.a
              href="#download"
              onClick={(e) => handleLink(e, '#download')}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: EASE }}
              className="hidden h-10 items-center rounded-full bg-brand px-5 text-[14px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(206,25,32,0.75)] transition-colors hover:bg-brand-dark sm:inline-flex"
            >
              {t.nav.cta}
            </motion.a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-white ring-1 ring-line transition-colors hover:bg-muted lg:hidden"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="h-[1.8px] w-4.5 rounded-full bg-ink"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="h-[1.8px] w-4.5 rounded-full bg-ink"
              />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE }}
              className="overflow-hidden border-t border-line bg-white lg:hidden"
            >
              <div className="container-x flex flex-col gap-1 py-4">
                {t.nav.links.map((l, idx) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => handleLink(e, l.href)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE }}
                    className="rounded-xl px-3 py-2.5 text-[16px] font-semibold text-ink transition-colors hover:bg-muted"
                  >
                    {l.label}
                  </motion.a>
                ))}
                <a
                  href="#download"
                  onClick={(e) => handleLink(e, '#download')}
                  className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-[15px] font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  {t.nav.cta}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
