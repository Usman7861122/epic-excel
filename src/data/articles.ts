// Blog article bodies. General education only: the clinic's doctors must review before launch.
export type Article = { slug: string; intro: string; sections: { h: string; p?: string[]; ul?: string[] }[]; takeaway: string };

export const articles: Record<string, Article> = {
  'when-to-see-a-pain-specialist': {
    slug: 'when-to-see-a-pain-specialist',
    intro: 'Most back pain gets better in a few weeks. When it does not, guessing and waiting can cost you months of comfort. Here is how to know when it is time to see a pain specialist.',
    sections: [
      { h: 'Signs it is time', ul: ['Pain lasts longer than 4 to 6 weeks.', 'Pain wakes you at night or keeps you from work.', 'Pain spreads into a leg or arm, or you feel tingling.', 'Pills, rest or physical therapy have not helped enough.', 'You are starting to avoid things you enjoy.'] },
      { h: 'Get help right away if', ul: ['You lose control of your bladder or bowels.', 'You have new weakness or numbness in your legs.', 'Pain follows a serious fall or accident.', 'You have fever with back pain.'], p: ['These can be signs of a serious problem. Call 911 or go to the emergency room.'] },
      { h: 'What a pain specialist does', p: ['A pain specialist looks for the source of your pain, not just the symptom. We listen, examine you, review any scans and build a plan that starts with the gentlest options.'] },
      { h: 'Waiting has a cost', p: ['Long-lasting pain can change how your body moves and how you sleep and feel. An earlier plan often means a simpler fix.'] },
    ],
    takeaway: 'If pain is lasting, spreading or limiting your life, book a visit. You do not need to wait until it is unbearable.',
  },
  'first-pain-management-visit': {
    slug: 'first-pain-management-visit',
    intro: 'A first visit can feel unknown. Here is a simple walk through what happens, so you can arrive calm and ready.',
    sections: [
      { h: 'Before you come', ul: ['Bring your ID and insurance card.', 'Bring a list of your medicines.', 'Bring past scans or reports if you have them.', 'Write down where it hurts and what makes it better or worse.'] },
      { h: 'At the visit', p: ['We ask about your pain, your health and your goals. Then we do a gentle physical exam. We may look at your movement, strength and reflexes.'] },
      { h: 'Your plan', p: ['We explain what we think is going on in plain words. Together we choose a plan. It often starts with non-operative care such as medicine, therapy or a targeted injection.'] },
      { h: 'Questions to ask', ul: ['What do you think is causing my pain?', 'What are my options and their risks?', 'How soon might I feel better?', 'What can I do at home?'] },
    ],
    takeaway: 'You are in charge of your care. Ask questions, and tell us what matters most to you.',
  },
  'herniated-disc-without-surgery': {
    slug: 'herniated-disc-without-surgery',
    intro: 'A herniated disc can hurt a lot, but most people do not need surgery. Many improve with simple steps. Here are common options to talk about with your doctor.',
    sections: [
      { h: 'What it is', p: ['Spinal discs are soft cushions between the bones. A herniated disc happens when some of the cushion pushes out and may press on a nerve. This can cause back or neck pain, and pain, numbness or tingling in an arm or leg.'] },
      { h: 'Steps to try first', ul: ['Staying gently active instead of long bed rest.', 'Physical therapy and home exercises.', 'Medicines your doctor recommends.', 'Heat or ice for comfort.'] },
      { h: 'Minimally invasive options', ul: ['Epidural steroid injections to calm inflammation near the nerve.', 'Nerve blocks to ease nerve pain.', 'Procedures that relieve pressure on the spine, when they fit.'] },
      { h: 'When surgery is discussed', p: ['Surgery may be considered if you have serious weakness, loss of bladder or bowel control, or severe pain that does not improve after other care. Your doctor will explain the risks and benefits.'] },
    ],
    takeaway: 'Ask about all your options before choosing surgery. A pain specialist can guide you step by step.',
  },
};
