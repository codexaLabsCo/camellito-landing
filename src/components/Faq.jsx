import { useState } from 'react'
import Icon from './Icons.jsx'

const faqs = [
  {
    q: 'How much does a service cost?',
    a: 'Every technician sets an hourly rate and you see it before you book. The app shows the service total, the platform fee and the final amount, so there is nothing added later.',
  },
  {
    q: 'How do you verify technicians?',
    a: 'We check national ID with a selfie match, proof of trade experience and a clean record of completed jobs. Technicians who fall below a rating threshold stop receiving work.',
  },
  {
    q: 'When is the technician paid?',
    a: 'You pay with PayPhone when you book. The money is held until you mark the job as done, so the technician is paid only after the work is finished.',
  },
  {
    q: 'Can I cancel a booking?',
    a: 'Yes. Cancel free of charge before a technician is on the way. Once the technician has started travelling a small cancellation fee may apply.',
  },
  {
    q: 'Which cities do you cover?',
    a: 'Camellito is live in Quito and Guayaquil, with Cuenca and Ambato next. Open the app to see the technicians available in your zone right now.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
        <div>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">FAQ</p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[42px]">
            Questions people ask us
          </h2>
          <p className="mt-5 text-[16px] font-medium leading-[1.65] text-ink-soft">
            Still unsure about something? Write to us at hola@camellito.ec and we answer the
            same day.
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[18px] font-bold leading-snug text-ink">{f.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                    open === i ? 'rotate-180 bg-brand text-white' : 'bg-muted text-ink'
                  }`}
                >
                  <Icon name="chevron" className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>
              {open === i && (
                <p className="max-w-[680px] pb-7 text-[16px] font-medium leading-[1.7] text-ink-soft">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
