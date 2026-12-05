// Firebase-ready admin path (NOT wired up in the demo).
//
// The live site stores bookings in localStorage (see src/lib/store.js) so the
// demo works with zero setup. To switch the same booking + admin screens to
// real Firebase Firestore:
//
//   1. Create a Firebase project and a Firestore database.
//   2. npm install firebase
//   3. Copy your web-app config into src/lib/firebaseConfig.js:
//        export const firebaseConfig = { apiKey, authDomain, projectId, ... }
//   4. Uncomment the code below and replace the store.js calls in
//      Booking.jsx / AdminPanel.jsx with these functions — the booking
//      objects have the same shape ({ ref, serviceId, serviceName, date,
//      time, name, phone, email, isNew, notes, status, createdAt }).
//   5. Add Firestore rules so only staff can read/write the `bookings`
//      collection (e.g. require Firebase Auth, or a simple admin custom
//      claim). Do NOT ship open read/write rules to production.
//
// import { initializeApp } from 'firebase/app'
// import {
//   getFirestore, collection, addDoc, getDocs, query, orderBy,
//   doc, updateDoc, where,
// } from 'firebase/firestore'
// import { firebaseConfig } from './firebaseConfig'
//
// const app = initializeApp(firebaseConfig)
// const db = getFirestore(app)
// const col = collection(db, 'bookings')
//
// export async function addBookingFb(booking) {
//   const ref = await addDoc(col, { ...booking, status: 'confirmed', createdAt: new Date().toISOString() })
//   return { ...booking, id: ref.id }
// }
//
// export async function getBookingsFb() {
//   const snap = await getDocs(query(col, orderBy('date'), orderBy('time')))
//   return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
// }
//
// export async function cancelBookingFb(id) {
//   await updateDoc(doc(db, 'bookings', id), { status: 'cancelled' })
// }

export const FIREBASE_READY = false
export const FIREBASE_NOTE =
  'Demo mode: bookings save in this browser only. See src/lib/firebase.js for the Firestore switch-on steps.'
