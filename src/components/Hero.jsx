import Icon from './Icons.jsx'
import StoreButtons from './StoreButtons.jsx'
import { HomePhone, BookingPhone } from './PhoneMockups.jsx'

const trust = [
  { icon: 'shield', label: 'ID and skills verified' },
  { icon: 'card', label: 'Payment released after the job' },
  { icon: 'pin', label: 'Available across Ecuador' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-40 -top-56 h-[620px] w-[620px] rounded-full opacity-[0.16]"
        style={{ background: 'radial-gradient(circle, #CE1920 0%, rgba(206,25,32,0) 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-52 top-40 h-[520px] w-[520px] rounded-full opacity-[0.14]"
        style={{ background: 'radial-gradient(circle, #DF931C 0%, rgba(223,147,28,0) 70%)' }}
      />

      <div className="container-x relative grid items-center gap-16 pb-20 pt-16 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-10 lg:pb-28 lg:pt-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-4 py-2 text-[13px] font-bold text-gold-text">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Now live in Quito and Guayaquil
          </span>

          <h1 className="mt-6 text-[42px] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[64px]">
            Verified technicians
            <br />
            at your door,
            <span className="text-brand"> today.</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-[17px] font-medium leading-[1.6] text-ink-soft sm:text-[19px]">
            Plumbing, electrical, appliances, cooling and more. Book in minutes,
            follow your technician on the map, and pay securely inside the app.
          </p>

          <div id="download" className="mt-9 scroll-mt-28">
            <StoreButtons />
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
            {trust.map((t) => (
              <div key={t.label} className="flex items-center gap-2.5">
                <Icon name={t.icon} className="h-5 w-5 text-brand" />
                <span className="text-[14px] font-semibold text-ink">{t.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="origin-top scale-[0.78] sm:scale-90 lg:scale-100">
            <div className="relative mx-auto h-[700px] w-[440px]">
              <HomePhone className="absolute left-0 top-0 rotate-[-4deg]" />
              <BookingPhone className="absolute left-[188px] top-[228px] rotate-[6deg]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
