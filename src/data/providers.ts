export type Provider = {
  slug: string;
  name: string;
  short: string;
  credentials: string;
  role: string;
  chips: string[];
  lede: string;
  image: string;
  bio: string[];
  training: { label: string; text: string }[];
  focus: { title: string; text: string; href: string }[];
  expect: string[];
};

export const providers: Provider[] = [
  {
    slug: 'tristan-shockley',
    name: 'Tristan Shockley, MD',
    short: 'Dr. Shockley',
    credentials: 'MD',
    role: 'Pain Management Physician · Practice Owner',
    chips: ['Board certified', 'Interventional pain', 'PM&R'],
    lede: 'Dr. Shockley leads Epic Excel Pain Consultants. He uses image guidance to find where your pain starts, then treats that cause.',
    image: '/images/team-shockley.webp',
    bio: [
      'Dr. Tristan Shockley is a board-certified pain medicine physician and the owner of Epic Excel Pain Consultants. His work centers on non-surgical, interventional care: finding the true source of pain and treating it, not only covering the symptoms.',
      'He uses fluoroscopic (live X-ray) and ultrasound guidance, so injections and procedures reach the exact spot. He also offers prolotherapy and physiatric treatments, and he helps patients with weight management as part of their recovery.',
      'Dr. Shockley cares about teaching. He takes time to explain what is happening in your body and prepares patients for regenerative physical therapy, with one goal: helping you move and function at your best.',
    ],
    training: [
      { label: 'Undergraduate', text: 'Howard University, Washington, D.C. (magna cum laude)' },
      { label: 'Medical degree', text: 'Howard University College of Medicine' },
      { label: 'Internship', text: 'Arizona' },
      { label: 'Specialty training', text: 'Sinai Hospital of Baltimore' },
      { label: 'Board certification', text: 'American Board of Physical Medicine and Rehabilitation' },
    ],
    focus: [
      { title: 'Guided procedures', text: 'Fluoroscopic and ultrasound-guided injections.', href: '/services/pain-treatment-procedures' },
      { title: 'Regenerative care', text: 'Prolotherapy and therapies that support repair.', href: '/services/regenerative-medicine' },
      { title: 'Non-operative care', text: 'Relief and rehab without surgery.', href: '/services/non-operative-pain-treatment' },
    ],
    expect: ['A full conversation about your pain and your goals', 'A clear explanation of the likely cause', 'A step-by-step plan you help shape', 'Follow-up visits to adjust your care'],
  },
  {
    slug: 'muhammad-arif',
    name: 'Muhammad Arif, MD, FAAPMR',
    short: 'Dr. Arif',
    credentials: 'MD, FAAPMR',
    role: 'Pain Medicine & Physical Medicine and Rehabilitation',
    chips: ['Board certified', 'Pain management', 'PM&R'],
    lede: 'Dr. Arif is double board certified, and a surgical background helps him perform most interventional procedures with care.',
    image: '/images/team-arif.webp',
    bio: [
      'Dr. Muhammad Arif is board certified in pain management and in physical medicine and rehabilitation (PM&R) through the American Board of Physical Medicine and Rehabilitation. He is a Fellow of the American Academy of PM&R.',
      'He trained in general surgery, and that background helps him perform most interventional procedures. Dr. Arif focuses on long-standing pain, and he treats it with the practice\'s comprehensive, multi-modality plan.',
      'He is also Medical Director of chronic pain management services at Jameson Health System. Many patients already know and trust his care, and he continues to see patients at the practice.',
    ],
    training: [
      { label: 'Board certification', text: 'Pain management and PM&R (ABPMR)' },
      { label: 'Fellowship', text: 'Fellow of the American Academy of Physical Medicine and Rehabilitation (FAAPMR)' },
      { label: 'Surgical training', text: 'General surgery' },
      { label: 'Leadership', text: 'Medical Director, chronic pain management services, Jameson Health System' },
    ],
    focus: [
      { title: 'Interventional procedures', text: 'Targeted injections and advanced procedures.', href: '/services/pain-treatment-procedures' },
      { title: 'Lumbar decompression', text: 'Minimally invasive care for spinal stenosis.', href: '/services/lumbar-decompression' },
      { title: 'Medication management', text: 'Safe, monitored prescribing.', href: '/services/medication-management' },
    ],
    expect: ['A full exam, then plain words about the cause', 'Options from medicine to procedures', 'Care that fits your insurance and your life', 'Follow-up as your pain changes'],
  },
  {
    slug: 'jenna-haaf',
    name: 'Jenna Haaf, CRNP',
    short: 'Jenna Haaf',
    credentials: 'CRNP',
    role: 'Certified Registered Nurse Practitioner',
    chips: ['CRNP', 'Chronic pain care'],
    lede: 'Jenna Haaf is part of the care team that takes a multi-modality approach to chronic pain, from first visit to follow-up.',
    image: '',
    bio: [
      'Jenna Haaf is a certified registered nurse practitioner (CRNP) on the Epic Excel Pain Consultants care team.',
      'She works alongside our physicians to support a multi-modality approach to chronic pain, with care that follows you from the first visit through each follow-up.',
    ],
    training: [{ label: 'Credential', text: 'Certified Registered Nurse Practitioner (CRNP)' }],
    focus: [
      { title: 'Non-operative care', text: 'Relief and rehab without surgery.', href: '/services/non-operative-pain-treatment' },
      { title: 'Medication management', text: 'Safe, monitored prescribing.', href: '/services/medication-management' },
    ],
    expect: ['A warm welcome and a full history', 'Clear updates between doctor visits', 'Help with your plan and your questions'],
  },
];
