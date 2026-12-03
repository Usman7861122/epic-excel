import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { site } from '../../data/site';

const DURATION = 7000;

const slides = [
  {
    label: 'Consultation',
    image: '/images/hero-spine-consult.webp',
    pos: '60% 40%',
    eyebrow: 'Pain management · Beaver Falls, PA',
    lead: 'Pain relief that gets you back to your',
    accent: 'life.',
    text: 'Board-certified pain doctors, a real exam and a plan made for you. Most visits start with one thing: we listen.',
  },
  {
    label: 'Recovery',
    image: '/images/hero-active-recovery.webp',
    pos: '50% 55%',
    eyebrow: 'Sports injuries · Joint and nerve pain',
    lead: 'Back in the game, without the',
    accent: 'pain.',
    text: 'Precise, minimally invasive procedures and smart rehab for injuries that rest and pills have not fixed.',
  },
  {
    label: 'Everyday life',
    image: '/images/hero-senior-active.webp',
    pos: '55% 45%',
    eyebrow: 'Chronic pain care · Over 12 years of experience',
    lead: 'More mornings you truly',
    accent: 'enjoy.',
    text: 'Gentle, multimodal care for long-term pain, so walks, work and weekends feel easy again.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function HeroIsland() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const start = useRef(Date.now());

  const go = useCallback((n: number) => {
    setIdx((n + slides.length) % slides.length);
    start.current = Date.now();
    setTick(0);
  }, []);

  useEffect(() => {
    slides.forEach((s) => {
      const i = new Image();
      i.src = s.image;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    start.current = Date.now() - tick * DURATION;
    const id = setInterval(() => {
      const p = (Date.now() - start.current) / DURATION;
      if (p >= 1) {
        setIdx((i) => (i + 1) % slides.length);
        start.current = Date.now();
        setTick(0);
      } else setTick(p);
    }, 60);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, idx]);

  const s = slides[idx];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Epic Excel Pain Consultants highlights"
      className="relative h-[calc(100svh-7.5rem)] min-h-[600px] overflow-hidden bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h1 className="sr-only">Epic Excel Pain Consultants: pain management doctors in Beaver Falls, Pennsylvania</h1>

      {/* images */}
      <AnimatePresence initial={false}>
        <motion.div
          key={idx}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        >
          <motion.img
            src={s.image}
            alt=""
            fetchPriority={idx === 0 ? 'high' : 'auto'}
            className="h-full w-full object-cover"
            style={{ objectPosition: s.pos, transformOrigin: '0% 50%' }}
            initial={{ scale: 1 }}
            animate={{ scale: 1.14 }}
            transition={{ duration: 9, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(11,37,64,.94)_0%,rgba(11,37,64,.72)_38%,rgba(11,37,64,.15)_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/80 to-transparent" />

      {/* text layer */}
      <div className="wrap relative flex h-full items-center pb-24">
        <AnimatePresence mode="wait">
          <motion.div key={idx} variants={container} initial="hidden" animate="show" exit="exit" className="max-w-[36rem]" aria-live="polite">
            <motion.p variants={item} className="eyebrow eyebrow-light">
              {s.eyebrow}
            </motion.p>
            <motion.h2 variants={item} className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.04]">
              {s.lead} <em className="italic text-mint">{s.accent}</em>
            </motion.h2>
            <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {s.text}
            </motion.p>
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="/contact" className="btn btn-appt btn-appt-light">
                <span className="spark" />
                <span className="spark" />
                <span className="spark" />
                <Icon name="calendar" size={16} />
                Book appointment
              </a>
              <a href={site.phoneHref} className="btn btn-light">
                <Icon name="phone" size={16} /> {site.phone}
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="wrap flex flex-col gap-4 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex w-full max-w-xl gap-2.5" role="tablist" aria-label="Choose slide">
            {slides.map((sl, i) => (
              <button
                key={sl.label}
                role="tab"
                aria-selected={i === idx}
                onClick={() => go(i)}
                className="group flex-1 text-left"
              >
                <span className={`block text-[.7rem] font-bold uppercase tracking-[.18em] transition ${i === idx ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>{sl.label}</span>
                <span className="mt-2 block h-[3px] overflow-hidden rounded-full bg-white/25">
                  <span
                    className="block h-full origin-left rounded-full bg-gradient-to-r from-sky to-mint"
                    style={{ transform: `scaleX(${i < idx ? 1 : i === idx ? tick : 0})` }}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-6 text-sm text-white/80 lg:flex">
              <li className="flex items-center gap-2">
                <span className="font-display text-3xl text-white">{site.years}</span> years of experience
              </li>
              <li className="flex items-center gap-2">
                <Icon name="clock" size={16} className="text-mint" /> Mon–Fri, 8–4:30
              </li>
            </ul>
            <div className="flex gap-2">
              <button aria-label="Previous slide" onClick={() => go(idx - 1)} className="grid h-11 w-11 place-items-center rounded-md border border-white/40 transition hover:bg-white hover:text-ink">
                <Icon name="left" />
              </button>
              <button aria-label="Next slide" onClick={() => go(idx + 1)} className="grid h-11 w-11 place-items-center rounded-md border border-white/40 transition hover:bg-white hover:text-ink">
                <Icon name="right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
