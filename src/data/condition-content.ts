// Copy for each condition page. General wording only: the clinic's doctors must review it before launch.
// Photos live in condition-images.json as { slug: [{file, alt} x3] }.
import images from './condition-images.json';

type T = { title: string; to: string; text: string };
type Tip = { title: string; text: string };
type Faq = { q: string; a: string };
export type Condition = {
  slug: string; title: string; short: string; intro: string[]; causes: string[]; symptoms: string[]; redFlags: string[];
  treatments: T[]; tips: Tip[]; faqs: Faq[]; related: string[]; photos?: string[]; alts?: string[];
};

const c = (x: Condition) => x;

export const conditionList: Condition[] = [
  c({
    slug: 'back-pain', title: 'Back pain', short: 'Aching, tight or sharp pain in the lower or upper back',
    intro: ['Back pain is one of the most common reasons people see a doctor. It can start suddenly after a lift or a twist, or build slowly over months.', 'Our doctors look for the true source of your pain first. Then we build a plan that eases it and helps you move again.'],
    causes: ['Muscle or ligament strain', 'Worn facet joints', 'Disc problems', 'Narrowing of the spinal canal', 'Sacroiliac joint irritation', 'Long hours of sitting or heavy lifting'],
    symptoms: ['Dull ache or stiffness', 'Sharp pain when you bend or twist', 'Pain that spreads to the hips or legs', 'Pain that is worse after sitting', 'Muscle spasms', 'Trouble standing up straight'],
    redFlags: ['Loss of bladder or bowel control', 'Numbness in the groin area', 'Sudden weakness in a leg', 'Pain with fever or after a fall'],
    treatments: [
      { title: 'Epidural steroid injections', to: 'epidural-steroid-injections', text: 'Calms swollen nerves in the spine.' },
      { title: 'Facet joint injections', to: 'facet-joint-injections', text: 'Targets painful joints in the back.' },
      { title: 'Radiofrequency treatments', to: 'radiofrequency-treatments', text: 'Quiets the nerves that send pain signals.' },
      { title: 'Trigger point injections', to: 'trigger-point-injections', text: 'Relaxes tight knots in the muscle.' },
    ],
    tips: [{ title: 'Keep moving', text: 'Short, gentle walks often help more than long rest.' }, { title: 'Lift with your legs', text: 'Bend your knees and keep the load close to your body.' }, { title: 'Change position often', text: 'Stand up and stretch when you sit for a long time.' }, { title: 'Follow your plan', text: 'Do the exercises your care team gives you.' }],
    faqs: [
      { q: 'When should I see a pain doctor for back pain?', a: 'See us if pain lasts more than a few weeks, keeps coming back, or limits your day. Get urgent care for any warning sign listed above.' },
      { q: 'Will I need surgery?', a: 'Most people do not. We start with the least invasive options and talk with you about every step.' },
      { q: 'Can injections help?', a: 'For many patients they can ease pain and open the door to exercise and recovery. We decide together after an exam.' },
    ],
    related: ['herniated-disc', 'sciatica', 'joint-pain'],
  }),
  c({
    slug: 'neck-pain', title: 'Neck pain', short: 'Stiffness, aching or sharp pain in the neck and shoulders',
    intro: ['Neck pain can come from strain, a poor sleep position, an old injury or changes in the joints and discs of the neck.', 'We find what is behind your pain and treat it so you can turn your head, work and sleep with less trouble.'],
    causes: ['Muscle strain from posture or screens', 'Whiplash or old injuries', 'Worn neck joints', 'Disc changes in the neck', 'Pinched nerves', 'Stress and muscle tension'],
    symptoms: ['Stiff neck', 'Pain when you turn your head', 'Pain that spreads to the shoulder or arm', 'Headaches from the base of the skull', 'Tingling in the hands', 'Muscle tightness'],
    redFlags: ['Weakness or numbness in both arms', 'Trouble walking or balance problems', 'Neck pain with fever and a bad headache', 'Pain after a serious injury'],
    treatments: [
      { title: 'Radiofrequency treatments', to: 'radiofrequency-treatments', text: 'Eases pain from worn neck joints.' },
      { title: 'Facet joint injections', to: 'facet-joint-injections', text: 'Targets painful joints in the neck.' },
      { title: 'Trigger point injections', to: 'trigger-point-injections', text: 'Releases tight muscle knots.' },
      { title: 'Epidural steroid injections', to: 'epidural-steroid-injections', text: 'Calms an irritated nerve root.' },
    ],
    tips: [{ title: 'Raise your screen', text: 'Keep the top of the screen at eye level.' }, { title: 'Take short breaks', text: 'Stretch your neck and shoulders every hour.' }, { title: 'Check your pillow', text: 'Your neck should rest in a neutral line while you sleep.' }, { title: 'Use gentle heat', text: 'A warm pack can relax tight muscles.' }],
    faqs: [
      { q: 'Is neck pain serious?', a: 'Most neck pain gets better with care. See a doctor if it lasts, spreads to your arm, or comes with numbness or weakness.' },
      { q: 'Can poor posture cause it?', a: 'Yes. Long hours looking down at a phone or screen can strain the neck. Small changes help a lot.' },
      { q: 'What can a pain doctor add?', a: 'We can find the exact source of your pain and offer targeted treatments beyond rest and medicine.' },
    ],
    related: ['headaches', 'herniated-disc', 'arthritis'],
  }),
  c({
    slug: 'herniated-disc', title: 'Herniated disc', short: 'A spinal disc that presses on a nearby nerve',
    intro: ['The discs between your spine bones act like cushions. When one bulges or leaks, it can press on a nerve and cause pain, numbness or weakness.', 'We confirm the problem with an exam and imaging, then choose the gentlest treatment that gives you real relief.'],
    causes: ['Age-related wear of the disc', 'Lifting with a twisting motion', 'Sudden strain or injury', 'Repeated heavy work', 'Extra body weight', 'Family history'],
    symptoms: ['Pain in the back or neck', 'Pain, tingling or numbness down an arm or leg', 'Muscle weakness', 'Pain that is worse when you cough or sneeze', 'Trouble standing or walking for long', 'Burning or electric feeling in a limb'],
    redFlags: ['Loss of bladder or bowel control', 'Numbness in the saddle area', 'Fast-growing weakness in a leg or arm', 'Severe pain that does not ease with rest'],
    treatments: [
      { title: 'Epidural steroid injections', to: 'epidural-steroid-injections', text: 'Reduces swelling around the nerve.' },
      { title: 'Selective nerve root blocks', to: 'selective-nerve-root-blocks', text: 'Finds and treats the exact nerve.' },
      { title: 'MILD lumbar decompression', to: 'lumbar-decompression', text: 'A minimally invasive option for some lumbar problems.' },
      { title: 'Discography', to: 'discography', text: 'Helps pinpoint the painful disc.' },
    ],
    tips: [{ title: 'Avoid heavy lifting early on', text: 'Let the area calm down first.' }, { title: 'Walk gently', text: 'Easy movement helps recovery.' }, { title: 'Sit with support', text: 'Keep your lower back supported in a chair.' }, { title: 'Build core strength', text: 'Strong muscles take load off your discs.' }],
    faqs: [
      { q: 'Can a herniated disc heal on its own?', a: 'Many do improve over weeks to months. Treatment can ease pain while that happens.' },
      { q: 'Do I need an MRI?', a: 'Often yes, if symptoms last or spread. Your doctor will tell you if imaging will help your plan.' },
      { q: 'Is surgery the only fix?', a: 'No. Most people feel better with non-surgical care. We talk about all options with you.' },
    ],
    related: ['back-pain', 'sciatica', 'neck-pain'],
  }),
  c({
    slug: 'sciatica', title: 'Sciatica', short: 'Pain that runs from the lower back down the leg',
    intro: ['Sciatica is pain along the sciatic nerve, which runs from your lower back through the hip and down each leg. It usually affects one side.', 'Our doctors find what is pressing on the nerve and treat it at the source.'],
    causes: ['Herniated disc', 'Narrowing of the spinal canal', 'Bone spurs', 'Tight piriformis muscle', 'Sacroiliac joint problems', 'Injury or long periods of sitting'],
    symptoms: ['Shooting pain from the back or buttock down the leg', 'Tingling or "pins and needles"', 'Numbness in the leg or foot', 'Weakness in the leg', 'Pain that is worse when sitting', 'Burning feeling in the leg'],
    redFlags: ['Loss of bladder or bowel control', 'Numbness between the legs', 'Both legs becoming weak', 'Sudden severe pain after an injury'],
    treatments: [
      { title: 'Epidural steroid injections', to: 'epidural-steroid-injections', text: 'Calms the irritated nerve.' },
      { title: 'Selective nerve root blocks', to: 'selective-nerve-root-blocks', text: 'Shows which nerve causes the pain.' },
      { title: 'Peripheral nerve blocks', to: 'peripheral-nerve-block', text: 'Can ease pain from the sciatic or piriformis area.' },
      { title: 'Spinal cord stimulation', to: 'spinal-cord-stimulation', text: 'An option for long-lasting nerve pain.' },
    ],
    tips: [{ title: 'Do not stay in bed', text: 'Gentle walking is usually better than rest.' }, { title: 'Stretch lightly', text: 'Ask us which stretches are safe for you.' }, { title: 'Avoid long sitting', text: 'Stand and move every 30 minutes.' }, { title: 'Use heat or ice', text: 'Try both and keep what feels better.' }],
    faqs: [
      { q: 'How long does sciatica last?', a: 'Many cases improve in a few weeks. If it lasts longer, see us for a plan.' },
      { q: 'Is walking good for sciatica?', a: 'Often yes. Short, gentle walks keep the area moving. Stop if pain gets worse.' },
      { q: 'Can injections help?', a: 'They can reduce swelling around the nerve and give you time to heal and exercise.' },
    ],
    related: ['back-pain', 'herniated-disc', 'joint-pain'],
  }),
  c({
    slug: 'arthritis', title: 'Arthritis', short: 'Joint pain, stiffness and swelling',
    intro: ['Arthritis means inflammation or wear in a joint. It can affect the knees, hips, shoulders, hands and spine.', 'We help ease the pain so you can stay active, with options that fit your joints and your life.'],
    causes: ['Wear and tear over time (osteoarthritis)', 'Old joint injuries', 'Autoimmune conditions', 'Extra body weight', 'Family history', 'Repeated stress on a joint'],
    symptoms: ['Joint pain and stiffness', 'Swelling or warmth in a joint', 'Less range of motion', 'Pain that is worse after rest', 'Grinding or clicking feeling', 'Trouble with stairs or gripping'],
    redFlags: ['A hot, red, swollen joint with fever', 'Sudden inability to use a joint', 'Severe pain after an injury'],
    treatments: [
      { title: 'Joint injections', to: 'joint-injections', text: 'Brings relief right inside the joint.' },
      { title: 'Radiofrequency treatments', to: 'radiofrequency-treatments', text: 'Quiets the nerves around a painful joint.' },
      { title: 'Peripheral nerve blocks', to: 'peripheral-nerve-block', text: 'Can ease pain around the knee, hip or shoulder.' },
      { title: 'Facet joint injections', to: 'facet-joint-injections', text: 'For arthritis in the spine.' },
    ],
    tips: [{ title: 'Stay active', text: 'Low-impact movement keeps joints flexible.' }, { title: 'Protect your joints', text: 'Use good form and take breaks from repeated tasks.' }, { title: 'Manage your weight', text: 'Less weight means less stress on joints.' }, { title: 'Warm up first', text: 'A few minutes of gentle motion helps stiff joints.' }],
    faqs: [
      { q: 'Can arthritis be cured?', a: 'Most types cannot be cured, but pain and stiffness can be managed well.' },
      { q: 'How often can I have a joint injection?', a: 'It depends on the joint and the medicine. Your doctor will set a safe plan.' },
      { q: 'Should I exercise with arthritis?', a: 'Yes, in a gentle way. We can guide you on what is safe.' },
    ],
    related: ['joint-pain', 'back-pain', 'neck-pain'],
  }),
  c({
    slug: 'headaches', title: 'Headaches', short: 'Tension headaches, migraines and nerve-related head pain',
    intro: ['Headaches have many causes, from muscle tension to nerves in the head and neck. Frequent headaches can take over your days.', 'We look for the pattern and the source, then treat it with care that fits you.'],
    causes: ['Muscle tension in the neck and shoulders', 'Migraine', 'Irritated nerves in the head or neck', 'Stress and poor sleep', 'Jaw or neck joint problems', 'Old head or neck injuries'],
    symptoms: ['Throbbing or pressing head pain', 'Pain behind the eyes', 'Pain from the base of the skull', 'Sensitivity to light or sound', 'Nausea with the pain', 'Stiff neck and shoulders'],
    redFlags: ['Sudden, worst headache of your life', 'Headache with fever, stiff neck or confusion', 'Headache with weakness, vision loss or trouble speaking', 'New headaches after a head injury'],
    treatments: [
      { title: 'Botox injections', to: 'botox-injections', text: 'An option for chronic migraine.' },
      { title: 'Peripheral nerve blocks', to: 'peripheral-nerve-block', text: 'Calms nerves in the head and face.' },
      { title: 'Trigger point injections', to: 'trigger-point-injections', text: 'Eases tight neck and shoulder muscles.' },
      { title: 'Radiofrequency treatments', to: 'radiofrequency-treatments', text: 'For headaches that start in the neck joints.' },
    ],
    tips: [{ title: 'Keep a headache diary', text: 'Write down when they start and what came before.' }, { title: 'Sleep on a schedule', text: 'Go to bed and wake up at the same times.' }, { title: 'Drink water', text: 'Dehydration can trigger head pain.' }, { title: 'Relax your neck', text: 'Gentle stretches can ease tension.' }],
    faqs: [
      { q: 'When is a headache an emergency?', a: 'Get urgent care for a sudden severe headache, or one with fever, stiff neck, weakness, vision loss or confusion.' },
      { q: 'Can Botox treat headaches?', a: 'It is approved for chronic migraine in adults. We will tell you if you may qualify.' },
      { q: 'Do I need a scan?', a: 'Not always. We decide after a careful history and exam.' },
    ],
    related: ['neck-pain', 'fibromyalgia', 'back-pain'],
  }),
  c({
    slug: 'fibromyalgia', title: 'Fibromyalgia', short: 'Widespread muscle pain, tiredness and tender spots',
    intro: ['Fibromyalgia causes pain all over the body, often with deep tiredness and poor sleep. The pain is real, even when scans look normal.', 'We listen, rule out other causes, and build a gentle plan to calm symptoms and help you function.'],
    causes: ['Not fully understood', 'Changes in how the body handles pain signals', 'Stress or illness', 'Poor sleep', 'Family history', 'Other pain conditions'],
    symptoms: ['Widespread muscle aches', 'Constant tiredness', 'Trouble sleeping', 'Tender spots on the body', 'Brain fog', 'Morning stiffness'],
    redFlags: ['Sudden new weakness', 'Unexplained weight loss or fever', 'Swollen, hot joints', 'Thoughts of harming yourself: call or text 988 right away'],
    treatments: [
      { title: 'Trigger point injections', to: 'trigger-point-injections', text: 'Eases tight, tender muscle areas.' },
      { title: 'Intravenous infusions', to: 'intravenous-infusions', text: 'Supportive care when your doctor finds it suitable.' },
      { title: 'Peripheral nerve blocks', to: 'peripheral-nerve-block', text: 'Can calm a painful nerve area.' },
      { title: 'Joint injections', to: 'joint-injections', text: 'For joints that add to the pain.' },
    ],
    tips: [{ title: 'Pace yourself', text: 'Balance activity and rest through the day.' }, { title: 'Move gently', text: 'Walking, stretching or water exercise can help.' }, { title: 'Protect your sleep', text: 'Keep a steady routine and a calm bedroom.' }, { title: 'Track your triggers', text: 'Notice what makes symptoms flare.' }],
    faqs: [
      { q: 'Is fibromyalgia real?', a: 'Yes. It is a recognized condition, and relief is possible with the right plan.' },
      { q: 'Is there a test for it?', a: 'No single test. Doctors use your history and an exam, and rule out other causes.' },
      { q: 'What helps most?', a: 'A mix of gentle exercise, sleep care, stress care and targeted treatment works best for many people.' },
    ],
    related: ['back-pain', 'headaches', 'joint-pain'],
  }),
  c({
    slug: 'joint-pain', title: 'Joint pain', short: 'Pain in the knee, hip, shoulder or other joints',
    intro: ['Joint pain can limit walking, lifting and sleep. It may come from an injury, arthritis or overuse.', 'We find the painful joint and the nerves around it, then choose treatment to bring you relief.'],
    causes: ['Arthritis', 'Past sports or work injuries', 'Overuse', 'Bursitis or tendon problems', 'Sacroiliac joint irritation', 'Changes in joint cartilage'],
    symptoms: ['Pain when you move the joint', 'Swelling or stiffness', 'Clicking or locking', 'Pain that is worse at night', 'Weakness around the joint', 'Trouble with stairs'],
    redFlags: ['A hot, red, swollen joint with fever', 'Sudden severe pain after a fall', 'A joint that gives way or cannot bear weight'],
    treatments: [
      { title: 'Joint injections', to: 'joint-injections', text: 'Targets the knee, hip, shoulder or sacroiliac joint.' },
      { title: 'Radiofrequency treatments', to: 'radiofrequency-treatments', text: 'Quiets nerves that carry joint pain.' },
      { title: 'Peripheral nerve blocks', to: 'peripheral-nerve-block', text: 'Can relieve pain around a joint.' },
      { title: 'Trigger point injections', to: 'trigger-point-injections', text: 'Relaxes tight muscles around the joint.' },
    ],
    tips: [{ title: 'Rest, then move', text: 'Give the joint a break, then restart gently.' }, { title: 'Strengthen nearby muscles', text: 'Strong muscles support the joint.' }, { title: 'Use the right shoes', text: 'Good support lowers stress on knees and hips.' }, { title: 'Ice after activity', text: 'Cold can ease swelling after a flare.' }],
    faqs: [
      { q: 'How do I know which joint hurts?', a: 'An exam can find it. Sometimes pain that feels like the hip comes from the back or the sacroiliac joint.' },
      { q: 'Do injections wear off?', a: 'Relief can last for different lengths of time. We plan follow-up with you.' },
      { q: 'Will I need a joint replacement?', a: 'Not always. Many people stay active for years with non-surgical care.' },
    ],
    related: ['arthritis', 'back-pain', 'sciatica'],
  }),
];

// Attach 3 photos once they exist in condition-images.json
for (const x of conditionList) {
  const imgs = (images as Record<string, { file: string; alt: string }[]>)[x.slug];
  if (imgs && imgs.length === 3) {
    x.photos = imgs.map((i) => `/images/${i.file}.webp`);
    x.alts = imgs.map((i) => i.alt);
  }
}
