// Pain Treatment & Procedures: category index, procedure sub-pages and "by condition" groups.
// Source: excelpainconsultants.com/pain-treatment (descriptions are short summaries, longer text needs clinic review).
import { copy } from './treatment-content';
import images from './treatment-images.json';

export const categoryBase = '/services/pain-treatment-procedures';

export type Detail = {
  photos: [string, string, string];
  alts: [string, string, string];
  whatIs: { title: string; text: string[] };
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export type Procedure = {
  detail?: Detail;
  slug: string;
  title: string;
  short: string;
  text: string;
  treats: string[];
  icon: string;
  href?: string; // overrides the default sub-page address
};

export const procedures: Procedure[] = [
  { slug: 'botox-injections', title: 'Botox injections', icon: 'syringe',
    detail: {
      photos: ['/images/botox-doctor-consult.webp', '/images/botox-patient-shoulder.webp', '/images/botox-injection-joint.webp'],
      alts: ['A pain doctor examining a patient’s sore neck and shoulder', 'A patient holding a painful shoulder while a doctor examines it', 'A doctor giving a targeted injection into a patient’s joint'],
      whatIs: {
        title: 'Botox for pain, not just wrinkles',
        text: [
          'Botox is a medicine that relaxes muscles for a time. In pain care, your doctor places small amounts into tight or overactive muscles. This can ease pain and help you move with less strain.',
          'It is also used for migraine headaches and for pain in the head and neck. It works best as one part of a plan that can include exercise, medication and other treatments.',
        ],
      },
      benefits: [
        { title: 'Targeted', text: 'Medicine goes only to the muscles that need it.' },
        { title: 'Quick visit', text: 'Treatment is done in the office, with no surgery.' },
        { title: 'Easier movement', text: 'Looser muscles can make exercise and daily tasks more comfortable.' },
        { title: 'Part of a plan', text: 'We combine it with therapy or medication when it helps.' },
      ],
      steps: [
        { title: 'Exam and talk', text: 'Your doctor reviews your pain, your history and past treatments, and checks if Botox fits.' },
        { title: 'Injection visit', text: 'Small injections are placed in the chosen muscles. Tell us right away if anything feels wrong.' },
        { title: 'Follow-up', text: 'We check how you are doing and decide the next step together.' },
      ],
      faqs: [
        { q: 'Is Botox only for cosmetic use?', a: 'No. Doctors also use it for muscle pain and migraine. Our visits are for pain, not for cosmetic treatment.' },
        { q: 'Does it hurt?', a: 'Most people feel a small pinch. Your doctor will explain what to expect before you start.' },
        { q: 'How soon will I feel a change?', a: 'Effects build over time, not at once. Your doctor will tell you what to expect and when to check back.' },
        { q: 'What should I tell my doctor first?', a: 'Share your medicines, allergies, any pregnancy, and any nerve or muscle conditions.' },
        { q: 'Does insurance cover it?', a: 'Coverage varies by plan and reason for treatment. Call our office and we will help you check.' },
      ],
    },
    
    short: 'Relax tense muscles and ease pain',
    text: 'Botox injections relax tense muscles to ease pain and improve movement. They are also used for migraine headaches.',
    treats: ['Tight, painful muscles', 'Migraine and chronic headache', 'Head and neck pain'] },
  { slug: 'discography', title: 'Discography', icon: 'spine',
    short: 'Find which disc is the source of pain',
    text: 'Discography uses contrast dye to show disc tears, herniation and degeneration, so your doctor can see which disc is causing pain.',
    treats: ['Suspected disc tears', 'Herniated discs', 'Disc degeneration'] },
  { slug: 'epidural-scar-tissue-lysis', title: 'Epidural scar tissue lysis', icon: 'spine',
    short: 'Free nerves from scar tissue',
    text: 'This procedure breaks up scar tissue around the nerves in the spine, which can build up after surgery or injury and keep pain going.',
    treats: ['Pain after spine surgery', 'Scar tissue around spinal nerves'] },
  { slug: 'epidural-steroid-injections', title: 'Epidural steroid injections', icon: 'syringe',
    short: 'Calm irritated spinal nerves',
    text: 'Steroid medication is placed near the spinal nerves to reduce pain from stenosis, disc problems and similar conditions.',
    treats: ['Spinal stenosis', 'Disc problems', 'Sciatica and radiating pain'] },
  { slug: 'facet-joint-injections', title: 'Facet joint injections', icon: 'spine',
    short: 'Numb or treat painful spine joints',
    text: 'These injections numb or treat the small facet joints of the spine. Less pain can also make physical therapy easier.',
    treats: ['Facet joint pain', 'Neck and back pain with movement'] },
  { slug: 'intravenous-infusions', title: 'Intravenous infusions', icon: 'pill',
    short: 'Medication through an IV',
    text: 'Medication is given through an IV for chronic or cancer-related pain, under close monitoring.',
    treats: ['Chronic pain', 'Cancer-related pain'] },
  { slug: 'joint-injections', title: 'Joint injections', icon: 'syringe',
    short: 'Reduce joint inflammation',
    text: 'Steroid injections, guided by ultrasound or X-ray, help reduce inflammation in painful joints such as the knee, hip and shoulder.',
    treats: ['Knee, hip and shoulder pain', 'Arthritis', 'Joint inflammation'] },
  { slug: 'kyphoplasty', title: 'Kyphoplasty', icon: 'spine',
    short: 'Stabilize a spinal compression fracture',
    text: 'Kyphoplasty stabilizes a compression fracture by filling the broken vertebra with bone cement.',
    treats: ['Vertebral compression fractures'] },
  { slug: 'lumbar-decompression', title: 'Minimally Invasive Lumbar Decompression (MILD)', icon: 'spine',     short: 'Open the lower spinal canal, outpatient',
    text: 'MILD removes tissue that narrows the lower spinal canal. It is done as an outpatient procedure.',
    treats: ['Lumbar spinal stenosis'] },
  { slug: 'peripheral-nerve-block', title: 'Peripheral nerve block', icon: 'syringe',
    short: 'Numb a targeted nerve',
    text: 'A nerve block numbs a targeted nerve. It helps find the source of nerve pain and can also treat it.',
    treats: ['Nerve pain', 'Limb pain', 'Pain that is hard to locate'] },
  { slug: 'radiofrequency-treatments', title: 'Radiofrequency treatments', icon: 'leaf',
    short: 'Heat to quiet pain signals',
    text: 'Radiofrequency uses heat to disrupt pain signals from specific nerves. It is often used for facet and joint pain.',
    treats: ['Facet joint pain', 'Joint pain', 'Pain that returns after injections'] },
  { slug: 'selective-nerve-root-blocks', title: 'Selective nerve root blocks', icon: 'syringe',
    short: 'Pinpoint one compressed nerve',
    text: 'A selective nerve root block identifies and treats pain from one specific compressed nerve root.',
    treats: ['Pinched nerve', 'Radiating arm or leg pain'] },
  { slug: 'spinal-cord-stimulation', title: 'Spinal cord stimulation', icon: 'badge',
    short: 'Mild signals that block pain',
    text: 'A spinal cord stimulator sends mild electrical signals that block pain signals. It is used for chronic limb pain.',
    treats: ['Chronic arm and leg pain'] },
  { slug: 'intrathecal-pump', title: 'Intrathecal pump', icon: 'pill',
    short: 'Medication into the spinal fluid',
    text: 'An intrathecal pump delivers medication continuously into the spinal fluid.',
    treats: ['Severe, long-lasting pain'] },
  { slug: 'sympathetic-nerve-block', title: 'Sympathetic nerve block', icon: 'syringe',
    short: 'Test and treat sympathetic nerve pain',
    text: 'A sympathetic nerve block tests, and may treat, pain linked to the sympathetic nerve chain.',
    treats: ['Sympathetic-related pain', 'Limb pain'] },
  { slug: 'trigger-point-injections', title: 'Trigger point injections', icon: 'syringe',
    short: 'Treat muscle knots',
    text: 'Corticosteroid injections treat muscle knots, also called trigger points.',
    treats: ['Muscle knots', 'Neck, shoulder and back muscle pain'] },
];

// Attach page content and photos (from treatment-images.json) to procedures that have them.
for (const p of procedures) {
  const c = copy[p.slug];
  const im = (images as Record<string, { file: string; alt: string }[]>)[p.slug];
  if (!p.detail && c && im && im.length === 3) {
    p.detail = {
      photos: [`/images/${im[0].file}.webp`, `/images/${im[1].file}.webp`, `/images/${im[2].file}.webp`],
      alts: [im[0].alt, im[1].alt, im[2].alt],
      whatIs: { title: c.whatTitle, text: [...c.what] },
      benefits: c.benefits.map(([title, text]) => ({ title, text })),
      steps: c.steps.map(([title, text]) => ({ title, text })),
      faqs: c.faqs.map(([q, a]) => ({ q, a })),
    };
  }
}

export const procedureHref = (p: Procedure) => p.href ?? `${categoryBase}/${p.slug}`;

export type GroupItem = { title: string; to?: string }; // `to` = procedure slug
export type Group = { slug: string; title: string; icon: string; lede: string; items: GroupItem[] };

export const groups: Group[] = [
  { slug: 'general-interventions', title: 'General interventions', icon: 'pill', lede: 'Treatments that are not tied to one body area.',
    items: [{ title: 'Botox injections', to: 'botox-injections' }, { title: 'Infusions', to: 'intravenous-infusions' }, { title: 'Medication management' }] },
  { slug: 'spinal-and-axial-pain', title: 'Spinal and axial pain', icon: 'spine', lede: 'Treatments for pain in the neck and back.',
    items: [{ title: 'Discography', to: 'discography' }, { title: 'Epidural steroid injections', to: 'epidural-steroid-injections' }, { title: 'Epidural scar lysis of adhesions', to: 'epidural-scar-tissue-lysis' }, { title: 'Intra-articular facet injections', to: 'facet-joint-injections' }, { title: 'Medial branch nerve blocks', to: 'facet-joint-injections' }, { title: 'Transforaminal epidural steroid injections', to: 'epidural-steroid-injections' }, { title: 'Trigger point injections', to: 'trigger-point-injections' }] },
  { slug: 'abdominal-and-pelvic-pain', title: 'Abdominal and pelvic pain', icon: 'syringe', lede: 'Nerve blocks for pain in the abdomen and pelvis.',
    items: [{ title: 'Celiac plexus blocks', to: 'sympathetic-nerve-block' }, { title: 'Ganglion impar blocks', to: 'sympathetic-nerve-block' }, { title: 'Ilio-inguinal and iliohypogastric nerve block', to: 'peripheral-nerve-block' }, { title: 'Superior hypogastric plexus blocks', to: 'sympathetic-nerve-block' }] },
  { slug: 'thoracic-pain', title: 'Thoracic pain', icon: 'spine', lede: 'Blocks and procedures for upper back and chest wall pain.',
    items: [{ title: 'Costochondral ligament injections for Tietze syndrome' }, { title: 'Intercostal nerve block', to: 'peripheral-nerve-block' }, { title: 'Paravertebral nerve blocks', to: 'peripheral-nerve-block' }, { title: 'Thoracic epidural blocks', to: 'epidural-steroid-injections' }, { title: 'Thoracic facet joint block', to: 'facet-joint-injections' }, { title: 'Thoracic facet radiofrequency ablations', to: 'radiofrequency-treatments' }] },
  { slug: 'arthritic-pain', title: 'Arthritic pain', icon: 'hand', lede: 'Injections and ablation for painful joints.',
    items: [{ title: 'Genicular nerve blocks', to: 'peripheral-nerve-block' }, { title: 'Genicular nerve radiofrequency ablation', to: 'radiofrequency-treatments' }, { title: 'Hip intra-articular branch blocks', to: 'joint-injections' }, { title: 'Hip intra-articular branch radiofrequency ablations', to: 'radiofrequency-treatments' }, { title: 'Knee, hip and shoulder injections', to: 'joint-injections' }, { title: 'Sacroiliac joint injection', to: 'joint-injections' }, { title: 'Sacroiliac radiofrequency ablation', to: 'radiofrequency-treatments' }, { title: 'Suprascapular nerve block', to: 'peripheral-nerve-block' }] },
  { slug: 'limb-pain', title: 'Limb pain', icon: 'hand', lede: 'Nerve blocks for pain in the arms and legs.',
    items: [{ title: 'Femoral nerve block', to: 'peripheral-nerve-block' }, { title: 'Lumbar sympathetic block', to: 'sympathetic-nerve-block' }, { title: 'Piriformis block', to: 'peripheral-nerve-block' }, { title: 'Sciatic nerve block', to: 'peripheral-nerve-block' }, { title: 'Stellate ganglion block', to: 'sympathetic-nerve-block' }, { title: 'Carpal tunnel block', to: 'peripheral-nerve-block' }] },
  { slug: 'head-and-neck-pain', title: 'Head and neck pain', icon: 'heart', lede: 'Nerve blocks and ablation for head and facial pain.',
    items: [{ title: 'Botox injections', to: 'botox-injections' }, { title: 'Mandibular and maxillary nerve blocks', to: 'peripheral-nerve-block' }, { title: 'Sphenopalatine nerve block', to: 'peripheral-nerve-block' }, { title: 'Supraorbital and infraorbital nerve block', to: 'peripheral-nerve-block' }, { title: 'Trigeminal ganglion block', to: 'peripheral-nerve-block' }, { title: 'Trigeminal ganglion radiofrequency ablation', to: 'radiofrequency-treatments' }] },
  { slug: 'cancer-pain', title: 'Cancer pain', icon: 'heart', lede: 'Neurolytic nerve blocks for severe cancer-related pain.',
    items: [{ title: 'Neurolytic celiac plexus block', to: 'sympathetic-nerve-block' }, { title: 'Neurolytic ganglion impar', to: 'sympathetic-nerve-block' }, { title: 'Neurolytic superior hypogastric plexus block', to: 'sympathetic-nerve-block' }] },
  { slug: 'surgical-interventions', title: 'Surgical interventions', icon: 'badge', lede: 'Implants and minimally invasive procedures for long-lasting pain.',
    items: [{ title: 'Intrathecal pump trial, insertion and medication management', to: 'intrathecal-pump' }, { title: 'Kyphoplasty', to: 'kyphoplasty' }, { title: 'MILD procedure', to: 'lumbar-decompression' }, { title: 'Peripheral nerve stimulators', to: 'spinal-cord-stimulation' }, { title: 'Spinal cord stimulators', to: 'spinal-cord-stimulation' }] },
];

export const groupHref = (g: Group) => `${categoryBase}/by-condition/${g.slug}`;
export const itemHref = (slug?: string) => {
  if (!slug) return undefined;
  const p = procedures.find((x) => x.slug === slug);
  return p ? procedureHref(p) : undefined;
};
