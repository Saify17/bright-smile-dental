import hero from '../assets/hero.jpg'
import officeModern from '../assets/office-modern.jpg'
import officeOperatory from '../assets/office-operatory.jpg'
import officeTeal from '../assets/office-teal.jpg'
import treatment1 from '../assets/treatment-1.jpg'
import treatment2 from '../assets/treatment-2.jpg'
import treatment3 from '../assets/treatment-3.jpg'
import treatment4 from '../assets/treatment-4.jpg'
import xray from '../assets/xray.jpg'
import surgery from '../assets/surgery.jpg'
import dentist1 from '../assets/dentist-1.jpg'
import dentist2 from '../assets/dentist-2.jpg'
import smileWoman from '../assets/smile-woman.jpg'
import avatar1 from '../assets/avatar-1.jpg'
import avatar2 from '../assets/avatar-2.jpg'
import avatar3 from '../assets/avatar-3.jpg'
import svcCrowns from '../assets/svc-crowns.jpg'
import svcRootcanal from '../assets/svc-rootcanal.jpg'
import svcKids from '../assets/svc-kids.jpg'
import gallery3 from '../assets/gallery-3.jpg'
import gallery4 from '../assets/gallery-4.jpg'
import aboutImg from '../assets/about.jpg'

export const IMAGES = {
  hero,
  officeModern,
  officeOperatory,
  officeTeal,
  treatment1,
  treatment2,
  treatment3,
  treatment4,
  xray,
  surgery,
  dentist1,
  dentist2,
  smileWoman,
  avatar1,
  avatar2,
  avatar3,
  svcCrowns,
  svcRootcanal,
  svcKids,
  gallery3,
  gallery4,
  aboutImg,
}

// Prices are real 2026 US starting prices (before insurance), checked Dec 2026
// against CareCredit / DenScore / DentalCostFinder / CostCalculator guides:
// crown porcelain ~$1,399 avg; implant complete $3,000–$6,000; Invisalign
// $3,000–$8,500; in-office whitening $300–$1,000; cleaning $75–$200;
// composite filling ~$226 avg; root canal $700–$1,500; emergency exam $100–$250.
export const SERVICES = [
  {
    id: 'cleaning',
    name: 'Cleaning & Exam',
    price: 149,
    priceNote: 'New patients $99',
    duration: '60 min',
    image: treatment3,
    tag: 'Most popular',
    blurb: 'A gentle clean, full exam and digital X-rays — twice a year, every year.',
    what: 'Plaque and tartar removed, teeth polished, dentist checks for cavities and gum disease.',
    goodFor: 'Everyone — especially if it has been over a year.',
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    price: 499,
    priceNote: 'In-office, one visit',
    duration: '60 min',
    image: smileWoman,
    tag: 'Same-day results',
    blurb: 'Up to 8 shades brighter in one visit. Coffee and wine stains, gone.',
    what: 'Gums protected, professional gel applied, light-activated. Take-home kit included.',
    goodFor: 'Weddings, interviews, photos — or a fresh start.',
  },
  {
    id: 'invisalign',
    name: 'Invisalign Clear Aligners',
    price: 4995,
    priceNote: 'From — free consult',
    duration: 'Free consult',
    image: xray,
    tag: 'No metal braces',
    blurb: 'Clear, removable aligners. No brackets, no wires, no one noticing.',
    what: 'A 3D scan maps your smile; you see the result before you start.',
    goodFor: 'Adults and teens who want straight teeth without metal.',
  },
  {
    id: 'implants',
    name: 'Dental Implants',
    price: 3995,
    priceNote: 'From, per implant — post + crown',
    duration: 'Consult first',
    image: surgery,
    tag: 'Permanent fix',
    blurb: 'A permanent new tooth that looks, feels and chews like the real thing.',
    what: 'A titanium post heals in the jaw, then gets a custom crown.',
    goodFor: 'Anyone missing teeth who wants a fix that lasts decades.',
  },
  {
    id: 'fillings',
    name: 'Tooth-Colored Fillings',
    price: 245,
    priceNote: 'From, per tooth',
    duration: '45 min',
    image: treatment1,
    tag: 'No silver',
    blurb: 'Cavities fixed with fillings matched to your tooth colour.',
    what: 'Decay removed, tooth restored with a natural-looking filling.',
    goodFor: 'A cavity, a chip, or an old silver filling to replace.',
  },
  {
    id: 'crowns',
    name: 'Porcelain Crowns',
    price: 1295,
    priceNote: 'Porcelain, from',
    duration: '2 visits',
    image: svcCrowns,
    tag: 'Natural match',
    blurb: 'A damaged tooth rebuilt with a porcelain crown made to match.',
    what: 'A digital scan, a custom porcelain crown, fitted in two visits.',
    goodFor: 'Cracked, worn or heavily filled teeth.',
  },
  {
    id: 'root-canal',
    name: 'Root Canal Therapy',
    price: 995,
    priceNote: 'From',
    duration: '60–90 min',
    image: officeOperatory,
    tag: 'Saves the tooth',
    blurb: 'Save an infected tooth and stop the ache — calmly, nearly painlessly.',
    what: 'The infected nerve is cleaned out, the tooth sealed and crowned.',
    goodFor: 'A tooth that throbs at night or hurts when you chew.',
  },
  {
    id: 'emergency',
    name: 'Emergency Care',
    price: 149,
    priceNote: 'Exam — same day',
    duration: 'Same day',
    image: treatment4,
    tag: 'Call now',
    blurb: 'Toothache, broken tooth, lost crown — we fit you in today.',
    what: 'We find the cause fast, stop the pain, fix what we can on the spot.',
    goodFor: 'Pain, swelling, a knocked-out or broken tooth.',
  },
  {
    id: 'kids',
    name: "Kids' Dentistry",
    price: 119,
    priceNote: 'Exam + cleaning, ages 3–12',
    duration: '45 min',
    image: svcKids,
    tag: 'Gentle first visits',
    blurb: 'Slow, friendly first visits. Kids leave asking when they come back.',
    what: 'A gentle cleaning, exam and fluoride — at your child’s pace.',
    goodFor: 'First visits, checkups, sealants, nervous kids.',
  },
]

export const DENTISTS = [
  {
    name: 'Dr. Maya Patel, DDS',
    role: 'General & Cosmetic Dentistry',
    image: dentist1,
    years: '12 years in practice',
    school: 'UT Health San Antonio, School of Dentistry',
    bio: 'Leads the practice. Cosmetic work, gentle care, judgment-free visits.',
    focus: ['Whitening & veneers', 'Invisalign'],
  },
  {
    name: 'Dr. Daniel Carter, DDS',
    role: 'Implants & Oral Surgery',
    image: dentist2,
    years: '15 years in practice',
    school: 'Texas A&M College of Dentistry, Dallas',
    bio: 'Implants, extractions and root canals — calm, quick and honest.',
    focus: ['Dental implants', 'Root canals'],
  },
  {
    name: 'Dr. Sofia Ramirez, DMD',
    role: 'Family & Pediatric Dentistry',
    image: svcRootcanal,
    years: '9 years in practice',
    school: 'University of Texas School of Dentistry, Houston',
    bio: 'Our kids’ dentist. Slow first visits, and a treasure box at the end.',
    focus: ["Kids' checkups", 'Sealants'],
  },
]

export const REVIEWS = [
  {
    name: 'Sarah Nguyen',
    avatar: avatar2,
    rating: 5,
    service: 'Cleaning & Exam',
    text: 'I had not been to a dentist in four years and I was dreading it. Dr. Patel never once made me feel bad — in and out in an hour, zero pain.',
  },
  {
    name: 'Marcus Bell',
    avatar: avatar1,
    rating: 5,
    service: 'Teeth Whitening',
    text: 'Booked online at 9 am, whitened by lunch. The price was exactly what the website said — no surprise add-ons.',
  },
  {
    name: 'Emily Rodriguez',
    avatar: avatar3,
    rating: 5,
    service: "Kids' Dentistry",
    text: 'My 6-year-old used to cry at the word dentist. Dr. Ramirez spent twenty minutes just talking with her first. Now she asks when her next visit is.',
  },
  {
    name: 'James Whitfield',
    avatar: null,
    initials: 'JW',
    rating: 5,
    service: 'Dental Implants',
    text: 'Two implants, and the whole plan was explained in plain English first — cost, timeline, everything. It feels like my own tooth.',
  },
  {
    name: 'David Kim',
    avatar: null,
    initials: 'DK',
    rating: 4,
    service: 'Emergency Care',
    text: 'Broke a tooth on a Saturday morning. They got me in at 11 and fixed it the same day.',
  },
]

export const INSURANCE = [
  'Delta Dental',
  'Cigna',
  'Aetna',
  'MetLife',
  'Humana',
  'UnitedHealthcare',
  'Guardian',
  'Blue Cross Blue Shield',
]

export const MEMBERSHIP = {
  individual: 299,
  family: 549,
  includes: [
    '2 cleanings, exams & X-rays a year',
    '20% off all other treatments',
    'Free emergency exams',
    'No waiting periods, no yearly maximums',
  ],
}

export const HOURS = [
  { day: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
]

export const FAQS = [
  {
    q: 'Do you take my insurance?',
    a: 'We are in-network with Delta Dental, Cigna, Aetna, MetLife, Humana, UnitedHealthcare, Guardian and Blue Cross Blue Shield — and most other PPO plans. We verify your coverage free, before your visit.',
  },
  {
    q: 'What if I do not have insurance?',
    a: 'Our new-patient special is $99 for an exam, cleaning and X-rays. Membership is $299 a year: two cleanings, exams and X-rays, plus 20% off everything else. CareCredit 0% for 12 months is available too.',
  },
  {
    q: 'I am nervous about the dentist. Can you help?',
    a: 'About half our new patients arrive anxious. We go at your pace, explain everything first, and offer nitrous oxide for longer visits. You can stop us at any time.',
  },
  {
    q: 'Do you see children?',
    a: 'Yes, from age 3. First visits are slow and friendly — a ride in the chair, a look at the tools, cleaning only when your child is ready. Every visit ends with a prize.',
  },
  {
    q: 'What counts as a dental emergency?',
    a: 'Severe pain, swelling, a knocked-out or broken tooth, or bleeding that will not stop. We hold same-day slots every weekday. A knocked-out tooth: keep it moist and get here fast.',
  },
  {
    q: 'Where do I park?',
    a: 'Free parking behind the building, off Live Oak Street. Second floor with elevator access; the 801 bus stops two minutes away.',
  },
]

export const GALLERY = [
  { image: officeModern, caption: 'Treatment room 2' },
  { image: officeTeal, caption: 'Treatment room 1' },
  { image: gallery3, caption: 'A checkup in progress' },
  { image: gallery4, caption: 'Treatment room 4' },
]

export const NEW_PATIENT_SPECIAL = {
  price: 99,
  was: 249,
  includes: 'Exam, cleaning & X-rays',
}

export const ABOUT = {
  image: aboutImg,
  title: 'A small clinic with a calm way of doing things',
  text: 'Bright Smile is a three-dentist practice on South Congress. No upselling, no jargon, no surprises — just honest dentistry, priced up front.',
  stats: [
    { value: '12+', label: 'Years average experience' },
    { value: '2,400+', label: 'Five-star reviews' },
    { value: 'Same day', label: 'Emergency slots' },
  ],
}
