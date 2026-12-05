# Bright Smile Dental — Austin, TX (Fiverr portfolio sample)

## v2 rebuild (2026-12-04)
- Real 2026 US prices: Cleaning & Exam $149, Whitening $499, Invisalign from $4,995, Implants from $3,995, Fillings from $245, Porcelain Crowns from $1,295, Root Canal from $995, Emergency $149, Kids $119. New-patient special $99 (was $249) and membership $299/$549 kept (already realistic). Sources: CareCredit / DenScore / DentalCostFinder / CostCalculator guides, Dec 2026.
- Sleek + less text: one-line blurbs, short bios/reviews/FAQs, py-20/24 spacing, 3-col services grid (9 cards — fillings and crowns split).
- Hero: arch-masked photo with gradient ring, floating glass cards, gradient headline, trust marquee, subtle parallax + pointer tilt.
- Animations: scroll-reveal, hover lift, floating badges, gallery lightbox, marquee. New About section. All sections complete.
- Distinct photo per card/section (zero repeats); Dr. Ramirez now has a real face-visible photo.
- Deploy zip: `dental-clinic-v2-dist.zip` (redeploy to the SAME Netlify site bejewelled-rugelach-d4535d.netlify.app).

A fictional US dental clinic website with online appointment booking, built as a
gig sample for US clients. React 19 + Vite + Tailwind v4. No backend needed for
the demo — bookings save in the browser (localStorage).

## What it does

- **3-step online booking** — pick a service (reason first, like Aspen Dental),
  pick a day (next 14 days, Sundays closed), pick a time slot (pre-booked slots
  struck through), enter details, get a confirmation with a booking reference
  (e.g. `BSD-X7K2P`). Form validation, free cancellation note, "your visits"
  list on the same page.
- **Services with prices up front** — 8 services (cleaning, whitening,
  Invisalign, implants, fillings & crowns, root canal, emergency, kids) with
  USD prices, duration, and an expandable "What happens?" explanation in plain
  language.
- **$99 new-patient special** (exam + cleaning + X-rays, was $249) in the top
  bar, hero and a dedicated banner.
- **Insurance & payment** — 8 in-network plans named, a $299/yr membership plan
  for uninsured patients, CareCredit 0% financing, HSA/FSA.
- **Meet the team** — 3 dentists with photos, credentials and specialties.
- **Reviews** — 5 patient reviews, 4.9★ from 2,400+ Google reviews.
- **Office gallery, hours & location** — South Congress, Austin; hours,
  parking note, first-visit walkthrough, FAQ accordion.
- **Staff admin panel** (footer → "Staff admin") — stats, filters
  (today / upcoming / cancelled), cancel bookings. No login in the demo.
- **Read-only admin view** (from the staff panel → "Read-only view") — a
  clean list of every booking submission with search, and no edit / cancel /
  delete controls at all. This is the Basic-tier deliverable of the Firebase
  gig: buyers can see submissions without opening any console.
- **Sticky mobile bar** — Call / Book online, always visible on phones.

## Competitor patterns applied

Researched Dec 2026 (Tend, Aspen Dental, Gentle Dental, Western Dental, ATX
Family Dental, Chadha & Co, Dentologie — via Whitepeak, DoctorsInternet,
Cheberko, Rainey roundups): booking path on every page; phone number repeated
(header, hero, contact, footer); ask the reason for the visit *before* the
form; insurance and payment stated up front; a new-patient special with a flat
price; new vs returning patient split; real dentist faces; 4 taps to an open
time slot as the benchmark.

## Photos

16 real photos, every one viewed before use (Unsplash + Openverse, commercial
licence). 0 watermarks. People photos are modest (scrubs / white coats /
headshots). Rejected: watermarked images, a graphic mouth close-up, dated
clinic photos, a 1914 clinic photo, kids-classroom photos, a cartoon drawing.

## Run / build

```bash
npm install
npm run dev      # local preview
npm run build    # production build -> dist/
```

## Deploy

Upload `dental-clinic-dist.zip` (built from `dist/`) to Netlify Drop.

## v4 — hero S3: full-width photo + left-to-right dark gradient (2026-12-05)
- Saify's corrected pick: he first said S2, then stopped that build ("stop stop") and corrected — "this one ... sory it was S3". S3 = full-width operatory photo with a dark gradient running left to right, no hard edge, text on the left. Matches `preview-dental-hero-S3.png`.
- Rewrote `src/components/Hero.jsx`: full-bleed `<img>` (same `hero.jpg`), `.hero-s3-gradient` overlay in `src/index.css` (desktop: rgba(11,30,29,0.94) → 0 by 88%; mobile: darker across the whole width for readability). Removed the v3 `.hero-feather` class, the arch mask, the teal ring, glow blobs, pointer tilt and scroll parallax (no photo wrapper left to tilt). Floating cards (4.9★ / Next opening today) were NOT carried over — the approved S3 preview has none; re-adding them is a one-line change if Saify wants them back.
- Verified with Playwright (dist/ via http.server): build clean (419ms), gradient confirmed in computed styles, img spans full hero width on desktop (1440px) and mobile (390px), text readable on the left, booking panel opens, 0 console errors, 0 failed requests, 0 horizontal overflow on both. Screenshots viewed: `verify-v4-hero-desktop.png`, `verify-v4-hero-mobile.png`, `verify-v4-booking.png`. Deploy zip: `dental-clinic-v4-dist.zip` (3,089,729 B, 26 files). Redeploy to the SAME site (bejewelled-rugelach-d4535d.netlify.app).
- Note: the About section image still uses an arch frame (`Sections.jsx`) — untouched, out of scope.

## v3 — hero image, no shape (2026-12-05, preview only, not deployed)
- Saify: make the hero like the Ember & Oak / Glow Salon heroes — transparent or soft edges.
- Chose **feathered edges** (Glow style): the operatory room photo is an interior, so a transparent-PNG cutout would not read well. New `.hero-feather` class in `src/index.css` — radial-gradient mask (ellipse 94% 92%, #000 58% → transparent 97%) fades the photo into the dark green hero background on all sides.
- Removed: arch mask (`rounded-t-[999px]`), teal gradient ring, floor shadow under the arch. Floating cards kept (4.9 out of 5, Next opening today); pointer tilt + scroll parallax kept on the photo wrapper.
- Verified with Playwright (dist/ via vite preview): build clean, mask confirmed in computed styles, border-radius 0, box-shadow none, no arch left in the hero section, booking panel opens, 0 console errors, 0 failed requests, 0 overflow desktop (1440px) + mobile (390px). Preview screenshots: `preview-v3-hero-desktop.png`, `preview-v3-hero-mobile.png`. Deploy zip: `dental-clinic-v3-dist.zip` (3,090,343 B, 26 files). Redeploy to the SAME site only after Saify OKs the preview.
- Note: the About section image still uses an arch frame (`Sections.jsx`) — untouched, out of scope for v3.

## Switching bookings to Firebase

Demo mode stores bookings in localStorage only. To use real Firestore, follow
the steps in `src/lib/firebase.js` (install `firebase`, add your config, swap
the store calls — booking objects have the same shape). Add Firestore rules so
only staff can read/write `bookings`; never ship open rules.

## Placeholders (swap before presenting as real client work)

- Phone `(512) 555-0142` and email `hello@brightsmileatx.com` — see
  `src/lib/config.js`.
- The clinic, dentists, prices and reviews are fictional.
