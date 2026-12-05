import { useEffect, useState } from 'react'
import { ABOUT, DENTISTS, FAQS, GALLERY, HOURS, INSURANCE, MEMBERSHIP, NEW_PATIENT_SPECIAL, REVIEWS, SERVICES } from '../data/clinic'
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../lib/config'
import { Reveal } from '../lib/reveal'

function SectionHead({ eyebrow, title, sub }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl leading-tight text-ink-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-ink-500">{sub}</p>}
    </Reveal>
  )
}

export function Services({ onPick }) {
  const [open, setOpen] = useState(null)
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:py-24">
      <SectionHead
        eyebrow="Services & prices"
        title="What we do — in plain language"
        sub="Every price up front. Your exact cost is confirmed before any work starts."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 90}>
            <article className="lift group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
              <div className="relative overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {s.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-ink-900/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {s.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl leading-snug text-ink-900">{s.name}</h3>
                  <p className="shrink-0 text-right">
                    <span className="block font-serif text-xl font-bold text-brand-700">from ${s.price.toLocaleString()}</span>
                    <span className="block text-[11px] text-ink-400">{s.priceNote}</span>
                  </p>
                </div>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500">{s.blurb}</p>
                <p className="mt-3 text-xs font-semibold text-ink-400">⏱ {s.duration}</p>
                {open === s.id && (
                  <div className="mt-3 rounded-2xl bg-sand-100 p-3.5 text-sm leading-relaxed text-ink-600">
                    <p><strong className="text-ink-900">What happens:</strong> {s.what}</p>
                    <p className="mt-1.5"><strong className="text-ink-900">Good for:</strong> {s.goodFor}</p>
                  </div>
                )}
                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => setOpen(open === s.id ? null : s.id)}
                    className="flex-1 rounded-full border border-ink-200 px-3 py-2.5 text-sm font-bold text-ink-700 transition hover:border-brand-400 hover:text-brand-700"
                  >
                    {open === s.id ? 'Hide details' : 'Details'}
                  </button>
                  <button
                    onClick={() => onPick(s.id)}
                    className="flex-1 rounded-full bg-brand-600 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700"
                  >
                    Book this
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <p className="text-center text-xs text-ink-400">
          Prices are starting prices before insurance. Crowns, implants and Invisalign are quoted after a free consult.
        </p>
      </Reveal>

      {/* New-patient special */}
      <Reveal className="mt-12">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 text-white shadow-xl shadow-brand-600/20">
          <div className="flex flex-col items-start gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-100">New-patient special · First visit only</p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl">Exam, cleaning &amp; X-rays for ${NEW_PATIENT_SPECIAL.price}</h3>
              <p className="mt-2 max-w-xl text-white/85">
                Normally ${NEW_PATIENT_SPECIAL.was}. Full exam, gentle cleaning, digital X-rays — and a plan in plain English.
              </p>
            </div>
            <button
              onClick={() => onPick('cleaning')}
              className="shrink-0 rounded-full bg-white px-7 py-3.5 font-bold text-brand-800 transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Claim the ${NEW_PATIENT_SPECIAL.price} special →
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function About() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-2xl shadow-ink-900/10 ring-1 ring-ink-100">
              <img src={ABOUT.image} alt="A bright treatment room at Bright Smile Dental" className="h-[380px] w-full object-cover" loading="lazy" />
            </div>
            <div className="animate-float absolute -bottom-5 -right-2 rounded-2xl bg-ink-900 px-5 py-4 text-white shadow-xl sm:-right-6">
              <p className="font-serif text-2xl font-bold">4.9 ★</p>
              <p className="text-xs text-white/70">2,400+ Google reviews</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">About the clinic</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink-900 sm:text-4xl">{ABOUT.title}</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-500">{ABOUT.text}</p>
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-ink-100 pt-6">
            {ABOUT.stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-2xl font-bold text-ink-900">{s.value}</p>
                <p className="mt-0.5 text-xs leading-snug text-ink-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function WhyUs() {
  const items = [
    { icon: '◷', title: 'On time, every time', text: 'Your slot is your slot. Over 15 minutes late? Your next cleaning is on us.' },
    { icon: '✎', title: 'Plain English, always', text: 'What is wrong, what it costs, what happens if you wait — before we touch a tooth.' },
    { icon: '☺', title: 'Built for nervous patients', text: 'Your pace, your stop button, nitrous oxide when you need it.' },
    { icon: '$', title: 'Prices up front', text: 'Every service lists its price here. Insurance verified before the visit.' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
      <SectionHead eyebrow="Why patients stay" title="A dental office that respects your time and your wallet" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 90}>
            <div className="lift h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-xl font-bold text-brand-700 ring-1 ring-brand-100">
                {it.icon}
              </span>
              <h3 className="mt-4 font-serif text-xl text-ink-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Insurance() {
  return (
    <section id="insurance" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Insurance & payment"
          title="We take your insurance — and tell you before the visit"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-3xl bg-sand-50 p-7 ring-1 ring-ink-100 sm:p-8">
              <h3 className="font-serif text-xl text-ink-900">In-network with these plans</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {INSURANCE.map((name) => (
                  <span key={name} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-800 ring-1 ring-brand-100 transition hover:bg-brand-50">
                    ✓ {name}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                Most other PPO plans work too. Send a photo of your card when you book — we check coverage before you arrive.
              </p>
              <h3 className="mt-7 font-serif text-xl text-ink-900">No insurance? No problem.</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-100">
                  <p className="font-serif text-2xl font-bold text-ink-900">${MEMBERSHIP.individual}<span className="text-base font-normal text-ink-400"> /year</span></p>
                  <p className="text-sm font-semibold text-ink-700">Individual</p>
                </div>
                <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-100">
                  <p className="font-serif text-2xl font-bold text-ink-900">${MEMBERSHIP.family}<span className="text-base font-normal text-ink-400"> /year</span></p>
                  <p className="text-sm font-semibold text-ink-700">Family (up to 4)</p>
                </div>
              </div>
              <ul className="mt-4 space-y-1.5 text-sm text-ink-500">
                {MEMBERSHIP.includes.map((line) => (
                  <li key={line}>✓ {line}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-ink-900 p-7 text-white sm:p-8">
              <h3 className="font-serif text-xl">Paying over time</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Implants and Invisalign can be split up — 0% financing for 12 months through CareCredit, plus in-house plans over $1,000.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <p className="flex justify-between border-b border-white/15 pb-2.5"><span>CareCredit 0% APR</span><strong>12 months</strong></p>
                <p className="flex justify-between border-b border-white/15 pb-2.5"><span>In-house plan</span><strong>Up to 24 months</strong></p>
                <p className="flex justify-between border-b border-white/15 pb-2.5"><span>Cards accepted</span><strong>Visa · MC · Amex</strong></p>
                <p className="flex justify-between"><span>HSA / FSA</span><strong>Yes</strong></p>
              </div>
              <a href={PHONE_TEL} className="mt-7 block rounded-full bg-white py-3 text-center font-bold text-ink-900 transition hover:bg-brand-100">
                Ask about your cost — {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Team() {
  return (
    <section id="dentists" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-20 sm:py-24">
      <SectionHead
        eyebrow="Meet the team"
        title="Real dentists, real faces"
        sub="Pick your dentist when you book — the same faces every visit."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {DENTISTS.map((d, i) => (
          <Reveal key={d.name} delay={i * 90}>
            <article className="lift group h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
              <div className="overflow-hidden">
                <img src={d.image} alt={d.name} className="h-72 w-full object-cover object-top transition duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-ink-900">{d.name}</h3>
                <p className="text-sm font-bold text-brand-700">{d.role}</p>
                <p className="mt-1 text-xs font-semibold text-ink-400">{d.years} · {d.school}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{d.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {d.focus.map((f) => (
                    <span key={f} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-semibold text-ink-700">{f}</span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Patient reviews"
          title="4.9 out of 5 — from 2,400+ Google reviews"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 90}>
              <figure className="lift flex h-full flex-col rounded-3xl bg-sand-50 p-7 ring-1 ring-ink-100">
                <p className="text-sun-500">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">“{r.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink-100 pt-4">
                  {r.avatar ? (
                    <img src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                  ) : (
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{r.initials}</span>
                  )}
                  <span>
                    <span className="block text-sm font-bold text-ink-900">{r.name}</span>
                    <span className="block text-xs text-ink-400">{r.service} · Google review</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
          <Reveal delay={180}>
            <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-brand-700 to-brand-500 p-7 text-center text-white shadow-xl shadow-brand-600/20">
              <p className="font-serif text-5xl font-bold">4.9 ★</p>
              <p className="mt-1 text-sm text-white/85">2,400+ Google reviews</p>
              <p className="mt-4 text-sm leading-relaxed text-white/85">Had a great visit? The front desk sends you the review link after your appointment.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Gallery() {
  const [lightbox, setLightbox] = useState(-1)
  useEffect(() => {
    if (lightbox < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(-1)
      if (e.key === 'ArrowRight') setLightbox((lightbox + 1) % GALLERY.length)
      if (e.key === 'ArrowLeft') setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
      <SectionHead eyebrow="Inside the office" title="Bright, quiet rooms" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY.map((g, i) => (
          <Reveal key={g.caption} delay={i * 90}>
            <button
              onClick={() => setLightbox(i)}
              className="group block w-full overflow-hidden rounded-3xl text-left shadow-sm ring-1 ring-ink-100 transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <div className="overflow-hidden">
                <img src={g.image} alt={g.caption} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <span className="block bg-white px-4 py-3 text-sm font-semibold text-ink-700">{g.caption} · tap to enlarge</span>
            </button>
          </Reveal>
        ))}
      </div>
      {lightbox >= 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(-1)}
        >
          <button
            onClick={() => setLightbox(-1)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
            aria-label="Close"
          >
            ✕
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length) }}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
            aria-label="Previous photo"
          >
            ←
          </button>
          <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY[lightbox].image} alt={GALLERY[lightbox].caption} className="max-h-[78vh] w-full rounded-2xl object-contain" />
            <figcaption className="mt-3 text-center text-sm font-semibold text-white">{GALLERY[lightbox].caption}</figcaption>
          </figure>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % GALLERY.length) }}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-white/20"
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </section>
  )
}

export function Visit() {
  return (
    <section id="visit" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Visit us</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink-900 sm:text-4xl">On South Congress, two minutes from downtown</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-500">
            {ADDRESS}. Free parking behind the building. Second floor, elevator access; the 801 bus stops two minutes away.
          </p>
          <div className="mt-7 max-w-md space-y-2">
            {HOURS.map((h) => (
              <p key={h.day} className="flex justify-between rounded-xl bg-sand-50 px-4 py-3 text-sm ring-1 ring-ink-100">
                <span className="font-semibold text-ink-800">{h.day}</span>
                <span className="text-ink-500">{h.time}</span>
              </p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={PHONE_TEL} className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition hover:bg-brand-700">
              Call {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="rounded-full border border-ink-300 bg-white px-6 py-3 font-bold text-ink-800 transition hover:border-brand-400">
              {EMAIL}
            </a>
          </div>
          <p className="mt-5 text-sm text-ink-500">
            <strong className="text-ink-700">Toothache right now?</strong> Call us — same-day emergency slots every weekday.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl bg-ink-900 p-7 text-white shadow-xl sm:p-9">
            <h3 className="font-serif text-2xl">New here? Your first visit.</h3>
            <ol className="mt-6 space-y-5">
              {[
                ['Book online', 'Pick your service, day and time — under a minute.'],
                ['We verify your insurance', 'Send a photo of your card, or bring it along.'],
                ['Exam, cleaning, plan', 'Gentle cleaning, full exam, X-rays — then a plan with prices.'],
                ['You decide', 'No work starts without your yes.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold">{i + 1}</span>
                  <p className="text-sm leading-relaxed"><strong className="block text-base">{t}</strong><span className="text-white/70">{d}</span></p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-28 px-4 py-20 sm:py-24">
      <SectionHead eyebrow="Questions" title="Asked at the front desk, every day" />
      <div className="mt-12 space-y-3">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 50}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-100">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-serif text-lg text-ink-900">{f.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-lg text-brand-700">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p className="border-t border-ink-100 px-5 py-4 text-sm leading-relaxed text-ink-500">{f.a}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
