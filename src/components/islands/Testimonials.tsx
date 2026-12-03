import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { testimonials } from '../../data/site';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 8000);
    return () => clearInterval(id);
  }, [hold, n]);

  const t = testimonials[i];

  return (
    <section id="testimonials" className="section bg-mist">
      <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <motion.div
          className="relative lg:col-span-5"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-40px_rgba(11,37,64,.6)]">
            <img src="/images/testimonial-active-couple.webp" alt="Happy senior couple walking their bikes" width="1600" height="1067" loading="lazy" className="aspect-[5/4] w-full object-cover object-[30%_50%] lg:aspect-[4/5]" />
          </div>
          <div className="absolute -bottom-4 right-4 rounded-xl bg-white px-4 py-3 shadow-xl sm:right-6">
            <p className="font-display text-3xl leading-none text-brand">42</p>
            <p className="mt-1 text-xs font-bold text-muted">patient reviews<br />on Google</p>
          </div>
        </motion.div>

        <div className="lg:col-span-7 lg:pl-6" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <p className="eyebrow">Patient stories</p>
          <h2 className="h2 mt-4">Heard, examined and finally <em>helped.</em></h2>

          <div className="relative mt-7 min-h-[14rem] sm:min-h-[12rem]">
            <Icon name="quote" size={44} className="absolute -left-1 -top-3 text-brand/15" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="pt-6"
              >
                <blockquote className="font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-snug">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand font-display text-lg text-white">{t.name[0]}</span>
                  <span>
                    <span className="block font-black">{t.name}</span>
                    <span className="block text-sm text-muted">{t.place}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button aria-label="Previous story" onClick={() => setI((i - 1 + n) % n)} className="grid h-11 w-11 place-items-center rounded-md border border-ink/25 transition hover:bg-ink hover:text-white">
              <Icon name="left" />
            </button>
            <button aria-label="Next story" onClick={() => setI((i + 1) % n)} className="grid h-11 w-11 place-items-center rounded-md border border-ink/25 transition hover:bg-ink hover:text-white">
              <Icon name="right" />
            </button>
            <div className="ml-2 flex gap-1.5" aria-hidden="true">
              {testimonials.map((_, k) => (
                <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-brand' : 'w-2 bg-ink/20'}`} />
              ))}
            </div>
            <a href="/testimonials" className="ml-auto inline-flex items-center gap-1.5 text-sm font-black text-brand hover:underline">
              Read all reviews <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
