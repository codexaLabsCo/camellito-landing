import { useState } from 'react'
import Icon, { Logo } from './Icons.jsx'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how' },
  { label: 'Why Camellito', href: '#why' },
  { label: 'For technicians', href: '#providers' },
  { label: 'FAQ', href: '#faq' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-xl">
      <div className="container-x flex h-[76px] items-center justify-between">
        <a href="#top" className="shrink-0">
          <Logo className="h-8" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[15px] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden h-11 items-center rounded-full bg-brand px-6 text-[15px] font-bold text-white transition-colors hover:bg-brand-dark sm:inline-flex"
          >
            Get the app
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-line lg:hidden"
          >
            <Icon name="chevron" className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col py-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[16px] font-medium text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
