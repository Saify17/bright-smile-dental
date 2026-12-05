import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../lib/config'
import { HOURS } from '../data/clinic'

export default function Footer({ onAdmin, onBook }) {
  return (
    <footer className="bg-ink-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-serif text-xl font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-lg">🦷</span>
            Bright Smile Dental
          </p>
          <p className="mt-3 text-sm text-white/70">
            Gentle, modern dentistry on South Congress, Austin. Accepting new patients — book online in under a minute.
          </p>
          <p className="mt-3 text-sm text-white/70">{ADDRESS}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brand-300">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><a href={PHONE_TEL} className="hover:text-white">{PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li>Emergency? Call — same-day slots held daily.</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brand-300">Hours</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-4"><span>{h.day}</span><span>{h.time}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-brand-300">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><button onClick={onBook} className="hover:text-white">Book an appointment</button></li>
            <li><a href="#services" className="hover:text-white">Services &amp; prices</a></li>
            <li><a href="#insurance" className="hover:text-white">Insurance &amp; membership</a></li>
            <li><a href="#reviews" className="hover:text-white">Patient reviews</a></li>
            <li><button onClick={onAdmin} className="hover:text-white">Staff admin →</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/50">
          <p>© 2026 Bright Smile Dental, Austin, TX. All rights reserved.</p>
          <p>Demo website — fictional clinic. Phone and email are placeholders.</p>
        </div>
      </div>
    </footer>
  )
}

export function MobileBar({ onBook }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink-100 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden">
      <a href={PHONE_TEL} className="rounded-full border-2 border-brand-600 py-3 text-center text-sm font-bold text-brand-700">
        📞 Call {PHONE_DISPLAY}
      </a>
      <button onClick={onBook} className="rounded-full bg-brand-600 py-3 text-sm font-bold text-white">
        Book online
      </button>
    </div>
  )
}
