import { useEffect, useRef, useState } from 'react';

const stops = [
  { id: 'top', label: 'Welcome' },
  { id: 'about', label: 'Who we are' },
  { id: 'services', label: 'Services' },
  { id: 'why', label: 'Why choose us' },
  { id: 'testimonials', label: 'Patient stories' },
  { id: 'team', label: 'Our team' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Get in touch' },
];
type Stop = { id: string; label: string; el: HTMLElement | null };

// Wider in the middle, like a real spine
const widthsFor = (n: number) => Array.from({ length: n }, (_, i) => Math.round(18 + 17 * Math.sin((Math.PI * (i + 0.5)) / n)));

const clean = (t: string | null | undefined, max = 28) => {
  const v = (t || '').replace(/\s+/g, ' ').trim();
  return v.length > max ? v.slice(0, max - 1).trimEnd() + '…' : v;
};

// Home uses its known sections. Inner pages build the stops from their own sections.
function readStops(): Stop[] {
  const home = window.location.pathname === '/' || window.location.pathname === '';
  if (home) {
    return stops.map((s) => ({
      ...s,
      el: s.id === 'top' ? (document.querySelector('main > :first-child') as HTMLElement | null) : document.getElementById(s.id),
    }));
  }
  const secs = Array.from(document.querySelectorAll<HTMLElement>('main > section')).filter((e) => e.offsetHeight > 120);
  return secs.slice(0, 10).map((el, i) => {
    const label = i === 0 ? 'Top' : clean(el.querySelector('.eyebrow')?.textContent) || clean(el.querySelector('h2')?.textContent) || `Section ${i + 1}`;
    return { id: `s${i}`, label, el };
  });
}

export default function SpineProgress() {
  const [list, setList] = useState<Stop[]>([]);
  const [fill, setFill] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const [total, setTotal] = useState(0);
  const [show, setShow] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    const found = readStops();
    setList(found);
    const els = found.map((s) => s.el);
    const calc = () => {
      const vh = window.innerHeight;
      const mark = vh * 0.5;
      let act = 0;
      const f = els.map((el, i) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.4) act = i;
        return Math.max(0, Math.min(1, (mark - r.top) / Math.max(r.height, 1)));
      });
      const doc = document.documentElement;
      const max = doc.scrollHeight - vh;
      setFill(f);
      setActive(act);
      setTotal(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
      setShow(window.scrollY > 80);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const go = (i: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = i === 0 ? null : list[i]?.el;
    const y = el ? el.getBoundingClientRect().top + window.scrollY - 70 : 0;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  };

  if (list.length < 3) return null;
  const widths = widthsFor(list.length);

  return (
    <nav
      aria-label="Page progress"
      className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1.5 transition-all duration-500 md:flex ${
        show ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'
      }`}
    >
      <ol className="flex flex-col items-end gap-1.5 rounded-full border border-line bg-white/85 px-2 py-3 shadow-[0_12px_30px_-12px_rgba(11,37,64,.35)] backdrop-blur">
        {list.map((s, i) => (
          <li key={s.id} className="group relative flex items-center justify-end">
            <span
              className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-xs font-bold text-white shadow-lg transition-all duration-200 ${
                active === i ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:opacity-100'
              }`}
            >
              {s.label}
            </span>
            <button
              type="button"
              onClick={() => go(i)}
              aria-label={s.label}
              aria-current={active === i ? 'true' : undefined}
              className="relative block h-3.5 overflow-hidden rounded-[5px] bg-line transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              style={{ width: widths[i], transform: active === i ? 'scaleX(1.12)' : undefined }}
            >
              <span
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand to-leaf"
                style={{ height: `${(fill[i] ?? 0) * 100}%`, transition: 'height .15s linear' }}
              />
            </button>
          </li>
        ))}
      </ol>
      <span className="rounded-full bg-white/90 px-2 py-0.5 text-[.65rem] font-black tabular-nums tracking-wider text-brand shadow">{total}%</span>
    </nav>
  );
}
