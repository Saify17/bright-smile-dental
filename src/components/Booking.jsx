import { useState } from 'react'
import { SERVICES } from '../data/clinic'
import { addBooking, daySlots, fmtDate, fmtTime, getBookings, isSlotTaken, nextDays } from '../lib/store'
import { PHONE_DISPLAY, PHONE_TEL } from '../lib/config'

const DAYS = nextDays(14)

export default function Booking({ presetService, onBooked }) {
  const [serviceId, setServiceId] = useState(presetService || 'cleaning')
  const [date, setDate] = useState(DAYS[0].iso)
  const [time, setTime] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', isNew: 'new', notes: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null)
  const [myVisits, setMyVisits] = useState(getBookings().filter((b) => b.status === 'confirmed'))

  const service = SERVICES.find((s) => s.id === serviceId)
  const day = DAYS.find((d) => d.iso === date)
  const slots = date ? daySlots(date) : []

  function submit(e) {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.'
    if (!/^[+()\-.\s\d]{7,}$/.test(form.phone.trim())) errs.phone = 'Please enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email.'
    if (!time) errs.time = 'Please pick a time slot above.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    const saved = addBooking({
      serviceId,
      serviceName: service.name,
      date,
      time,
      price: service.price,
      ...form,
    })
    setDone(saved)
    setMyVisits(getBookings().filter((b) => b.status === 'confirmed'))
    if (onBooked) onBooked(saved)
  }

  if (done) {
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow-xl ring-1 ring-brand-100 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-3xl text-white">✓</div>
        <h3 className="mt-4 font-serif text-3xl text-ink-900">You are booked in!</h3>
        <p className="mt-2 text-ink-600">
          {done.serviceName} with Bright Smile Dental on <strong className="text-ink-900">{fmtDate(done.date)}</strong> at{' '}
          <strong className="text-ink-900">{fmtTime(done.time)}</strong>.
        </p>
        <div className="mx-auto mt-5 max-w-sm rounded-2xl bg-brand-50 p-4 text-left text-sm text-ink-700">
          <p><span className="font-semibold">Booking reference:</span> <span className="font-mono font-bold text-brand-700">{done.ref}</span></p>
          <p className="mt-1"><span className="font-semibold">Patient:</span> {done.name} ({done.isNew === 'new' ? 'New patient' : 'Returning patient'})</p>
          <p className="mt-1"><span className="font-semibold">Price:</span> from ${done.price}{done.serviceId === 'cleaning' && done.isNew === 'new' ? ' — new-patient special $99 applies at checkout' : ''}</p>
          <p className="mt-1"><span className="font-semibold">Confirmation:</span> we will text {done.phone} and email {done.email}.</p>
        </div>
        <p className="mt-4 text-sm text-ink-500">
          Running late or need to change it? Call us at <a className="font-semibold text-brand-700 underline" href={PHONE_TEL}>{PHONE_DISPLAY}</a> and quote your reference.
        </p>
        <button
          onClick={() => { setDone(null); setTime(null); setForm({ name: '', phone: '', email: '', isNew: 'new', notes: '' }) }}
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
        >
          Book another visit
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-brand-100 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-2xl text-ink-900 sm:text-3xl">Book an appointment</h3>
        <span className="text-sm font-semibold text-brand-700">Takes under a minute</span>
      </div>

      {/* Step 1 — reason for visit */}
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-ink-400">1 · What do you need?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setServiceId(s.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              serviceId === s.id
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-ink-200 bg-white text-ink-700 hover:border-brand-400'
            }`}
          >
            {s.name} · from ${s.price}
          </button>
        ))}
      </div>
      <p className="mt-3 rounded-xl bg-sand-100 px-4 py-3 text-sm text-ink-600">
        <strong className="text-ink-900">{service.name}</strong> — {service.blurb}{' '}
        <span className="text-ink-500">({service.duration})</span>
      </p>

      {/* Step 2 — date */}
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-ink-400">2 · Pick a day</p>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {DAYS.map((d) => (
          <button
            key={d.iso}
            type="button"
            disabled={d.day === 0}
            onClick={() => { setDate(d.iso); setTime(null) }}
            className={`min-w-[64px] shrink-0 rounded-2xl border px-2 py-3 text-center transition ${
              d.day === 0
                ? 'cursor-not-allowed border-ink-100 bg-sand-100 text-ink-300'
                : date === d.iso
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-ink-200 bg-white text-ink-700 hover:border-brand-400'
            }`}
          >
            <span className="block text-xs font-semibold">{d.label}</span>
            <span className="block font-serif text-xl leading-tight">{d.num}</span>
            <span className="block text-xs">{d.month}</span>
            {d.day === 0 && <span className="block text-[10px]">Closed</span>}
          </button>
        ))}
      </div>

      {/* Step 3 — time */}
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-ink-400">
        3 · Pick a time — {day ? fmtDate(date) : ''}
      </p>
      {day?.day === 0 ? (
        <p className="mt-2 text-sm text-ink-500">We are closed on Sundays. Please pick another day.</p>
      ) : (
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {slots.map((s) => {
            const taken = isSlotTaken(date, s.time)
            return (
              <button
                key={s.time}
                type="button"
                disabled={taken}
                onClick={() => setTime(s.time)}
                className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${
                  taken
                    ? 'cursor-not-allowed border-ink-100 bg-sand-100 text-ink-300 line-through'
                    : time === s.time
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-ink-200 bg-white text-ink-700 hover:border-brand-400'
                }`}
              >
                {fmtTime(s.time)}
              </button>
            )
          })}
        </div>
      )}
      {errors.time && <p className="mt-2 text-sm font-semibold text-red-600">{errors.time}</p>}

      {/* Step 4 — details */}
      <form onSubmit={submit} className="mt-6 border-t border-ink-100 pt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-400">4 · Your details</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-ink-700" htmlFor="bk-name">Full name *</label>
            <input
              id="bk-name"
              className="mt-1 w-full rounded-xl border border-ink-200 px-3 py-2.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="e.g. Alex Morgan"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-700" htmlFor="bk-phone">Phone *</label>
            <input
              id="bk-phone"
              className="mt-1 w-full rounded-xl border border-ink-200 px-3 py-2.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="(512) 555-0100"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {errors.phone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-700" htmlFor="bk-email">Email *</label>
            <input
              id="bk-email"
              className="mt-1 w-full rounded-xl border border-ink-200 px-3 py-2.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-ink-700" htmlFor="bk-type">Are you a new patient?</label>
            <select
              id="bk-type"
              className="mt-1 w-full rounded-xl border border-ink-200 bg-white px-3 py-2.5 outline-none focus:border-brand-500"
              value={form.isNew}
              onChange={(e) => setForm({ ...form, isNew: e.target.value })}
            >
              <option value="new">Yes, new patient</option>
              <option value="returning">No, returning patient</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-semibold text-ink-700" htmlFor="bk-notes">Anything we should know? (optional)</label>
            <textarea
              id="bk-notes"
              rows={2}
              className="mt-1 w-full rounded-xl border border-ink-200 px-3 py-2.5 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="e.g. Tooth hurts on the left side, I am nervous about needles…"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={!time}
          className="mt-5 w-full rounded-full bg-brand-600 py-3.5 text-base font-bold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-ink-200"
        >
          {time
            ? `Confirm ${service.name} — ${fmtDate(date)} at ${fmtTime(time)}`
            : 'Pick a time slot above to continue'}
        </button>
        <p className="mt-3 text-center text-xs text-ink-400">
          No payment now — pay at the office. We will confirm by text and email. Free cancellation up to 24 hours before.
        </p>
      </form>

      {myVisits.length > 0 && (
        <div className="mt-6 rounded-2xl bg-brand-50 p-4">
          <p className="text-sm font-bold text-ink-800">Your visits on this device</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-600">
            {myVisits.map((b) => (
              <li key={b.ref}>
                <span className="font-mono font-semibold text-brand-700">{b.ref}</span> — {b.serviceName}, {fmtDate(b.date)} at {fmtTime(b.time)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
