// Public Google reviews, collected from excelpainconsultants.com/testimonials (Dec 2026).
// Names are shortened to first name + last initial. Text is verbatim; "…" marks trimmed text.
export type Review = { name: string; date: string; rating: number; text: string; featured?: boolean };

export const googleReviewUrl = 'https://g.page/r/CfQwWqR0bRPKEAI/review';
export const reviewCount = 42;

export const reviews: Review[] = [
  {
    name: 'Bernadette J.',
    date: 'October 2021',
    rating: 5,
    featured: true,
    text: 'I have had back pain and radiating pain down my right leg and lumbar spine for years. I was seeing a Dr (no name) that had me coming in every two-three weeks because what he was doing and made sure it didn’t last! I then found Dr Arif and he and his staff are so sweet and kind. He talks to u while doing procedures like epidurals and trigger points. His epidurals last 2-3 months there have been things I haven’t been able to do for sometime and thanks to Dr Arif I can now do things! I recommend that if you truly need a great Dr then go see Dr Arif he is amazing and the staff is kind and sweet',
  },
  {
    name: 'John B.',
    date: 'October 2021',
    rating: 5,
    text: 'Dr. Arif is the best pain specialist I have ever seen. He actually cares about his patients and wants to see improvement. He has changed my life in regards to pain management and I will be forever grateful.',
  },
  {
    name: 'David P.',
    date: 'October 2021',
    rating: 5,
    text: 'Dr. Arif and the staff were very welcoming and down to earth. I had 2 lower lumbar injections and the team did a great job at pin pointing the best locations for pain relief. I went from constant pain and being limited to a few minutes of standing to very minimal pain and normal activities. This has been a blessing…',
  },
  {
    name: 'Paula H.',
    date: 'October 2021',
    rating: 5,
    text: 'Helped my husband with his neck pain. He helped him more than any other doctor.',
  },
  {
    name: 'Amy B.',
    date: 'March 2021',
    rating: 5,
    text: 'Special shoutout to Mandie in the office, she’s been so great helping me transfer over all my medical records from out of state and from a new orthopedic surgeon and keeping in touch with me via text (which I greatly prefer lol). Great office, friendly folks, I’m grateful to have found a place that really takes the time to help me out and really cares about what I need. Highly recommended!!',
  },
  {
    name: 'Mike H.',
    date: 'March 2021',
    rating: 5,
    text: 'Such a friendly and prompt staff. Very professional',
  },
  {
    name: 'Julie C.',
    date: 'September 2021',
    rating: 5,
    text: '…most of all the Dr and Jackie are so amazing would never go anywhere else been coming for years.',
  },
  {
    name: 'Nadine C.',
    date: 'September 2021',
    rating: 5,
    text: 'This is one of the great staff and doctor Arif is amazing.and the office manager Jackie is the greatest person ever.',
  },
];
