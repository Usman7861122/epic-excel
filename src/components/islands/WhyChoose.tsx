import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { journey, site } from '../../data/site';
import Icon from './Icon';

export default function WhyChoose() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const grow = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="why" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Why choose us</p>
            <h2 className="h2 mt-4">Your path to relief, one clear step at a <em>time.</em></h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Patients tell us the difference is simple: we take the time. Here is how a visit with {site.short} unfolds, from the first question to the follow-up.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="/contact" className="btn btn-appt">
                <span className="spark" />
                <span className="spark" />
                <span className="spark" />
                <Icon name="calendar" size={16} />
                Book appointment
              </a>
              <a href={site.phoneHref} className="btn btn-outline">
                <Icon name="phone" size={16} /> {site.phone}
              </a>
            </div>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-7">
          <span className="absolute bottom-3 left-[2.375rem] top-3 w-px bg-line" aria-hidden="true" />
          <motion.span
            className="absolute bottom-3 left-[2.375rem] top-3 w-px origin-top bg-gradient-to-b from-brand to-leaf"
            style={{ scaleY: grow }}
            aria-hidden="true"
          />
          {journey.map((j, i) => (
            <motion.li
              key={j.title}
              className="relative pb-5 pl-28 last:pb-0"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="absolute left-0 top-0 grid h-[4.75rem] w-[4.75rem] place-items-center rounded-full bg-paper" aria-hidden="true">
                <span className="absolute -bottom-3 -right-5 font-display text-[5rem] leading-none text-brand/[.22]">{i + 1}</span>
                <motion.img
                  src="/images/epic-icon.webp"
                  alt=""
                  width="52"
                  height="46"
                  className="relative -translate-x-1 -translate-y-0.5 h-auto w-[3.1rem] drop-shadow-sm"
                  initial={{ opacity: 0.3, scale: 0.7, filter: 'grayscale(1)' }}
                  whileInView={{ opacity: 1, scale: 1, filter: 'grayscale(0)' }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <div className="group rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_40px_-24px_rgba(11,37,64,.35)]">
                <h3 className="text-[1.4rem] leading-tight">{j.title}</h3>
                <p className="mt-1.5 text-[.95rem] leading-relaxed text-muted">{j.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
