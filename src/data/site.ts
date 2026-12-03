export const site = {
  name: 'Epic Excel Pain Consultants',
  short: 'Epic Excel Pain Consultants',
  url: 'https://excelpainconsultants.com',
  phone: '724.304.4950',
  phoneHref: 'tel:+17243044950',
  email: 'info@excelpainconsultants.com',
  address: { street: '2777 Darlington Rd', city: 'Beaver Falls', state: 'PA', zip: '15010' },
  hours: 'Mon–Fri, 8:00 AM – 4:30 PM',
  years: '12+',
};

export type Service = { slug: string; title: string; short: string; text: string; image: string; icon: string };

export const services: Service[] = [
  {
    slug: 'pain-treatment-procedures',
    title: 'Pain Treatment & Procedures',
    short: 'Injections and advanced procedures',
    text: 'Targeted injections and interventional procedures that calm pain at its source, including spinal cord stimulators, intrathecal pumps and kyphoplasty.',
    image: '/images/service-pain-procedures.webp',
    icon: 'syringe',
  },
  {
    slug: 'non-operative-pain-treatment',
    title: 'Non-Operative Pain Treatment',
    short: 'Relief without surgery',
    text: 'A plan that keeps you out of the operating room: medication, guided movement and hands-on therapy built around your daily life.',
    image: '/images/service-non-operative.webp',
    icon: 'hand',
  },
  {
    slug: 'lumbar-decompression',
    title: 'Minimally Invasive Lumbar Decompression',
    short: 'Small incision, less pressure',
    text: 'A minimally invasive option for herniated disc pain that eases pressure on spinal nerves through a very small opening.',
    image: '/images/service-lumbar-decompression.webp',
    icon: 'spine',
  },
  {
    slug: 'regenerative-medicine',
    title: 'Regenerative Medicine',
    short: 'Help your body repair itself',
    text: 'Treatments that support the body as it repairs worn joints, tendons and soft tissue, so you can move with less pain.',
    image: '/images/service-regenerative.webp',
    icon: 'leaf',
  },
  {
    slug: 'substance-abuse-treatment',
    title: 'Substance Abuse Treatment',
    short: 'Medical support for recovery',
    text: 'Respectful, medically guided care for people recovering from dependence, with a team that listens before it plans.',
    image: '/images/service-substance-support.webp',
    icon: 'heart',
  },
  {
    slug: 'medical-marijuana-certification',
    title: 'Medical Marijuana Certification',
    short: 'Clear, compliant evaluations',
    text: 'A careful evaluation to find out if you qualify for the state medical marijuana program, with plain answers at every step.',
    image: '/images/service-medical-marijuana.webp',
    icon: 'badge',
  },
];

export const moreServices = [
  { slug: 'medication-management', title: 'Medication Management', short: 'Safe, monitored prescribing', icon: 'pill' },
  { slug: 'genicular-artery-embolization', title: 'Genicular Artery Embolization', short: 'Outpatient relief for chronic knee pain', icon: 'spine' },
  { slug: 'physical-therapy', title: 'Physical Therapy', short: 'Guided movement to build strength', icon: 'hand' },
];

export const conditions = [
  { slug: 'back-pain', title: 'Back pain' },
  { slug: 'neck-pain', title: 'Neck pain' },
  { slug: 'herniated-disc', title: 'Herniated disc' },
  { slug: 'sciatica', title: 'Sciatica' },
  { slug: 'arthritis', title: 'Arthritis' },
  { slug: 'headaches', title: 'Headaches' },
  { slug: 'fibromyalgia', title: 'Fibromyalgia' },
  { slug: 'joint-pain', title: 'Joint pain' },
  { slug: 'arm-and-hand-pain', title: 'Arm and hand pain' },
  { slug: 'carpal-tunnel-syndrome', title: 'Carpal tunnel syndrome' },
  { slug: 'complex-regional-pain-syndrome', title: 'Complex regional pain syndrome' },
  { slug: 'cancer-pain', title: 'Cancer pain' },
  { slug: 'hip-pain', title: 'Hip pain' },
  { slug: 'sports-injuries', title: 'Sports injuries' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about', menu: 'about' },
  { label: 'Services', href: '/services', menu: 'services' },
  { label: 'Conditions', href: '/conditions', menu: 'conditions' },
  { label: 'Patients', href: '/patients', menu: 'patients' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const aboutLinks = [
  { title: 'Our practice', short: 'Who we are and how we work', href: '/about' },
  { title: 'Our providers', short: 'Meet your doctors', href: '/providers' },
  { title: 'Patient stories', short: 'What patients say', href: '/#testimonials' },
  { title: 'Locations', short: 'Find our Beaver Falls office', href: '/locations' },
  { title: 'Referring providers', short: 'Send a patient to us', href: '/referring-providers' },
];

export const patientLinks = {
  visit: [
    { title: 'Patient forms', short: 'Fill in before your visit', href: '/patients/forms' },
    { title: 'Patient portal', short: 'Secure online account', href: 'https://portal.kareo.com/app/new/login', external: true },
    { title: 'Bill pay', short: 'Pay your balance online', href: '/patients/bill-pay' },
  ],
  learn: [
    { title: 'Low back exercises', short: 'Gentle daily movements', href: '/patients/low-back-exercises' },
    { title: 'Neck exercises', short: 'Ease stiffness at home', href: '/patients/neck-exercises' },
    { title: 'Blog and articles', short: 'Pain care in plain words', href: '/blog' },
  ],
};

export const journey = [
  { title: 'We listen first', text: 'Your first visit starts with your story: where it hurts, since when, and what you want back. Patients tell us this is the part other offices skipped.' },
  { title: 'We examine and explain', text: 'A full exam, then plain words about what is causing the pain. Dr. Arif and the team name the sources, not just the symptoms.' },
  { title: 'We build your plan', text: 'Medication, procedures, therapy or a mix. Your plan fits your life, and we work within your insurance.' },
  { title: 'We treat with the full toolkit', text: 'Spinal cord stimulators, intrathecal pumps, kyphoplasty, injections and more, all under one roof so you are not sent around town.' },
  { title: 'We stay with you', text: 'Follow-up visits keep your plan current. Many patients have been in our care for years, and we still adjust as they heal.' },
];

export const approach = [
  { name: 'Medication management', text: 'Safe, monitored prescribing', icon: 'pill', href: '/services/medication-management' },
  { name: 'Interventional procedures', text: 'Injections, stimulators, pumps', icon: 'syringe', href: '/services/pain-treatment-procedures' },
  { name: 'Physical rehabilitation', text: 'Guided movement and therapy', icon: 'hand', href: '/services/non-operative-pain-treatment' },
  { name: 'Regenerative medicine', text: 'Support tissue repair', icon: 'leaf', href: '/services/regenerative-medicine' },
  { name: 'Behavioral support', text: 'Coping tools and recovery care', icon: 'heart', href: '/services' },
];

export const testimonials = [
  {
    name: 'John B.',
    place: 'Google review',
    text: 'Dr. Arif is the best pain specialist I have ever seen. He actually cares about his patients and wants to see improvement.',
  },
  {
    name: 'David P.',
    place: 'Google review',
    text: 'I went from constant pain and being limited to a few minutes of standing to very minimal pain and normal activities. This has been a blessing.',
  },
  {
    name: 'Amy B.',
    place: 'Google review',
    text: 'Great office, friendly folks, I am grateful to have found a place that really takes the time to help me out and really cares about what I need.',
  },
];

export const team = [
  {
    name: 'Tristan Shockley, MD',
    role: 'Pain Management Physician · Practice Owner',
    chips: ['Pain Management', 'MD'],
    text: 'Dr. Shockley leads Epic Excel Pain Consultants with a multidisciplinary approach: advanced therapies and careful medication management for lasting relief.',
    image: '/images/team-shockley.webp',
    href: '/providers/tristan-shockley',
  },
  {
    name: 'Muhammad Arif, MD, FAAPMR',
    role: 'Pain Medicine & Physical Medicine and Rehabilitation',
    chips: ['Board Certified', 'Pain Management', 'PM&R'],
    text: 'Board certified in pain management and PM&R, with a surgical background that helps him perform most interventional procedures. Medical Director of chronic pain services at Jameson Health System.',
    image: '/images/team-arif.webp',
    href: '/providers/muhammad-arif',
  },
  {
    name: 'Jenna Haaf, CRNP',
    role: 'Certified Registered Nurse Practitioner',
    chips: ['CRNP', 'Chronic Pain Care'],
    text: 'Part of the care team that takes a multi-modality approach to chronic pain, from first visit to follow-up.',
    image: '',
    href: '/providers/jenna-haaf',
  },
];

export const posts = [
  {
    slug: 'when-to-see-a-pain-specialist',
    title: 'Back pain that will not quit: when to see a pain specialist',
    excerpt: 'Rest, pills and a few weeks of waiting do not fix every back. Here are the signs it is time for an expert.',
    image: '/images/blog-spine-consult.webp',
    date: 'Dec 1, 2026',
    read: '4 min read',
    tag: 'Back pain',
  },
  {
    slug: 'first-pain-management-visit',
    title: 'What to expect at your first pain management visit',
    excerpt: 'From the questions we ask to the exam we do, a simple walk through your first appointment.',
    image: '/images/service-non-operative.webp',
    date: 'Nov 20, 2026',
    read: '3 min read',
    tag: 'Your visit',
  },
  {
    slug: 'herniated-disc-without-surgery',
    title: 'Herniated disc: your options before surgery',
    excerpt: 'Many disc problems improve with non-operative care or a minimally invasive procedure. Learn the steps.',
    image: '/images/blog-spine-xray.webp',
    date: 'Nov 8, 2026',
    read: '5 min read',
    tag: 'Treatment',
  },
];
