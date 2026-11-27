import Icon from './Icons.jsx'

const features = [
  {
    icon: 'shield',
    title: 'Every technician is checked',
    body: 'National ID, selfie match and proof of trade experience are reviewed before anyone can accept a job.',
  },
  {
    icon: 'card',
    title: 'Your payment stays protected',
    body: 'Pay with PayPhone when you book. The technician is paid only after you confirm the work is done.',
  },
  {
    icon: 'pin',
    title: 'See the technician arrive',
    body: 'Follow the route on the live map and get a notification when the technician is close to your address.',
  },
  {
    icon: 'chat',
    title: 'Talk before they arrive',
    body: 'Chat or call inside the app to share details, photos and gate instructions without giving out your number.',
  },
]

export default function WhyCamellito() {
  return (
    <section id="why" className="border-y border-line bg-muted py-20 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
            Why Camellito
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[42px]">
            Built so you never have to trust a stranger blindly
          </h2>
          <p className="mt-5 text-[16px] font-medium leading-[1.65] text-ink-soft">
            Finding a reliable technician in Ecuador usually means asking around and hoping
            for the best. Camellito replaces that with verification, clear prices and
            protected payments.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-line bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-gold-text">
                <Icon name={f.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-[19px] font-extrabold leading-snug text-ink">{f.title}</h3>
              <p className="mt-3 text-[15px] font-medium leading-[1.6] text-ink-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
