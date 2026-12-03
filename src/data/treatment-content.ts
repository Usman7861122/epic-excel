// Page copy for each procedure page. Short and general on purpose.
// TODO: have the clinic's doctors review all medical wording before launch.
type Row = [string, string];
export type Copy = {
  whatTitle: string;
  what: [string, string];
  benefits: [Row, Row, Row, Row];
  steps: [Row, Row, Row];
  faqs: Row[];
};

const exam: Row = ['Exam and talk', 'Your doctor reviews your pain, your history and past treatments, and checks if this option fits.'];
const follow: Row = ['Follow-up', 'We check how you are doing and decide the next step together.'];
const insurance: Row = ['Does insurance cover it?', 'Coverage varies by plan and reason for treatment. Call our office and we will help you check.'];
const tell: Row = ['What should I tell my doctor first?', 'Share your medicines (especially blood thinners), allergies, any pregnancy, and past reactions to injections or dye.'];

export const copy: Record<string, Copy> = {
  discography: {
    whatTitle: 'A closer look at a painful disc',
    what: [
      'Discography is a test that helps find which spinal disc is causing your pain. Contrast dye is placed in the disc while your doctor watches on X-ray.',
      'The images can show disc tears, herniation and wear. This helps your care team choose a treatment that targets the right spot.',
    ],
    benefits: [['Pinpoints the source', 'Shows which disc is behind your pain.'], ['Clearer images', 'Dye helps show tears and herniation.'], ['Guides your plan', 'Results help choose the next treatment.'], ['Done in the office', 'A planned visit, guided by X-ray.']],
    steps: [exam, ['The test', 'Dye is placed in the disc under X-ray guidance. You may be asked how it feels.'], ['Review results', 'We go over the images and what they mean for your plan.']],
    faqs: [['Will it hurt?', 'You may feel pressure. Your usual pain can briefly return, which helps your doctor find the source.'], ['Is it a treatment?', 'It is mainly a diagnostic test. The results guide which treatment may help.'], tell, insurance],
  },
  'epidural-scar-tissue-lysis': {
    whatTitle: 'Freeing nerves from scar tissue',
    what: [
      'Scar tissue can build up around spinal nerves after surgery or injury. It can keep nerves irritated and pain going.',
      'Epidural scar tissue lysis breaks up that scar tissue so the nerves have more room. Your doctor uses X-ray guidance to reach the right area.',
    ],
    benefits: [['Targets the cause', 'Works on scar tissue around the nerves.'], ['Image guided', 'X-ray helps place treatment precisely.'], ['No large incision', 'Done through a small opening.'], ['Part of a plan', 'Often paired with therapy or medicine.']],
    steps: [exam, ['The procedure', 'Your doctor works through a small opening, guided by X-ray.'], follow],
    faqs: [['Who is it for?', 'It is often considered when pain continues after spine surgery or injury and scar tissue is suspected.'], ['Does it hurt?', 'Your doctor numbs the area first. Tell the team if you feel anything unusual.'], tell, insurance],
  },
  'epidural-steroid-injections': {
    whatTitle: 'Calm irritated spinal nerves',
    what: [
      'An epidural steroid injection places steroid medicine near the spinal nerves. Steroids reduce swelling and irritation, which can ease pain.',
      'It is commonly used for spinal stenosis, disc problems and pain that travels down an arm or leg.',
    ],
    benefits: [['Targeted', 'Medicine goes near the irritated nerve.'], ['Short visit', 'Done in the office with image guidance.'], ['Room to move', 'Less pain can make therapy easier.'], ['No surgery', 'A non-surgical option.']],
    steps: [exam, ['The injection', 'Your doctor numbs the skin and places the medicine using X-ray guidance.'], follow],
    faqs: [['How many injections will I need?', 'Your doctor will decide based on how you respond. Some people need one, others more.'], ['Does it hurt?', 'You may feel pressure or a brief pinch. The skin is numbed first.'], tell, insurance],
  },
  'facet-joint-injections': {
    whatTitle: 'Ease painful joints in the spine',
    what: [
      'Facet joints are small joints along the spine that help you bend and twist. When they are irritated, they can cause neck or back pain.',
      'A facet joint injection numbs or treats these joints. Less pain can also make physical therapy easier.',
    ],
    benefits: [['Targeted', 'Treats the joint that hurts.'], ['Helps find the source', 'Relief can show the joint is the cause.'], ['Supports therapy', 'Less pain makes exercise easier.'], ['Office visit', 'Done with image guidance.']],
    steps: [exam, ['The injection', 'Medicine is placed in or near the joint under imaging guidance.'], follow],
    faqs: [['What does it treat?', 'Neck and back pain that comes from the facet joints, often worse with bending or twisting.'], ['Does it hurt?', 'You may feel a brief pinch. The skin is numbed first.'], tell, insurance],
  },
  'intravenous-infusions': {
    whatTitle: 'Medicine through an IV, with close care',
    what: [
      'An intravenous (IV) infusion gives medicine straight into a vein. It is used for chronic pain and for cancer-related pain.',
      'Your team monitors you during the visit and builds the plan around your needs.',
    ],
    benefits: [['Direct delivery', 'Medicine enters the bloodstream.'], ['Monitored', 'Our team watches you during treatment.'], ['Planned for you', 'Medicine and schedule fit your needs.'], ['In the office', 'No hospital stay for a routine visit.']],
    steps: [exam, ['Infusion visit', 'A small IV is placed and the medicine is given slowly while we monitor you.'], follow],
    faqs: [['How long does a visit take?', 'It depends on the medicine. Your team will tell you before you start.'], ['Is it safe?', 'Infusions are given under medical supervision. Tell us about your health history and medicines.'], tell, insurance],
  },
  'joint-injections': {
    whatTitle: 'Less inflammation in a painful joint',
    what: [
      'Joint injections place steroid medicine into a joint such as the knee, hip or shoulder. Steroids help reduce inflammation and pain.',
      'Your doctor uses ultrasound or X-ray to guide the needle to the right spot.',
    ],
    benefits: [['Image guided', 'Ultrasound or X-ray guides the needle.'], ['Targets inflammation', 'Medicine goes into the joint.'], ['Quick visit', 'Done in the office.'], ['Helps you move', 'Less pain can ease movement.']],
    steps: [exam, ['The injection', 'The skin is numbed and medicine is placed in the joint with imaging guidance.'], follow],
    faqs: [['Which joints can be treated?', 'Common choices are the knee, hip and shoulder. Your doctor will tell you what fits your pain.'], ['Does it hurt?', 'Most people feel a brief pinch or pressure.'], tell, insurance],
  },
  kyphoplasty: {
    whatTitle: 'Support for a spine fracture',
    what: [
      'A compression fracture is a break in a bone of the spine. Kyphoplasty helps stabilize the broken bone by filling it with bone cement.',
      'It is a minimally invasive procedure done through small openings, guided by imaging.',
    ],
    benefits: [['Stabilizes the bone', 'Cement supports the fractured vertebra.'], ['Small openings', 'No large surgical cut.'], ['Image guided', 'Imaging helps place treatment.'], ['Planned with you', 'Your doctor reviews imaging first.']],
    steps: [['Exam and imaging', 'Your doctor reviews your pain and your scans to confirm a compression fracture.'], ['The procedure', 'Bone cement is placed in the vertebra through small openings, guided by imaging.'], follow],
    faqs: [['Who is it for?', 'It is considered for painful vertebral compression fractures. Your doctor will review your scans first.'], ['Is it surgery?', 'It is a minimally invasive procedure. Your doctor will explain what to expect.'], tell, insurance],
  },
  'lumbar-decompression': {
    whatTitle: 'More room in the lower spinal canal',
    what: [
      'Lumbar spinal stenosis happens when the space in the lower spinal canal gets narrow. This can press on nerves and cause pain or leg symptoms.',
      'Minimally Invasive Lumbar Decompression (MILD) removes tissue that narrows the canal. It is done as an outpatient procedure through a very small opening.',
    ],
    benefits: [['Minimally invasive', 'A very small opening, no large incision.'], ['Outpatient', 'Most people go home the same day.'], ['Targets the cause', 'Removes tissue that narrows the canal.'], ['Planned with imaging', 'Your doctor reviews your scans first.']],
    steps: [['Exam and imaging', 'Your doctor reviews your symptoms and scans to see if MILD fits.'], ['The procedure', 'Tissue is removed through a small opening, guided by imaging.'], follow],
    faqs: [['Who is it for?', 'It is considered for lumbar spinal stenosis. Your doctor will review your scans and history.'], ['Is it surgery?', 'It is a minimally invasive outpatient procedure. Your doctor will explain what to expect.'], tell, insurance],
  },
  'peripheral-nerve-block': {
    whatTitle: 'Numb a targeted nerve',
    what: [
      'A peripheral nerve block places numbing medicine near a specific nerve. It can help find which nerve is causing pain, and it can also treat that pain.',
      'It is used for nerve pain and for pain in the arms, legs and other areas.',
    ],
    benefits: [['Targeted', 'Works on one nerve or area.'], ['Helps diagnose', 'Relief shows which nerve is involved.'], ['Quick visit', 'Done in the office.'], ['Image guided', 'Imaging can help place the needle.']],
    steps: [exam, ['The block', 'Medicine is placed near the nerve, often with ultrasound or X-ray guidance.'], follow],
    faqs: [['What does it treat?', 'Nerve pain and pain in a specific area, such as an arm, leg or shoulder.'], ['Does it hurt?', 'You may feel a brief pinch. The skin is numbed first.'], tell, insurance],
  },
  'radiofrequency-treatments': {
    whatTitle: 'Heat that quiets pain signals',
    what: [
      'Radiofrequency treatment uses heat to disrupt pain signals from specific nerves. It is often used for facet joint pain and other joint pain.',
      'Doctors often use a test block first to check that the targeted nerve is the source of your pain.',
    ],
    benefits: [['Targets pain signals', 'Heat quiets the nerve that carries pain.'], ['Image guided', 'X-ray helps place the needle.'], ['Outpatient', 'Done in the office.'], ['After a test block', 'Confirms the right nerve first.']],
    steps: [exam, ['The treatment', 'A small needle is guided to the nerve and heat is applied for a short time.'], follow],
    faqs: [['How long does relief last?', 'It varies from person to person. Your doctor will explain what to expect.'], ['Does it hurt?', 'The skin is numbed first. You may feel pressure or warmth.'], tell, insurance],
  },
  'selective-nerve-root-blocks': {
    whatTitle: 'Find and treat one irritated nerve',
    what: [
      'A selective nerve root block places medicine around one specific nerve root as it leaves the spine.',
      'It helps identify which nerve is causing your arm or leg pain, and it can also treat that pain.',
    ],
    benefits: [['Very targeted', 'Treats one nerve root.'], ['Helps diagnose', 'Relief shows the nerve involved.'], ['Image guided', 'X-ray guides the needle.'], ['Office visit', 'A short procedure.']],
    steps: [exam, ['The block', 'Medicine is placed near the nerve root under X-ray guidance.'], follow],
    faqs: [['What symptoms does it help with?', 'Pain, tingling or weakness that travels into an arm or leg from an irritated nerve.'], ['Does it hurt?', 'You may feel pressure or a brief pinch. The skin is numbed first.'], tell, insurance],
  },
  'spinal-cord-stimulation': {
    whatTitle: 'Mild signals that block pain',
    what: [
      'A spinal cord stimulator sends mild electrical signals to the spinal cord. These signals can block pain messages before they reach the brain.',
      'It is used for chronic arm and leg pain when other treatments have not given enough relief.',
    ],
    benefits: [['Drug-free relief', 'Works through gentle signals.'], ['Trial first', 'Often tested before a permanent device.'], ['Adjustable', 'Settings can be changed to fit you.'], ['For chronic pain', 'Considered after other options.']],
    steps: [exam, ['Trial', 'A temporary system lets you test how well it works in daily life.'], ['Decision', 'If it helps, we talk about a permanent device and next steps.']],
    faqs: [['Who is it for?', 'People with long-lasting limb pain who have not had enough relief from other care.'], ['What is a trial?', 'A short test of the stimulator before any permanent device is placed.'], tell, insurance],
  },
  'intrathecal-pump': {
    whatTitle: 'Medicine delivered where it works',
    what: [
      'An intrathecal pump is a small device that delivers medicine continuously into the spinal fluid. This can allow small doses to work well.',
      'It is used for severe, long-lasting pain. The care includes a trial, placement of the pump and ongoing medicine management.',
    ],
    benefits: [['Steady delivery', 'Medicine is given continuously.'], ['Trial first', 'We test the approach before placing a pump.'], ['Ongoing care', 'Refills and dose changes in the office.'], ['For severe pain', 'Considered after other options.']],
    steps: [exam, ['Trial', 'A trial checks how well the medicine works for you.'], ['Pump and follow-up', 'If it helps, the pump is placed and your team manages refills and dosing.']],
    faqs: [['Who is it for?', 'People with severe, long-lasting pain who have not had enough relief from other treatments.'], ['How is the pump managed?', 'Your team refills the pump and adjusts the dose during visits.'], tell, insurance],
  },
  'sympathetic-nerve-block': {
    whatTitle: 'Test and treat sympathetic nerve pain',
    what: [
      'The sympathetic nerve chain runs along the spine and helps control things like blood flow. Sometimes it is involved in pain.',
      'A sympathetic nerve block places medicine near these nerves. It can help show if they are part of your pain, and it may treat that pain.',
    ],
    benefits: [['Helps diagnose', 'Shows if these nerves are involved.'], ['May treat pain', 'Relief can last beyond the numbing time.'], ['Image guided', 'Imaging helps place the needle.'], ['Office visit', 'Planned and monitored.']],
    steps: [exam, ['The block', 'Medicine is placed near the nerve chain under imaging guidance.'], follow],
    faqs: [['What areas can it treat?', 'Your doctor chooses the type of block based on where your pain is, such as the face and arm, abdomen or leg.'], ['Does it hurt?', 'The skin is numbed first. Tell the team if you feel anything unusual.'], tell, insurance],
  },
  'trigger-point-injections': {
    whatTitle: 'Release tight muscle knots',
    what: [
      'A trigger point is a tight knot in a muscle that can cause pain in the area and sometimes beyond it.',
      'Trigger point injections place medicine, such as a corticosteroid, into these knots to help ease the pain.',
    ],
    benefits: [['Targets the knot', 'Medicine goes right to the tight spot.'], ['Quick visit', 'A short in-office procedure.'], ['Eases muscle pain', 'Helps neck, shoulder and back muscles.'], ['Pairs with therapy', 'Looser muscles can stretch more easily.']],
    steps: [exam, ['The injections', 'Your doctor finds the knots and places small injections in them.'], follow],
    faqs: [['Does it hurt?', 'You may feel a brief ache or twitch when the needle reaches the knot.'], ['How many knots can be treated?', 'Your doctor will decide at the visit based on your pain.'], tell, insurance],
  },
};
