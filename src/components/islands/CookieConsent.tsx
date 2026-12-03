import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from './Icon';

type Choice = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean };
type Saved = Choice & { v: 1; ts: number };

const KEY = 'epic-cookie-consent';
const ALL: Choice = { necessary: true, preferences: true, analytics: true, marketing: true };
const NONE: Choice = { necessary: true, preferences: false, analytics: false, marketing: false };

const cats: { id: keyof Omit<Choice, 'necessary'> | 'necessary'; title: string; text: string; locked?: boolean }[] = [
  { id: 'necessary', title: 'Necessary', text: 'Keep the site working and remember your cookie choice. Always on.', locked: true },
  { id: 'preferences', title: 'Preferences', text: 'Remember settings that make the site easier to use.' },
  { id: 'analytics', title: 'Analytics', text: 'Show us how the site is used, so we can improve it.' },
  { id: 'marketing', title: 'Marketing', text: 'Help us show relevant information about our practice on other sites.' },
];

function read(): Saved | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function write(c: Choice) {
  const saved: Saved = { ...c, v: 1, ts: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage blocked */ }
  try { document.cookie = `epic_consent=${c.preferences ? 'p' : ''}${c.analytics ? 'a' : ''}${c.marketing ? 'm' : ''}${!c.preferences && !c.analytics && !c.marketing ? 'n' : ''}; path=/; max-age=15552000; SameSite=Lax`; } catch { /* cookies blocked */ }
  window.dispatchEvent(new CustomEvent('epic:consent', { detail: saved }));
  return saved;
}

export default function CookieConsent() {
  const reduce = useReducedMotion();
  const [banner, setBanner] = useState(false);
  const [modal, setModal] = useState(false);
  const [draft, setDraft] = useState<Choice>(NONE);
  const first = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const s = read();
    if (s) {
      window.dispatchEvent(new CustomEvent('epic:consent', { detail: s }));
    } else {
      const t = window.setTimeout(() => setBanner(true), 1600);
      return () => window.clearTimeout(t);
    }
  }, []);

  const openSettings = useCallback(() => {
    const s = read();
    setDraft(s ? { necessary: true, preferences: s.preferences, analytics: s.analytics, marketing: s.marketing } : NONE);
    setBanner(false);
    setModal(true);
  }, []);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest('[data-cookie-settings]') as HTMLElement | null;
      if (el) { e.preventDefault(); opener.current = el; openSettings(); }
    };
    document.addEventListener('click', click);
    window.addEventListener('epic:open-cookies', openSettings);
    (window as any).epicConsent = { get: read, open: openSettings };
    return () => { document.removeEventListener('click', click); window.removeEventListener('epic:open-cookies', openSettings); };
  }, [openSettings]);

  useEffect(() => {
    if (!modal) return;
    first.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal]);

  const close = () => {
    setModal(false);
    if (!read()) setBanner(true);
    opener.current?.focus?.();
  };
  const save = (c: Choice) => { write(c); setBanner(false); setModal(false); opener.current?.focus?.(); };

  const btn = 'rounded-md px-4 py-2.5 text-[.78rem] font-black uppercase tracking-[.08em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
  const dur = reduce ? 0 : 0.35;

  return (
    <>
      <AnimatePresence>
        {banner && (
          <motion.div
            role="region"
            aria-label="Cookie notice"
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 20 }}
            transition={{ duration: dur, ease: 'easeOut' }}
            className="fixed inset-x-3 bottom-3 z-[150] mx-auto max-w-[34rem] rounded-xl border border-line bg-white p-5 shadow-[0_30px_70px_-20px_rgba(11,37,64,.45)] sm:left-5 sm:right-auto sm:mx-0"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mist text-brand"><Icon name="badge" size={18} /></span>
              <div>
                <h2 className="font-display text-xl leading-tight text-ink">Your cookie choices</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  We use necessary cookies to run this site. With your OK, we also use cookies to improve it. You decide. Read our <a href="/cookie-policy" className="font-bold text-brand underline">Cookie Policy</a>.
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => save(ALL)} className={`${btn} bg-brand text-white hover:bg-ink`}>Accept all</button>
              <button type="button" onClick={() => save(NONE)} className={`${btn} border border-ink text-ink hover:bg-ink hover:text-white`}>Reject non-essential</button>
              <button type="button" onClick={openSettings} className={`${btn} text-brand hover:bg-mist`}>Customize</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-[160] grid place-items-center p-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur }}
          >
            <div className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cc-title"
              initial={{ y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: reduce ? 0 : 16 }}
              transition={{ duration: dur, ease: 'easeOut' }}
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="cc-title" className="font-display text-2xl text-ink">Cookie settings</h2>
                  <p className="mt-1 text-sm text-muted">Choose which cookies you allow. You can change this at any time from the footer.</p>
                </div>
                <button ref={first} type="button" onClick={close} aria-label="Close cookie settings" className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line text-ink transition hover:border-brand hover:text-brand"><Icon name="close" size={16} /></button>
              </div>

              <ul className="mt-5 divide-y divide-line rounded-lg border border-line">
                {cats.map((c) => {
                  const on = c.locked ? true : draft[c.id as 'preferences'];
                  return (
                    <li key={c.id} className="flex items-center justify-between gap-4 p-4">
                      <div>
                        <p className="font-bold text-ink">{c.title}</p>
                        <p className="mt-0.5 text-sm leading-snug text-muted">{c.text}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={on}
                        aria-label={`${c.title} cookies`}
                        disabled={c.locked}
                        onClick={() => !c.locked && setDraft((d) => ({ ...d, [c.id]: !d[c.id as 'preferences'] }))}
                        className={`relative h-7 w-12 shrink-0 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${on ? 'bg-brand' : 'bg-line'} ${c.locked ? 'cursor-not-allowed opacity-60' : ''}`}
                      >
                        <span className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : ''}`} />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => save(draft)} className={`${btn} bg-brand text-white hover:bg-ink`}>Save my choices</button>
                <button type="button" onClick={() => save(ALL)} className={`${btn} border border-ink text-ink hover:bg-ink hover:text-white`}>Accept all</button>
                <button type="button" onClick={() => save(NONE)} className={`${btn} text-brand hover:bg-mist`}>Reject non-essential</button>
              </div>
              <p className="mt-4 text-xs text-muted">Learn more in our <a href="/cookie-policy" className="font-bold text-brand underline">Cookie Policy</a> and <a href="/privacy" className="font-bold text-brand underline">Privacy Policy</a>.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
