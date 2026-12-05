import { useState } from 'react'
import { PHONE_DISPLAY, PHONE_TEL } from '../lib/config'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#dentists', label: 'Our dentists' },
  { href: '#insurance', label: 'Insurance' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit us' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header({ onBook }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40">
      {/* Top strip — the Aspen/cheberko pattern: reason + phone + book, always visible */}
      <div className="bg-ink-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-xs sm:text-sm">
          <p className="font-semibold">
            <span className="mr-2 inline-block rounded-full bg-sun-400 px-2 py-0.5 text-[11px] font-bold text-ink-900">NEW PATIENTS</span>
            $99 exam, cleaning &amp; X-rays — first visit
          </p>
          <div className="flex items-center gap-4">
            <span className="hidden text-white/80 md:inline">Mon–Fri 8–5 · Sat 9–2</span>
            <a href={PHONE_TEL} className="font-bold underline decoration-brand-300 underline-offset-2">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
      {/* Main header */}
      <div className="border-b border-ink-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-xl text-white">🦷</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-bold text-ink-900 sm:text-xl">Bright Smile Dental</span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-700">Austin, Texas · South Congress</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-ink-700 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-brand-700">{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={PHONE_TEL}
              className="hidden rounded-full border border-brand-600 px-4 py-2 text-sm font-bold text-brand-700 hover:bg-brand-50 sm:block"
            >
              {PHONE_DISPLAY}
            </a>
            <button
              onClick={onBook}
              className="whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700 sm:px-5"
            >
              Book online
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="rounded-lg border border-ink-200 px-3 py-2 text-ink-700 lg:hidden"
              aria-label="Menu"
            >
              ☰
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-ink-100 bg-white px-4 py-3 lg:hidden">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-sm font-semibold text-ink-700 hover:bg-brand-50"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
