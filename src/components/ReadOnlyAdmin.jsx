import { useMemo, useState } from 'react'
import { fmtDate, fmtTime, getBookings } from '../lib/store'

// Read-only admin view — the Basic tier of the Firebase gig:
// buyers can SEE every form submission in a clean table, with no way to
// edit, cancel or delete anything from this page. No action buttons at all.
// Bookings come from the same store as the staff panel (localStorage in the
// demo; Firestore once the Firebase path in src/lib/firebase.js is on).
export default function ReadOnlyAdmin({ onBack, onStaffAdmin }) {
  const [bookings] = useState(getBookings())
  const [query, setQuery] = useState('')

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return bookings
    return bookings.filter((b) =>
      [b.ref, b.name, b.serviceName, b.phone, b.email, b.notes || '']
        .join(' ')
        .toLowerCase()
        .includes(q),
    )
  }, [bookings, query])

  const confirmed = bookings.filter((b) => b.status === 'confirmed').length

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <button onClick={onBack} className="text-sm font-bold text-brand-700 hover:underline">← Back to the website</button>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl text-ink-900">Appointments — Read-only view</h1>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">
            Every booking submitted through the website, in one place. This view is
            read-only: entries can be viewed and searched, but not edited, cancelled
            or deleted. To manage bookings, use the staff admin panel.
          </p>
        </div>
        <span className="rounded-full bg-brand-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-800">
          Read-only
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <p className="text-sm font-semibold text-ink-700">
          {bookings.length} submission{bookings.length === 1 ? '' : 's'} · {confirmed} confirmed
        </p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, service, phone or email…"
          className="min-w-64 flex-1 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:ring-2 focus:ring-brand-500 sm:max-w-sm"
        />
        <button
          onClick={onStaffAdmin}
          className="rounded-full bg-ink-900 px-4 py-2 text-sm font-bold text-white hover:bg-ink-800"
        >
          Open staff admin →
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-md ring-1 ring-ink-100">
          <p className="font-serif text-xl text-ink-900">
            {bookings.length === 0 ? 'No submissions yet.' : 'No submissions match your search.'}
          </p>
          <p className="mt-2 text-sm text-ink-500">
            {bookings.length === 0
              ? 'Bookings made on this site appear here automatically.'
              : 'Try a different name, service or phone number.'}
          </p>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-xs text-ink-400">
        Read-only view · {bookings.length} total submission{bookings.length === 1 ? '' : 's'} · Demo stores bookings in this browser (localStorage); with Firebase on, the same list reads from Firestore.
      </p>
    </div>
  )
}
