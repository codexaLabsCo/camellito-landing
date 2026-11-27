const steps = [
  {
    n: '01',
    title: 'Tell us what you need',
    body: 'Pick a service, describe the problem and add a photo. It takes under a minute.',
  },
  {
    n: '02',
    title: 'Choose a verified technician',
    body: 'Compare ratings, experience and hourly rate. Every technician passes ID and skill checks.',
  },
  {
    n: '03',
    title: 'Pay securely in the app',
    body: 'Pay with PayPhone. Your money is released to the technician once the job is marked done.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="border-y border-line bg-muted py-20 lg:py-28">
      <div className="container-x">
        <div className="max-w-[620px]">
          <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
            How it works
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.015em] text-ink sm:text-[42px]">
            Three steps from problem to fixed
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-3xl border border-line bg-white p-7 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(20,20,20,0.25)]"
            >
              <span className="text-[13px] font-extrabold text-gold">{s.n}</span>
              <h3 className="mt-4 text-[20px] font-extrabold text-ink">{s.title}</h3>
              <p className="mt-3 text-[15px] font-medium leading-[1.6] text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
