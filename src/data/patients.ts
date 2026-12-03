// Patient pages. General guidance only: the clinic must review before launch.
// TODO: add the real downloadable forms and the clinic's accepted insurance list when the clinic sends them.
export type Section = { h: string; items?: string[]; text?: string };
export type PatientPage = {
  slug: string; title: string; short: string; lede: string; image: string; imageAlt: string;
  sections: Section[]; steps?: { title: string; text: string }[]; note?: string; cta?: { label: string; href: string; external?: boolean };
};

export const patientPages: PatientPage[] = [
  {
    slug: 'forms', title: 'Patient forms', short: 'Get ready before your visit', image: '/images/about-clinic-lounge.webp', imageAlt: 'Waiting room at the Epic Excel Pain Consultants office',
    lede: 'A little prep makes your first visit shorter. Here is what to bring and how to get your paperwork.',
    sections: [
      { h: 'What to bring', items: ['Photo ID', 'Your insurance card(s)', 'A list of your medicines, with doses', 'Past scans, X-rays or reports, if you have them', 'Names of other doctors who treat you', 'Your questions and goals'] },
      { h: 'Your paperwork', text: 'New patients usually fill in a medical history, a pain questionnaire and a privacy acknowledgment. Call us and we will send the forms or help you complete them. You can also arrive 15 minutes early to fill them in at the office.' },
      { h: 'Keep it private', text: 'Please do not email or message health details through the website. Call us or bring them to your visit.' },
    ],
    steps: [{ title: 'Call to book', text: 'Tell us you are a new patient and ask for the forms.' }, { title: 'Fill them in', text: 'Complete them at home or at the office.' }, { title: 'Arrive early', text: 'Come 15 minutes before your visit with your ID and insurance card.' }],
    cta: { label: 'Call for forms', href: 'tel:+17243044950' },
  },
  {
    slug: 'bill-pay', title: 'Bill pay', short: 'Pay your balance online', image: '/images/hero-senior-active.webp', imageAlt: 'A smiling senior patient',
    lede: 'Pay your balance, ask about a bill or talk to our billing team.',
    sections: [
      { h: 'Pay online', text: 'Use our secure patient portal to view your balance and pay online. You will need your portal login.' },
      { h: 'Pay by phone or in person', text: 'Call the office during business hours or stop by the front desk. We accept the payment types listed at check-in.' },
      { h: 'Questions about a bill', items: ['Ask what a charge is for', 'Ask about your insurance claim', 'Ask about a payment plan', 'Tell us if your address or insurance changed'] },
    ],
    note: 'Never send card numbers by email or through the website contact form.',
    cta: { label: 'Open patient portal', href: 'https://portal.kareo.com/app/new/login', external: true },
  },
  {
    slug: 'low-back-exercises', title: 'Low back exercises', short: 'Gentle daily movements', image: '/images/blog-lower-back-exam.webp', imageAlt: 'A doctor checking a patient\'s lower back',
    lede: 'Gentle movements that can ease stiffness and build support for your lower back. Go slowly and stop if anything hurts more.',
    sections: [
      { h: 'Before you start', items: ['Check with your doctor first, especially after an injury or surgery.', 'Move slowly. Mild stretching is fine. Sharp pain is not.', 'Stop and call us if you feel new numbness, weakness or pain down a leg.'] },
      { h: 'Pelvic tilt', text: 'Lie on your back with knees bent. Gently flatten your lower back to the floor by tightening your belly. Hold 5 seconds. Repeat 8 to 10 times.' },
      { h: 'Knee to chest', text: 'Lie on your back. Bring one knee toward your chest and hold 15 to 20 seconds. Switch sides. Repeat 2 to 3 times each.' },
      { h: 'Cat and camel', text: 'On hands and knees, slowly round your back up, then let it dip down. Move gently 8 to 10 times.' },
      { h: 'Bridge', text: 'Lie on your back with knees bent. Lift your hips until your body makes a straight line. Hold 3 to 5 seconds and lower. Repeat 8 to 10 times.' },
      { h: 'Bird dog', text: 'On hands and knees, reach one arm forward and the opposite leg back. Keep your back flat. Hold 5 seconds. Switch. Repeat 6 to 8 times each side.' },
      { h: 'Hamstring stretch', text: 'Lie on your back and loop a towel around one foot. Straighten the leg up until you feel a gentle stretch. Hold 20 seconds. Switch sides.' },
    ],
    note: 'These are general examples, not a personal exercise plan. Your doctor or therapist can adjust them for you.',
    cta: { label: 'Book an appointment', href: '/contact' },
  },
  {
    slug: 'neck-exercises', title: 'Neck exercises', short: 'Ease stiffness at home', image: '/images/blog-spine-consult.webp', imageAlt: 'A doctor explaining a spine model',
    lede: 'Easy movements that can loosen a stiff neck and ease tension in your shoulders. Move slowly and never force a stretch.',
    sections: [
      { h: 'Before you start', items: ['Check with your doctor first, especially after an injury, whiplash or surgery.', 'Keep movements small and slow.', 'Stop and call us if you feel dizzy, or have numbness or weakness in your arms.'] },
      { h: 'Chin tuck', text: 'Sit tall. Gently draw your chin straight back, as if making a double chin. Hold 5 seconds. Repeat 8 to 10 times.' },
      { h: 'Side neck stretch', text: 'Sit tall. Tilt your ear toward your shoulder until you feel a gentle stretch. Hold 15 to 20 seconds. Switch sides.' },
      { h: 'Neck turns', text: 'Slowly turn your head to look over one shoulder, then the other. Move gently 5 to 8 times each way.' },
      { h: 'Shoulder blade squeeze', text: 'Sit tall. Squeeze your shoulder blades together and down. Hold 5 seconds. Repeat 10 times.' },
      { h: 'Shoulder rolls', text: 'Roll your shoulders up, back and down in slow circles. Repeat 10 times.' },
      { h: 'Upper back stretch', text: 'Clasp your hands in front, round your upper back and reach forward. Hold 15 to 20 seconds. Repeat 2 to 3 times.' },
    ],
    note: 'These are general examples, not a personal exercise plan. Your doctor or therapist can adjust them for you.',
    cta: { label: 'Book an appointment', href: '/contact' },
  },
];
