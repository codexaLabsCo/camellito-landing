import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import Icon from '../components/Icons.jsx'
import { EASE, Reveal, Stagger, StaggerItem } from '../components/Motion.jsx'

export default function ContactPage() {
  const { t } = useLanguage()
  const { navigate } = useRouter()
  const c = t.legal.contact

  const [topic, setTopic] = useState('customer')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [cityIdx, setCityIdx] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const city = c.form.cities[cityIdx] ?? c.form.cities[0]

  const activeTopicLabel =
    c.form.topics.find((item) => item.id === topic)?.label ?? c.form.topics[0].label

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMsg = message.trim()
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    if (!trimmedName || !isValidEmail || trimmedMsg.length < 4) {
      setError(c.form.errorRequired)
      return
    }
    setError('')
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setError('')
    setSubmitted(false)
  }

  return (
    <section className="relative overflow-hidden bg-muted/45 py-14 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_35%,transparent_100%)]"
      />

      <div className="container-x relative">
        <Reveal className="max-w-[680px]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-ink shadow-xs transition-colors hover:border-brand/35 hover:text-brand"
          >
            <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" />
            {t.legal.backHome}
          </button>

          <p className="mt-7 text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
            {c.eyebrow}
          </p>
          <h1 className="mt-3 text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-[48px]">
            {c.title}
          </h1>
          <p className="mt-4 text-[17px] font-medium leading-[1.65] text-ink-soft">
            {c.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
          <Stagger className="space-y-4" stagger={0.08}>
            {c.infoCards.map((card) => (
              <StaggerItem key={card.title}>
                <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_8px_24px_-18px_rgba(20,20,20,0.12)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-tint-subtle text-brand">
                    <Icon name={card.icon} className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {card.title}
                  </p>
                  {card.value.includes('@') ? (
                    <a
                      href={`mailto:${card.value}`}
                      className="mt-1 block text-[18px] font-extrabold text-ink transition-colors hover:text-brand"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-[18px] font-extrabold text-ink">{card.value}</p>
                  )}
                  <p className="mt-1 text-[13.5px] font-medium text-ink-soft">{card.note}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-white p-7 shadow-[0_18px_45px_-28px_rgba(20,20,20,0.18)] sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="py-6"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
                      <Icon name="check" className="h-6 w-6" strokeWidth={2.6} />
                    </span>
                    <h2 className="mt-5 text-[24px] font-extrabold text-ink">{c.form.successTitle}</h2>
                    <p className="mt-3 max-w-[540px] text-[15.5px] font-medium leading-[1.65] text-ink-soft">
                      {c.form.successBody
                        .replace('{name}', name.trim())
                        .replace('{topic}', activeTopicLabel.toLowerCase())
                        .replace('{city}', city)}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-7 inline-flex h-11 items-center rounded-full border border-line bg-muted px-6 text-[14px] font-bold text-ink transition-colors hover:border-brand/35 hover:text-brand"
                    >
                      {c.form.sendAnother}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <h2 className="text-[22px] font-extrabold text-ink">{c.form.title}</h2>

                    <div>
                      <span className="block text-[13px] font-bold text-ink">{c.form.topicLabel}</span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {c.form.topics.map((item) => {
                          const active = topic === item.id
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setTopic(item.id)}
                              className={`relative rounded-full px-4 py-2 text-[13px] font-bold transition-colors ${
                                active
                                  ? 'text-white'
                                  : 'border border-line bg-muted/60 text-ink-soft hover:text-ink'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-topic-pill"
                                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                  className="absolute inset-0 rounded-full bg-brand"
                                />
                              )}
                              <span className="relative z-10">{item.label}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-[13px] font-bold text-ink">
                          {c.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={c.form.namePlaceholder}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-line bg-muted/45 px-4 text-[14.5px] font-medium text-ink outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="block text-[13px] font-bold text-ink">
                          {c.form.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={c.form.emailPlaceholder}
                          className="mt-1.5 h-12 w-full rounded-2xl border border-line bg-muted/45 px-4 text-[14.5px] font-medium text-ink outline-none transition-colors focus:border-brand focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-city" className="block text-[13px] font-bold text-ink">
                        {c.form.cityLabel}
                      </label>
                      <select
                        id="contact-city"
                        value={cityIdx}
                        onChange={(e) => setCityIdx(Number(e.target.value))}
                        className="mt-1.5 h-12 w-full rounded-2xl border border-line bg-muted/45 px-4 text-[14.5px] font-medium text-ink outline-none transition-colors focus:border-brand focus:bg-white"
                      >
                        {c.form.cities.map((cityOpt, idx) => (
                          <option key={idx} value={idx}>
                            {cityOpt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-[13px] font-bold text-ink">
                        {c.form.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={c.form.messagePlaceholder}
                        className="mt-1.5 w-full rounded-2xl border border-line bg-muted/45 p-4 text-[14.5px] font-medium text-ink outline-none transition-colors focus:border-brand focus:bg-white"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[13px] font-semibold text-brand">
                        {error}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-[15px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(206,25,32,0.75)] transition-colors hover:bg-brand-dark"
                    >
                      <span>{c.form.submit}</span>
                      <Icon name="arrow" className="h-4 w-4" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
