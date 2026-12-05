// Demo booking store: localStorage-backed. The same shape is what the
// Firebase path (src/lib/firebase.js) reads/writes once it is switched on.
const KEY = 'bsd_bookings_v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

function save(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function getBookings() {
  return load().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
}

export function addBooking(booking) {
  const list = load()
  const ref = `BSD-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
  const item = { ...booking, ref, status: 'confirmed', createdAt: new Date().toISOString() }
  list.push(item)
  save(list)
  return item
}

export function cancelBooking(ref) {
  const list = load()
  const item = list.find((b) => b.ref === ref)
  if (item) item.status = 'cancelled'
  save(list)
  return item
}

// --- Availability ---------------------------------------------------------
// Deterministic pseudo-random "already booked" slots so the demo feels real:
// the same date always shows the same taken slots.
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export function daySlots(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const day = d.getDay()
  if (day === 0) return [] // Sundays closed
  const open = day === 6 ? 9 : 8
  const close = day === 6 ? 14 : 17
  const slots = []
  for (let h = open; h < close; h++) {
    for (const m of [0, 30]) {
      if (h === close - 1 && m === 30 && day !== 6) {
        // last weekday slot 4:30 PM so a 60-min visit ends by 5:30
      }
      const time = `${String(h).padStart(2, '0')}:${m === 0 ? '00' : '30'}`
      const taken = hash(dateStr + time) % 100 < 32 // ~1 in 3 pre-booked
      slots.push({ time, taken })
    }
  }
  // Drop the 4:30 PM weekday slot for 60-min visits ending after close.
  return slots.filter((s) => !(day !== 6 && s.time === '16:30'))
}

export function isSlotTaken(dateStr, time) {
  const booked = load().some(
    (b) => b.date === dateStr && b.time === time && b.status === 'confirmed',
  )
  if (booked) return true
  return daySlots(dateStr).find((s) => s.time === time)?.taken ?? true
}

export function nextDays(n = 14) {
  const out = []
  const d = new Date()
  d.setDate(d.getDate() + 1) // bookings start tomorrow
  while (out.length < n) {
    const iso = d.toISOString().slice(0, 10)
    out.push({ iso, day: d.getDay(), label: d.toLocaleDateString('en-US', { weekday: 'short' }), num: d.getDate(), month: d.toLocaleDateString('en-US', { month: 'short' }) })
    d.setDate(d.getDate() + 1)
  }
  return out
}

export function fmtTime(t) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hh = h % 12 === 0 ? 12 : h % 12
  return `${hh}:${m === 0 ? '00' : '30'} ${ampm}`
}

export function fmtDate(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}
