import { useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Booking from './components/Booking'
import { About, Faq, Gallery, Insurance, Reviews, Services, Team, Visit, WhyUs } from './components/Sections'
import AdminPanel from './components/AdminPanel'
import ReadOnlyAdmin from './components/ReadOnlyAdmin'
import Footer, { MobileBar } from './components/Footer'

export default function App() {
  const [view, setView] = useState('site')
  const [presetService, setPresetService] = useState('cleaning')
  const [bookingKey, setBookingKey] = useState(0)
  const bookingRef = useRef(null)

  function goBook(serviceId) {
    if (serviceId) {
      setPresetService(serviceId)
      setBookingKey((k) => k + 1) // remount Booking so it picks up the preset
    }
    setView('site')
    requestAnimationFrame(() => {
      bookingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-sand-50 font-sans text-ink-900">
        <AdminPanel onBack={() => setView('site')} onReadOnly={() => setView('readonly')} />
      </div>
    )
  }

  if (view === 'readonly') {
    return (
      <div className="min-h-screen bg-sand-50 font-sans text-ink-900">
        <ReadOnlyAdmin onBack={() => setView('site')} onStaffAdmin={() => setView('admin')} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sand-50 font-sans text-ink-900">
      <Header onBook={() => goBook()} />
      <main className="pb-20 lg:pb-0">
        <Hero onBook={() => goBook()} />

        {/* Booking — directly under the hero, like Aspen/Tend: reason first */}
        <section ref={bookingRef} id="book" className="mx-auto -mt-6 max-w-5xl scroll-mt-32 px-4 pb-4">
          <Booking key={bookingKey} presetService={presetService} />
        </section>

        <Services onPick={(id) => goBook(id)} />
        <About />
        <WhyUs />
        <Insurance />
        <Team />
        <Reviews />
        <Gallery />
        <Visit />
        <Faq />

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-20">
          <div className="rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-6 py-12 text-center text-white shadow-xl shadow-brand-600/20 sm:px-10">
            <h2 className="font-serif text-3xl sm:text-4xl">Your smile deserves a calm first visit.</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              $99 exam, cleaning &amp; X-rays for new patients. Book online — pick your time, no phone call needed.
            </p>
            <button
              onClick={() => goBook()}
              className="mt-6 rounded-full bg-white px-8 py-3.5 font-bold text-brand-800 hover:bg-brand-50"
            >
              Book your visit →
            </button>
          </div>
        </section>
      </main>
      <Footer onAdmin={() => setView('admin')} onBook={() => goBook()} />
      <MobileBar onBook={() => goBook()} />
    </div>
  )
}
