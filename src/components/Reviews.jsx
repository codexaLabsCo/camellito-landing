import { Star } from './Icons.jsx'

const reviews = [
  {
    quote:
      'The technician arrived in forty minutes and fixed the leak the same evening. I could see him coming on the map, which my wife loved.',
    name: 'Daniela V.',
    city: 'Quito',
    initials: 'DV',
  },
  {
    quote:
      'I used to call three people and wait two days. Now I book at night and someone is here in the morning with a fixed price.',
    name: 'Marco T.',
    city: 'Guayaquil',
    initials: 'MT',
  },
  {
    quote:
      'As an electrician I get steady work without chasing clients, and the payment is already in the app before I start.',
    name: 'Ana C.',
    city: 'Cuenca',
    initials: 'AC',
  },
]

export default function Reviews() {
  return (
    <section className="border-y border-line bg-muted py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[520px] text-[34px] font-extrabold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[42px]">
            Trusted in homes across Ecuador
          </h2>
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5 text-gold">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5" />
              ))}
            </div>
            <p className="text-[15px] font-bold text-ink">
              4.9 average <span className="font-medium text-ink-soft">from 2,400 jobs</span>
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-line bg-white p-7">
              <div className="flex gap-0.5 text-gold">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[16px] font-medium leading-[1.65] text-ink">
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint text-[13px] font-extrabold text-brand">
                  {r.initials}
                </span>
                <span>
                  <span className="block text-[15px] font-extrabold text-ink">{r.name}</span>
                  <span className="block text-[13px] font-medium text-ink-soft">{r.city}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
