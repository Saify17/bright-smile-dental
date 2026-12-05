import { IMAGES, NEW_PATIENT_SPECIAL } from '../data/clinic'
import { PHONE_DISPLAY, PHONE_TEL } from '../lib/config'

const MARQUEE_ITEMS = [
  'Same-day emergency slots',
  '0% financing for 12 months',
  'Most insurance accepted',
  'Free parking behind the building',
  '$99 new-patient special',
  'No surprises at checkout',
]

export default function Hero({ onBook }) {
  return (
    <>
      {/* S3 hero — full-width photo + left-to-right dark gradient, no hard
          edge, text on the left over the dark part of the gradient.
          No arch, no ring, no shape. Matches preview-dental-hero-S3.png. */}
      <section id="top" className="relative overflow-hidden bg-ink-950 text-white">
        {/* Full-bleed hero photo */}
        <img
          src={IMAGES.hero}
          alt="Inside Bright Smile Dental — a bright, modern treatment room in Austin, Texas"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        {/* Dark gradient overlay, left to right — dark on the left fading
            smoothly to clear on the right (see .hero-s3-gradient) */}
        <div aria-hidden className="hero-s3-gradient absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:py-28">
          <div className="animate-fade-up max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200 ring-1 ring-white/15">
              ★ 4.9 from 2,400+ Google reviews · Accepting new patients
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
              A calmer way to
              <span className="block bg-gradient-to-r from-brand-300 via-brand-200 to-sun-400 bg-clip-text text-transparent">
                see the dentist.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
              Gentle, modern dentistry on South Congress, Austin. Book online in under a minute.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onBook}
                className="rounded-full bg-brand-500 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:bg-brand-400"
              >
                Book an appointment →
              </button>
              <a
                href={PHONE_TEL}
                className="rounded-full border-2 border-white/40 px-8 py-3.5 text-base font-bold text-white transition hover:-translate-y-0.5 hover:border-white"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="font-serif text-2xl font-bold">4.9 ★</p>
                <p className="mt-0.5 text-xs text-white/70">2,400+ reviews</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold">Same day</p>
                <p className="mt-0.5 text-xs text-white/70">Emergency slots</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold">${NEW_PATIENT_SPECIAL.price}</p>
                <p className="mt-0.5 text-xs text-white/70">New-patient special</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust marquee */}
      <div className="overflow-hidden border-b border-ink-100 bg-white py-3.5">
        <div className="marquee-mask">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-sm font-semibold text-ink-600">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-brand-500">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
