import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { AppleMark, PlayMark } from './Icons.jsx'
import { EASE } from './Motion.jsx'

const base =
  'group relative inline-flex h-[56px] items-center gap-3 overflow-hidden rounded-2xl px-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

function Label({ top, bottom, tone }) {
  return (
    <span className="relative z-10 flex flex-col items-start leading-none">
      <span className={`text-[10.5px] font-semibold tracking-wide ${tone === 'light' ? 'text-white/70' : 'text-ink-soft'}`}>
        {top}
      </span>
      <span className={`mt-0.5 text-[15.5px] font-extrabold tracking-[-0.01em] ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        {bottom}
      </span>
    </span>
  )
}

export default function StoreButtons({ variant = 'dark', className = '' }) {
  const { t } = useLanguage()
  const [notice, setNotice] = useState('')
  const dark = variant === 'dark'
  const style = dark
    ? 'bg-ink text-white shadow-[0_14px_30px_-14px_rgba(20,20,20,0.5)] hover:bg-[#1f1f1f]'
    : 'bg-white text-ink ring-1 ring-white/40 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.3)] hover:bg-[#fcfcfc]'
  const tone = dark ? 'light' : 'dark'

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2800)
    return () => clearTimeout(timer)
  }, [notice])

  const handlePlaceholderClick = (e, store) => {
    e.preventDefault()
    setNotice(t.store.noticeTemplate.replace('{store}', store))
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-3">
        <motion.a
          href="#ios"
          onClick={(e) => handlePlaceholderClick(e, t.store.appStoreName)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE }}
          className={`${base} ${style}`}
          aria-label={`${t.store.downloadFor} ${t.store.iphone}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <AppleMark className={`relative z-10 h-6 w-6 ${dark ? 'text-white' : 'text-ink'}`} />
          <Label top={t.store.downloadFor} bottom={t.store.iphone} tone={tone} />
        </motion.a>

        <motion.a
          href="#android"
          onClick={(e) => handlePlaceholderClick(e, t.store.playStoreName)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE }}
          className={`${base} ${style}`}
          aria-label={`${t.store.downloadFor} ${t.store.android}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <PlayMark className="relative z-10 h-5 w-5" />
          <Label top={t.store.downloadFor} bottom={t.store.android} tone={tone} />
        </motion.a>
      </div>

      <AnimatePresence>
        {notice && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.22, ease: EASE }}
            role="status"
            className={`mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${
              dark
                ? 'bg-muted text-ink ring-1 ring-line'
                : 'bg-white/15 text-white ring-1 ring-white/25'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {notice}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
