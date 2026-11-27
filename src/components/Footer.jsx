import { useLanguage } from '../context/LanguageContext.jsx'
import { useRouter } from '../context/RouterContext.jsx'
import { Logo } from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const { route, navigate } = useRouter()

  const handleLink = (e, href) => {
    e.preventDefault()
    navigate(href)
  }

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
          <div>
            <a href="#top" onClick={(e) => handleLink(e, '#top')} className="inline-block">
              <Logo className="h-10 sm:h-11" />
            </a>
            <p className="mt-5 max-w-[300px] text-[15px] font-medium leading-[1.6] text-ink-soft">
              {t.footer.tagline}
            </p>
            <StoreButtons className="mt-7" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {t.footer.columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-ink">
                  {c.title}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {c.links.map((l) => {
                    const isActiveRoute = l.href === route
                    return (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          onClick={(e) => handleLink(e, l.href)}
                          className={`text-[15px] font-medium transition-colors hover:text-brand ${
                            isActiveRoute ? 'font-bold text-brand' : 'text-ink-soft'
                          }`}
                        >
                          {l.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] font-medium text-ink-soft">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex flex-wrap gap-6">
            {t.footer.bottomLinks.map((l) => {
              const isActiveRoute = l.href === route
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleLink(e, l.href)}
                  className={`text-[14px] font-medium transition-colors hover:text-brand ${
                    isActiveRoute ? 'font-bold text-brand' : 'text-ink-soft'
                  }`}
                >
                  {l.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
