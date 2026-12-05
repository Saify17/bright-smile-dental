import { useMemo, useState } from 'react'
import { cancelBooking, fmtDate, fmtTime, getBookings } from '../lib/store'
import { FIREBASE_NOTE } from '../lib/firebase'

// Staff demo panel — no login in the demo (same as the salon sample).
// In production this sits behind staff sign-in; see src/lib/firebase.js.
export default function AdminPanel({ onBack, onReadOnly }) {
  const [filter, setFilter] = useState('all')
  const [bookings, setBookings] = useState(getBookings())
  const [notice, setNotice] = useState('')

  const stats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    const active = bookings.filter((b) => b.status === 'confirmed')
    const upcoming = active.filter((b) => b.date >= today)
    const byService = {}
    active.forEach((b) => { byService[b.serviceName] = (byService[b.serviceName] || 0) + 1 })
    const topService = Object.entries(byService).sort((a, b) => b[1] - a[1])[0]
    return {
      today: active.filter((b) => b.date === today).length,
      upcoming: upcoming.length,
      cancelled: bookings.filter((b) => b.status === 'cancelled').length,
      topService: topService ? `${topService[0]} (${topService[1]})` : '—',
    }
  }, [bookings])

  const shown = bookings.filter((b) => {
    if (filter === 'all') return true
    if (filter === 'today') return b.date === new Date().toISOString().slice(0, 10) && b.status === 'confirmed'
    if (filter === 'upcoming') return b.date >= new Date().toISOString().slice(0, 10) && b.status === 'confirmed'
    return b.status === filter
  })

  function cancel(ref) {
    cancelBooking(ref)
    setBookings(getBookings())
    setNotice(`Booking ${ref} cancelled.`)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onBack} className="text-sm font-bold text-brand-700 hover:underline">← Back to the website</button>
        {onReadOnly && (
          <button onClick={onReadOnly} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-700 ring-1 ring-ink-200 hover:bg-sand-50">
            Read-only view →
          </button>
        )}
      </div>
      <h1 className="mt-3 font-serif text-3xl text-ink-900">Staff — Appointments</h1>
      <p className="mt-1 text-sm text-ink-500">{FIREBASE_NOTE}</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ['Today', stats.today],
          ['Upcoming', stats.upcoming],
          ['Cancelled', stats.cancelled],
          ['Most booked', stats.topService],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-ink-100">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-400">{label}</p>
            <p className="mt-1 font-serif text-2xl text-ink-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {[
          ['all', 'All bookings'],
          ['today', 'Today'],
          ['upcoming', 'Upcoming'],
          ['cancelled', 'Cancelled'],
        ].map(([v, label]) => (
          <button
            key={v}
            onClick={() => setFilter(v)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${filter === v ? 'bg-brand-600 text-white' : 'bg-white text-ink-700 ring-1 ring-ink-200'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {notice && <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">{notice}</p>}

      {shown.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-md ring-1 ring-ink-100">
          <p className="font-serif text-xl text-ink-900">No bookings in this view yet.</p>
          <p className="mt-2 text-sm text-ink-500">Bookings made on this site appear here. Try the booking form on the home page first.</p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md ring-1 ring-ink-100">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink-100 bg-sand-50 text-xs uppercase tracking-wider text-ink-500">
                <th className="px-4 py-3">Ref</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Notes</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((b) => (
                <tr key={b.ref} className="border-b border-ink-50 last:border-0">
                  <td className="px-4 py-3 font-mono font-bold text-brand-700">{b.ref}</td>
                  <td className="px-4 py-3">
                    <span className="block font-semibold text-ink-900">{b.name}</span>
                    <span className="text-xs text-ink-500">{b.isNew === 'new' ? 'New patient' : 'Returning'}</span>
                  </td>
                  <td className="px-4 py-3">{b.serviceName}</td>
                  <td className="px-4 py-3">
                    <span className="block">{fmtDate(b.date)}</span>
                    <span className="text-xs text-ink-500">{fmtTime(b.time)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="block">{b.phone}</span>
                    <span className="text-xs text-ink-500">{b.email}</span>
                  </td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-ink-500">{b.notes || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${b.status === 'confirmed' ? 'bg-brand-100 text-brand-800' : 'bg-red-100 text-red-700'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {b.status === 'confirmed' && (
                      <button onClick={() => cancel(b.ref)} className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100">
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
