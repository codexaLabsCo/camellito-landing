import Icon from './Icons.jsx'

const services = [
  { icon: 'wrench', label: 'Plumbing', note: 'Leaks, drains, taps' },
  { icon: 'bolt', label: 'Electrical', note: 'Wiring, outlets, lights' },
  { icon: 'appliance', label: 'Appliances', note: 'Fridges, washers, ovens' },
  { icon: 'snow', label: 'Air conditioning', note: 'Install, service, repair' },
  { icon: 'hammer', label: 'Carpentry', note: 'Doors, furniture, shelves' },
  { icon: 'brush', label: 'Painting', note: 'Rooms, walls, touch ups' },
  { icon: 'sparkle', label: 'Deep cleaning', note: 'Homes and offices' },
  { icon: 'key', label: 'Locksmith', note: 'Locks, keys, security' },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[620px]">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
              Services
            </p>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[42px]">
              Everything your home needs
            </h2>
          </div>
          <p className="max-w-[320px] text-[15px] font-medium leading-[1.6] text-ink-soft">
            Over 40 service types inside the app, with clear hourly rates before you book.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.label}
              className="group rounded-3xl border border-line bg-white p-6 transition-all duration-200 hover:border-brand/30 hover:shadow-[0_18px_40px_-24px_rgba(206,25,32,0.3)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-tint-subtle text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-[17px] font-extrabold text-ink">{s.label}</h3>
              <p className="mt-1.5 text-[13px] font-medium text-ink-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
