import { Logo } from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'

const columns = [
  {
    title: 'Company',
    links: ['About Camellito', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Services',
    links: ['Plumbing', 'Electrical', 'Appliances', 'All services'],
  },
  {
    title: 'Technicians',
    links: ['Join as a technician', 'Requirements', 'Payouts', 'Support'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
          <div>
            <Logo className="h-8" />
            <p className="mt-5 max-w-[300px] text-[15px] font-medium leading-[1.6] text-ink-soft">
              Verified technicians for homes and offices in Ecuador. Booked, tracked and paid
              in one app.
            </p>
            <StoreButtons className="mt-7" />
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-ink">
                  {c.title}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="text-[15px] font-medium text-ink-soft transition-colors hover:text-brand"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] font-medium text-ink-soft">
            © {new Date().getFullYear()} Camellito. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {['Terms', 'Privacy', 'Cookies'].map((l) => (
              <a
                key={l}
                href="#top"
                className="text-[14px] font-medium text-ink-soft transition-colors hover:text-brand"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
