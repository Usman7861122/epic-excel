// Copy for the single service pages. Based on the live site plus general wording: the clinic's doctors must review it.
// TODO: live /non-operative-pain-treatment/ could not be fetched, so that page is written from the service summary. Confirm details.
import images from './service-images.json';

type Faq = { q: string; a: string };
export type ServicePage = {
  slug: string; title: string; short: string; lede: string; whatTitle: string; what: string[];
  who: string[]; benefits: { title: string; text: string }[]; steps: { title: string; text: string }[]; faqs: Faq[];
  note?: string; photos?: string[]; alts?: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'non-operative-pain-treatment', title: 'Non-Operative Pain Treatment', short: 'Relief without surgery',
    lede: 'A plan that keeps you out of the operating room: medication, guided movement and hands-on care built around your daily life.',
    whatTitle: 'Pain care without surgery',
    what: ['Most pain does not need an operation. Many people feel much better with a mix of treatments that calm pain and rebuild strength.', 'Our doctors start with an exam, then build a plan with you. We use the gentlest steps first and adjust as you improve.'],
    who: ['Back and neck pain', 'Joint and muscle pain', 'Nerve pain', 'Pain after an injury', 'Long-lasting pain that comes and goes', 'People who want to avoid surgery'],
    benefits: [
      { title: 'No operating room', text: 'Care that fits around your life and work.' },
      { title: 'A plan made for you', text: 'Your goals and daily needs shape each step.' },
      { title: 'Several tools together', text: 'Medicine, movement and targeted treatment work as a team.' },
      { title: 'Clear next steps', text: 'You know what we are doing and why.' },
    ],
    steps: [{ title: 'Exam and talk', text: 'We learn where it hurts, what makes it worse and what you want to do again.' }, { title: 'Build your plan', text: 'We choose treatments and set simple goals with you.' }, { title: 'Check and adjust', text: 'We follow your progress and change the plan when needed.' }],
    faqs: [
      { q: 'Will I still need surgery?', a: 'Many people do not. If surgery ever makes sense, we will say so plainly and talk through your options.' },
      { q: 'What does a plan include?', a: 'It can include medicine, exercise guidance, injections and other treatments, chosen after your exam.' },
      { q: 'How soon will I feel better?', a: 'It depends on your condition. We set realistic goals with you and check progress at each visit.' },
    ],
  },
  {
    slug: 'lumbar-decompression', title: 'Minimally Invasive Lumbar Decompression (MILD)', short: 'Small incision, less pressure',
    lede: 'A minimally invasive outpatient option for lumbar spinal stenosis that eases pressure on spinal nerves through a very small opening.',
    whatTitle: 'What the MILD procedure is',
    what: ['Lumbar spinal stenosis is a narrowing of the space around the nerves in the lower back. It is common in people over 50 and can make standing and walking painful.', 'The MILD procedure is an outpatient treatment that removes the cause of the narrowing through a very small incision. It is done without general anesthesia, and without stitches or implants.'],
    who: ['Lumbar spinal stenosis', 'Leg pain when standing or walking', 'Lower back pain with leg heaviness', 'People over 50 with limited walking', 'Pain that did not improve with other care', 'People who want a less invasive option'],
    benefits: [
      { title: 'Very small incision', text: 'A small opening instead of open back surgery.' },
      { title: 'Outpatient visit', text: 'You go home the same day.' },
      { title: 'No implants', text: 'Nothing is left in your spine.' },
      { title: 'Aimed at walking again', text: 'The goal is less pain and easier movement.' },
    ],
    steps: [{ title: 'Exam and imaging', text: 'We confirm that stenosis is causing your symptoms.' }, { title: 'The procedure', text: 'Done as an outpatient treatment through a very small incision.' }, { title: 'Follow-up', text: 'We check how you move and plan your next steps.' }],
    faqs: [
      { q: 'Who can have the MILD procedure?', a: 'It is used for lumbar spinal stenosis. Your doctor decides after an exam and imaging if it fits you.' },
      { q: 'Is it surgery?', a: 'It is a minimally invasive procedure done as an outpatient. We explain what to expect before you decide.' },
      { q: 'What are the alternatives?', a: 'Medicine, therapy and injections can help many people. We review all options with you.' },
    ],
    note: 'MILD is not right for everyone. Your doctor will talk with you about the benefits and risks.',
  },
  {
    slug: 'regenerative-medicine', title: 'Regenerative Medicine', short: 'Help your body repair itself',
    lede: 'Outpatient injections made from your own platelets or cells that are meant to support healing in worn joints, tendons and soft tissue.',
    whatTitle: 'How regenerative treatment works',
    what: ['Regenerative treatments use concentrated platelets, growth factors or adult stem cells. They are given as outpatient injections to the painful area, including platelet-rich plasma (PRP) and stem cell therapy.', 'They are meant to calm inflammation and support healing. Osteoarthritis has no cure, but these treatments aim to ease pain so you can stay active. Results vary from person to person.'],
    who: ['Knee, hip and shoulder arthritis', 'Hand and foot joint pain', 'Tendon and ligament pain', 'Muscle injuries', 'Degenerative disc pain', 'Pain that has not improved with other care'],
    benefits: [
      { title: 'Outpatient injections', text: 'Treatment is given in the office.' },
      { title: 'Aimed at the source', text: 'Placed in or near the painful tissue.' },
      { title: 'Supports healing', text: 'Meant to calm inflammation and help repair.' },
      { title: 'Fits an active life', text: 'Goal is less pain with more movement.' },
    ],
    steps: [{ title: 'Exam and talk', text: 'We find the painful area and talk about your goals.' }, { title: 'Treatment visit', text: 'We prepare and give the injection in the office.' }, { title: 'Follow-up', text: 'We check your progress and plan next steps.' }],
    faqs: [
      { q: 'What is PRP?', a: 'Platelet-rich plasma is made from a small sample of your own blood. It is concentrated and injected into the painful area.' },
      { q: 'Will it cure arthritis?', a: 'No. Osteoarthritis has no cure. These treatments aim to ease pain and support the joint.' },
      { q: 'How do I know if it fits me?', a: 'Call us. After an exam, your doctor will tell you if regenerative treatment is a good option.' },
    ],
    note: 'Results vary. Your doctor will explain what to expect for your condition.',
  },
  {
    slug: 'substance-abuse-treatment', title: 'Substance Abuse Treatment', short: 'Medical support for recovery',
    lede: 'Respectful, medically guided care for opioid use disorder, with a team that listens before it plans.',
    whatTitle: 'Care for opioid use disorder',
    what: ['Opioid use disorder is a medical condition, and it can be treated. Our team treats you with respect and works to lower the stigma that keeps people from getting care.', 'We use medication-assisted treatment (MAT) together with counseling and medical care. Each plan is built around your needs.'],
    who: ['Opioid use disorder', 'People who want to stop using opioids', 'People who tried to stop before', 'Pain patients worried about opioid use', 'Anyone who wants a private, respectful visit', 'Family members looking for help for a loved one'],
    benefits: [
      { title: 'Respect first', text: 'No judgment. We listen before we plan.' },
      { title: 'Medical care', text: 'Medication-assisted treatment guided by your doctor.' },
      { title: 'Counseling support', text: 'Care that looks at the whole person.' },
      { title: 'A plan that fits you', text: 'Built around your needs and your life.' },
    ],
    steps: [{ title: 'Reach out', text: 'Call or send a message. You can ask questions first.' }, { title: 'Visit and plan', text: 'We talk, do an exam and build a plan with you.' }, { title: 'Ongoing care', text: 'We follow your progress and adjust your plan.' }],
    faqs: [
      { q: 'Is my visit private?', a: 'Yes. We handle your information with care and follow privacy laws.' },
      { q: 'What is MAT?', a: 'Medication-assisted treatment combines approved medicine with counseling and medical care.' },
      { q: 'How do I start?', a: 'Call us or send a request. Our office is open Monday to Friday, 8:00 AM to 4:30 PM.' },
    ],
    note: 'If you or someone you know is in crisis, call or text 988. For an emergency, call 911.',
  },
  {
    slug: 'medical-marijuana-certification', title: 'Medical Marijuana Certification', short: 'Clear, compliant evaluations',
    lede: 'A careful evaluation to find out if you qualify for the Pennsylvania medical marijuana program, with plain answers at every step.',
    whatTitle: 'How certification works in Pennsylvania',
    what: ['Pennsylvania patients with a qualifying medical condition can use the state program. Qualifying conditions include cancer, epilepsy, multiple sclerosis, Parkinson’s disease, PTSD, Crohn’s disease, neuropathies, certain severe chronic pain and others on the state list.', 'A state-approved physician evaluates you and, if you qualify, submits your certification to the state registry. We explain each step so nothing feels confusing.'],
    who: ['Severe chronic pain', 'Neuropathies', 'PTSD', 'Cancer and Crohn’s disease', 'Epilepsy and multiple sclerosis', 'Other conditions on the state list'],
    benefits: [
      { title: 'Plain answers', text: 'We explain the rules and each step.' },
      { title: 'Careful evaluation', text: 'A physician reviews your condition and history.' },
      { title: 'Certification sent for you', text: 'Approved physicians submit certifications to the state registry.' },
      { title: 'Friendly office', text: 'Respectful visits in Beaver Falls.' },
    ],
    steps: [{ title: 'Create a state profile', text: 'Register in the state Medical Marijuana Registry. Bring a PA driver’s license or PennDOT ID.' }, { title: 'See the physician', text: 'Schedule a visit so a physician can review your condition.' }, { title: 'Get your ID card', text: 'After approval, pay for your card on the state website and visit an approved dispensary.' }],
    faqs: [
      { q: 'What do I need to bring?', a: 'A Pennsylvania driver’s license or PennDOT ID is needed to register with the state.' },
      { q: 'Who pays for the ID card?', a: 'You pay for the card on the state website after the physician approves your certification.' },
      { q: 'Do I qualify?', a: 'It depends on your condition. Call us and our team will tell you what to expect.' },
    ],
    note: 'Program rules are set by the state of Pennsylvania and can change. Our team will confirm the current steps with you.',
  },
  {
    slug: 'medication-management', title: 'Medication Management', short: 'Safe, monitored prescribing',
    lede: 'Careful, monitored medication care that targets the cause of pain and works alongside other treatments.',
    whatTitle: 'A careful approach to pain medicine',
    what: ['Chronic pain rarely goes away with one treatment. We aim at the cause of your pain where we can and combine medicine with non-drug care.', 'We explain what each medicine does, what to watch for and how to use it safely. We review how you are doing and adjust the plan with you.'],
    who: ['Chronic pain', 'Flare-ups of arthritis or back pain', 'Nerve pain', 'Fibromyalgia', 'People starting or changing a pain medicine', 'People who want a safer, clearer plan'],
    benefits: [
      { title: 'Safety first', text: 'We explain doses, side effects and risks of overuse.' },
      { title: 'Medicine plus more', text: 'Combined with injections, therapy and movement.' },
      { title: 'Right medicine, right reason', text: 'Options range from acetaminophen and NSAIDs to nerve-pain medicines and topical patches.' },
      { title: 'Regular check-ins', text: 'We review your progress and adjust when needed.' },
    ],
    steps: [{ title: 'Review your history', text: 'We look at your pain, health and current medicines.' }, { title: 'Choose your plan', text: 'We pick medicines and non-drug care that fit you.' }, { title: 'Follow up', text: 'We check results and side effects and adjust the plan.' }],
    faqs: [
      { q: 'Will I be given opioids?', a: 'Opioids are considered only when pain cannot be controlled another way, because of risks like addiction and tolerance. We discuss this with you.' },
      { q: 'Can I take over-the-counter pain medicine too?', a: 'Ask us first. Some products share ingredients, such as acetaminophen, and too much can be harmful.' },
      { q: 'What medicines are used for nerve pain?', a: 'Doctors may use anticonvulsants such as gabapentin or pregabalin. We will tell you if one is right for you.' },
    ],
    note: 'Never change or stop a medicine without talking to your doctor.',
  },
  {
    slug: 'genicular-artery-embolization', title: 'Genicular Artery Embolization (GAE)', short: 'Outpatient relief for chronic knee pain',
    lede: 'A non-surgical, image-guided procedure that can ease long-lasting knee pain from arthritis, done through a tiny puncture without a hospital stay.',
    whatTitle: 'Treating knee pain from the inside',
    what: ['In knee arthritis, the lining of the joint can become inflamed and grow extra tiny blood vessels. These vessels feed the pain and swelling.', 'In genicular artery embolization, a doctor uses X-ray guidance to reach those small vessels through a thin tube, then blocks them with tiny particles. Less blood flow can mean less inflammation and less pain.'],
    who: ['Chronic knee pain from osteoarthritis', 'Pain that has not improved with medicine or therapy', 'Pain after injections that wore off', 'People who want to avoid or delay knee replacement', 'People who are not ready or not able to have surgery', 'Active adults who want to keep moving'],
    benefits: [
      { title: 'No surgery', text: 'A small puncture instead of a large cut.' },
      { title: 'Outpatient', text: 'Most people go home the same day.' },
      { title: 'Quick recovery', text: 'Many people return to light activity within days.' },
      { title: 'Can delay replacement', text: 'It may give relief while you explore other choices.' },
    ],
    steps: [{ title: 'Exam and imaging', text: 'We review your knee, your scans and past treatments to see if you are a fit.' }, { title: 'The procedure', text: 'Using X-ray guidance, the doctor treats the small vessels around the knee. You get comfort medicine.' }, { title: 'Recovery and follow-up', text: 'You rest a short time, go home and we check how your knee is doing.' }],
    faqs: [
      { q: 'Is GAE right for everyone?', a: 'No. It is mainly for chronic knee pain from osteoarthritis. We check your history and imaging first.' },
      { q: 'How long does relief last?', a: 'Results differ from person to person. We will talk about what to expect for you.' },
      { q: 'What are the risks?', a: 'Every procedure has risks, such as bruising or skin changes. Your doctor will explain them before you decide.' },
    ],
    note: 'Please confirm with the clinic that this procedure is offered at the Beaver Falls office before launch.',
  },
  {
    slug: 'physical-therapy', title: 'Physical Therapy', short: 'Guided movement to build strength',
    lede: 'Hands-on care and simple exercises that ease pain, restore movement and help you stay strong after treatment.',
    whatTitle: 'Movement as medicine',
    what: ['Physical therapy teaches your body to move in ways that protect painful areas. It builds strength, flexibility and balance.', 'It works well alongside injections and other treatments. A good plan can make results last longer.'],
    who: ['Back and neck pain', 'Joint pain and stiffness', 'Recovery after injury or surgery', 'Muscle weakness', 'Poor balance or posture', 'People who want to stay active and independent'],
    benefits: [
      { title: 'Less pain', text: 'Gentle movement can calm sore muscles and joints.' },
      { title: 'More strength', text: 'Strong muscles take pressure off painful areas.' },
      { title: 'Better movement', text: 'Easier walking, bending and reaching.' },
      { title: 'Home plan', text: 'Simple exercises you can do on your own.' },
    ],
    steps: [{ title: 'Assessment', text: 'We check how you move and what limits you.' }, { title: 'Your plan', text: 'We choose exercises and hands-on care that fit your goals.' }, { title: 'Progress', text: 'We adjust your plan as you get stronger.' }],
    faqs: [
      { q: 'Will physical therapy hurt?', a: 'You may feel some soreness as you get stronger. It should not cause sharp pain. Tell your therapist if it does.' },
      { q: 'How many visits will I need?', a: 'It depends on your condition. We plan this with you.' },
      { q: 'Can I do it with injections?', a: 'Yes. Many people do both, and it often helps results last.' },
    ],
    note: 'Please confirm with the clinic how physical therapy is offered (in the office or by referral) before launch.',
  },
];

for (const x of servicePages) {
  const imgs = (images as Record<string, { file: string; alt: string }[]>)[x.slug];
  if (imgs && imgs.length === 3) {
    x.photos = imgs.map((i) => `/images/${i.file}.webp`);
    x.alts = imgs.map((i) => i.alt);
  }
}
