import Icon from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'

const points = [
  'Jobs sent to you based on your trade and your zone',
  'Weekly payouts, with every job priced before you accept',
  'Build a public rating that wins you repeat customers',
]

export default function ForProviders() {
  return (
    <section id="providers" className="py-20 lg:py-28">
      <div className="container-x">
        <div
          className="relative overflow-hidden rounded-[32px] px-7 py-14 sm:px-14 lg:px-16 lg:py-20"
          style={{ background: 'linear-gradient(135deg, #CE1920 0%, #96141A 100%)' }}
        >
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-[380px] w-[380px] rounded-full opacity-25"
            style={{ background: 'radial-gradient(circle, #DF931C 0%, rgba(223,147,28,0) 70%)' }}
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-white/70">
                For technicians
              </p>
              <h2 className="mt-3 max-w-[460px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.015em] text-white sm:text-[44px]">
                Get more jobs and get paid safely
              </h2>
              <p className="mt-5 max-w-[460px] text-[16px] font-medium leading-[1.65] text-white/80">
                Join the technicians already working through Camellito. No monthly fee,
                you only share a commission on the jobs you complete.
              </p>
              <StoreButtons variant="light" className="mt-9" />
            </div>

            <ul className="space-y-4">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] font-semibold leading-[1.5] text-white">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
