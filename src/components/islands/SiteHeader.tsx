import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { aboutLinks, conditions, moreServices, nav, patientLinks, services, site } from '../../data/site';
import { categoryBase, groupHref, groups, procedureHref, procedures } from '../../data/treatments';

type MenuKey = 'about' | 'services' | 'conditions' | 'patients' | null;

function ApptLink({ className = '' }: { className?: string }) {
  return (
    <a href="/contact" className={`btn btn-appt ${className}`}>
      <span className="spark" />
      <span className="spark" />
      <span className="spark" />
      <Icon name="calendar" size={16} />
      Book appointment
    </a>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-[.7rem] font-black uppercase tracking-[.2em] text-brand">
      {children}
      <span className="h-px flex-1 bg-line" />
    </p>
  );
}

type Item = { title: string; short: string; href: string; external?: boolean };

function LinkRow({ item }: { item: Item }) {
  return (
    <a
      href={item.href}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group relative block border-l-2 border-transparent py-2 pl-3 transition hover:border-brand hover:bg-mist/70"
    >
      <span className="flex items-center gap-1.5 text-[.93rem] font-bold leading-snug text-ink transition group-hover:text-brand">
        {item.title}
        <Icon name="arrow" size={13} className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
      {item.short && <span className="block text-[.8rem] leading-snug text-muted">{item.short}</span>}
    </a>
  );
}

function Feature({ image, title, text, cta, href }: { image?: string; title: string; text: string; cta: string; href: string }) {
  return (
    <aside className="relative flex h-full flex-col justify-center gap-5 px-8 py-6 before:absolute before:inset-y-0 before:left-0 before:right-[-100vw] before:-z-0 before:bg-mist">
      <div className="relative flex items-start gap-4">
        {image && <img src={image} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-lg object-cover object-top" />}
        <div>
          <p className="font-display text-[1.35rem] leading-tight text-ink">{title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
        </div>
      </div>
      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={href} className="btn btn-primary !px-4 !py-2.5 text-xs">
          {cta} <Icon name="arrow" size={14} className="arrow" />
        </a>
        <a href={site.phoneHref} className="flex items-center gap-1.5 text-sm font-bold text-ink hover:text-brand">
          <Icon name="phone" size={15} /> {site.phone}
        </a>
      </div>
    </aside>
  );
}

function Shell({ children, feature }: { children: React.ReactNode; feature: React.ReactNode }) {
  return (
    <div className="grid lg:grid-cols-[1fr_23rem]">
      <div className="py-6 pr-8">{children}</div>
      {feature}
    </div>
  );
}

const allServices = [...services, ...moreServices] as { slug: string; title: string; short: string }[];

function MiniLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group flex items-center gap-1.5 border-l-2 border-transparent py-[5px] pl-2.5 text-[.86rem] font-bold leading-snug text-ink/85 transition hover:border-brand hover:bg-white hover:text-brand">
      {children}
    </a>
  );
}

function MobilePain({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const link = 'block rounded-md px-3 py-2 text-[.9rem] font-bold text-muted hover:bg-white hover:text-brand';
  return (
    <div className="rounded-lg bg-mist/70">
      <div className="flex items-stretch">
        <a href={`/services/${services[0].slug}`} className="flex-1 rounded-md px-3 py-2.5 text-[.95rem] font-black text-ink" onClick={onNavigate}>{services[0].title}</a>
        <button type="button" aria-expanded={open} aria-label="Show procedures" onClick={() => setOpen(!open)} className="grid w-11 place-items-center">
          <Icon name="chevron" size={18} className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="px-1 pb-2">
          <p className="px-3 pt-1 text-[.66rem] font-black uppercase tracking-[.18em] text-brand">Procedures</p>
          {procedures.map((p) => <a key={p.slug} href={procedureHref(p)} className={link} onClick={onNavigate}>{p.title}</a>)}
          <p className="px-3 pt-2 text-[.66rem] font-black uppercase tracking-[.18em] text-brand">By condition</p>
          {groups.map((g) => <a key={g.slug} href={groupHref(g)} className={link} onClick={onNavigate}>{g.title}</a>)}
        </div>
      )}
    </div>
  );
}

type Cat = { slug: string; title: string; short: string; icon: string; text?: string; image?: string };

function ServicesPanel() {
  const cats = [...services, ...moreServices] as Cat[];
  const [active, setActive] = useState(cats[0].slug);
  const cat = cats.find((c) => c.slug === active) ?? cats[0];
  const isPain = cat.slug === services[0].slug;
  const half = Math.ceil(procedures.length / 2);
  return (
    <div className="grid lg:grid-cols-[20.5rem_1fr]">
      {/* left: categories */}
      <div className="flex flex-col py-5 pr-5">
        <Heading>Categories</Heading>
        <div role="tablist" aria-orientation="vertical" className="space-y-1">
          {cats.map((c) => {
            const on = c.slug === active;
            return (
              <a
                key={c.slug}
                href={`/services/${c.slug}`}
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setActive(c.slug)}
                onFocus={() => setActive(c.slug)}
                className={`group relative flex items-center gap-3 rounded-lg border px-3 py-2 transition ${on ? 'border-brand/40 bg-mist' : 'border-transparent hover:bg-mist/60'}`}
              >
                <span className={`absolute inset-y-2 left-0 w-[3px] rounded-r bg-brand transition ${on ? 'opacity-100' : 'opacity-0'}`} />
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md transition ${on ? 'bg-brand text-white' : 'bg-mist text-brand'}`}><Icon name={c.icon} size={18} /></span>
                <span className="min-w-0 flex-1 text-[.9rem] font-black leading-tight text-ink">{c.title}</span>
                <Icon name="chevron" size={15} className={`-rotate-90 shrink-0 transition ${on ? 'translate-x-0 text-brand opacity-100' : '-translate-x-1 opacity-0'}`} />
              </a>
            );
          })}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
          <a href="/contact" className="btn btn-primary !px-4 !py-2.5 text-xs">Book a visit <Icon name="arrow" size={14} className="arrow" /></a>
          <a href={site.phoneHref} className="flex items-center gap-1.5 text-sm font-bold text-ink hover:text-brand"><Icon name="phone" size={15} /> {site.phone}</a>
        </div>
      </div>

      {/* right: expanded category */}
      <div className="relative py-5 pl-8 before:absolute before:inset-y-0 before:left-0 before:right-[-100vw] before:-z-0 before:bg-mist">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="relative flex min-h-[23rem] flex-col"
          >
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-line pb-3">
              <div>
                <p className="font-display text-[1.6rem] leading-tight text-ink">{cat.title}</p>
                <p className="text-sm text-muted">{isPain ? `${procedures.length} procedures and ${groups.length} pain types` : cat.short}</p>
              </div>
              <a href={`/services/${cat.slug}`} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-black text-brand hover:underline">
                {isPain ? 'View all' : 'Learn more'} <Icon name="arrow" size={14} />
              </a>
            </div>

            {isPain ? (
              <div className="grid flex-1 gap-x-6 md:grid-cols-[1fr_1fr_.85fr]">
                <div>
                  <p className="mb-1 text-[.66rem] font-black uppercase tracking-[.18em] text-brand">Procedures</p>
                  {procedures.slice(0, half).map((p) => <MiniLink key={p.slug} href={procedureHref(p)}>{p.title.replace(' (MILD)', '')}</MiniLink>)}
                </div>
                <div>
                  <p aria-hidden="true" className="mb-1 select-none text-[.66rem] font-black uppercase tracking-[.18em] text-transparent">.</p>
                  {procedures.slice(half).map((p) => <MiniLink key={p.slug} href={procedureHref(p)}>{p.title.replace(' (MILD)', '')}</MiniLink>)}
                </div>
                <div className="border-l border-line pl-5">
                  <p className="mb-1 text-[.66rem] font-black uppercase tracking-[.18em] text-brand">By condition</p>
                  {groups.map((g) => <MiniLink key={g.slug} href={groupHref(g)}>{g.title}</MiniLink>)}
                </div>
              </div>
            ) : (
              <div className="grid flex-1 items-stretch gap-6 md:grid-cols-[1.1fr_1fr]">
                {cat.image ? (
                  <img src={cat.image} alt="" loading="lazy" className="h-full min-h-[16rem] w-full rounded-xl object-cover" />
                ) : (
                  <div className="grid h-full min-h-[16rem] w-full place-items-center rounded-xl bg-white text-brand"><Icon name={cat.icon} size={44} /></div>
                )}
                <div className="flex flex-col justify-center">
                  <p className="text-[1.05rem] leading-relaxed text-ink/80">{cat.text ?? cat.short}</p>
                  <a href={`/services/${cat.slug}`} className="btn btn-primary mt-4 !px-4 !py-2.5 text-xs">Learn more <Icon name="arrow" size={14} className="arrow" /></a>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ConditionsPanel() {
  const items = conditions.map((c) => ({ title: c.title, short: '', href: `/conditions/${c.slug}` }));
  return (
    <Shell feature={<Feature title="Where does it hurt?" text="Pick your pain to see what may cause it and how our doctors treat it." cta="All conditions" href="/conditions" />}>
      <Heading>Conditions we treat</Heading>
      <div className="grid gap-x-6 md:grid-cols-2">
        <div>{items.slice(0, 4).map((i) => <LinkRow key={i.href} item={i} />)}</div>
        <div>{items.slice(4).map((i) => <LinkRow key={i.href} item={i} />)}</div>
      </div>
    </Shell>
  );
}

function PatientsPanel() {
  return (
    <Shell feature={<Feature title="Your first visit" text="Bring your ID, insurance card and medication list. Forms can be filled in ahead of time." cta="Book appointment" href="/contact" />}>
      <div className="grid gap-x-8 md:grid-cols-2">
        <div>
          <Heading>Your visit</Heading>
          {patientLinks.visit.map((i) => <LinkRow key={i.href} item={i} />)}
        </div>
        <div>
          <Heading>Learn and recover</Heading>
          {patientLinks.learn.map((i) => <LinkRow key={i.href} item={i} />)}
        </div>
      </div>
    </Shell>
  );
}

function AboutPanel() {
  return (
    <Shell feature={<Feature image="/images/team-shockley.webp" title="Meet Dr. Shockley" text="Practice owner and pain management physician, leading a team that listens first." cta="Our providers" href="/providers" />}>
      <Heading>About Epic Excel Pain Consultants</Heading>
      <div className="grid gap-x-6 md:grid-cols-2">
        <div>{aboutLinks.slice(0, 3).map((i) => <LinkRow key={i.href} item={i} />)}</div>
        <div>{aboutLinks.slice(3).map((i) => <LinkRow key={i.href} item={i} />)}</div>
      </div>
    </Shell>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [mobSub, setMobSub] = useState<MenuKey>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setOpen(null), setMobile(false));
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
  }, [mobile]);

  const show = (k: MenuKey) => {
    clearTimeout(timer.current);
    setOpen(k);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 140);
  };

  return (
    <header className="relative z-50">
      {/* utility bar */}
      <div className="bg-ink text-[.78rem] text-white/80">
        <div className="wrap flex items-center justify-between gap-4 py-2">
          <p className="hidden items-center gap-2 sm:flex">
            <Icon name="clock" size={14} className="text-mint" />
            {site.hours}
            <span className="mx-1 text-white/30">|</span>
            <Icon name="pin" size={14} className="text-mint" />
            {site.address.street}, {site.address.city}, {site.address.state}
          </p>
          <p className="flex items-center gap-4 sm:ml-auto">
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-white md:flex">
              <Icon name="mail" size={14} className="text-mint" /> {site.email}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-1.5 font-bold text-white">
              <Icon name="phone" size={14} className="text-mint" /> {site.phone}
            </a>
          </p>
        </div>
      </div>

      {/* main bar */}
      <div onMouseLeave={hide} className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${stuck ? 'border-line shadow-[0_10px_30px_-18px_rgba(11,37,64,.45)]' : 'border-transparent'}`}>
        <div className="wrap relative flex h-[4.5rem] items-center justify-between gap-6">
          <a href="/" aria-label={`${site.name} home`} className="shrink-0">
            <img src="/images/cropped-epic-logo-1.webp" alt={site.name} width={176} height={66} className="h-12 w-auto sm:h-[3.4rem]" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) =>
              n.menu ? (
                <div key={n.label} onMouseEnter={() => show(n.menu as MenuKey)} onFocus={() => show(n.menu as MenuKey)}>
                  <a
                    href={n.href}
                    aria-haspopup="true"
                    aria-expanded={open === n.menu}
                    className={`flex items-center gap-1 rounded-md px-3.5 py-2.5 text-[.92rem] font-bold transition ${open === n.menu ? 'bg-mist text-brand' : 'text-ink hover:text-brand'}`}
                  >
                    {n.label}
                    <Icon name="chevron" size={14} className={`transition ${open === n.menu ? 'rotate-180' : ''}`} />
                  </a>
                </div>
              ) : (
                <a key={n.label} href={n.href} onMouseEnter={() => setOpen(null)} className="rounded-md px-3.5 py-2.5 text-[.92rem] font-bold text-ink transition hover:text-brand">
                  {n.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <ApptLink className="hidden sm:inline-flex" />
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobile(true)}
              className="grid h-11 w-11 place-items-center rounded-md border border-line text-ink lg:hidden"
            >
              <Icon name="menu" />
            </button>
          </div>

        </div>
        {/* mega panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mega"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => show(open)}
              className="absolute inset-x-0 top-full hidden lg:block"
            >
              <div className="overflow-hidden border-b border-t border-line bg-white shadow-[0_40px_60px_-30px_rgba(11,37,64,.4)]">
                <div className="wrap">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={open} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
                      {open === 'services' && <ServicesPanel />}
                      {open === 'conditions' && <ConditionsPanel />}
                      {open === 'patients' && <PatientsPanel />}
                      {open === 'about' && <AboutPanel />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-[90] overflow-y-auto bg-white"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="wrap flex h-[4.5rem] items-center justify-between">
              <img src="/images/cropped-epic-logo-1.webp" alt={site.name} className="h-12 w-auto" />
              <button type="button" aria-label="Close menu" onClick={() => setMobile(false)} className="grid h-11 w-11 place-items-center rounded-md border border-line">
                <Icon name="close" />
              </button>
            </div>
            <div className="wrap pb-10">
              {nav.map((n) => (
                <div key={n.label} className="border-b border-line">
                  {n.menu ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-4 font-display text-2xl"
                        onClick={() => setMobSub(mobSub === n.menu ? null : (n.menu as MenuKey))}
                      >
                        {n.label}
                        <Icon name="chevron" className={`transition ${mobSub === n.menu ? 'rotate-180' : ''}`} />
                      </button>
                      {mobSub === n.menu && (
                        <div className="grid gap-1 pb-4">
                          {n.menu === 'services' && <MobilePain onNavigate={() => setMobile(false)} />}
                          {(n.menu === 'services' ? allServices.slice(1).map((s) => ({ t: s.title, h: `/services/${s.slug}` })) : n.menu === 'conditions' ? conditions.map((c) => ({ t: c.title, h: `/conditions/${c.slug}` })) : n.menu === 'patients' ? [...patientLinks.visit, ...patientLinks.learn].map((p) => ({ t: p.title, h: p.href })) : aboutLinks.map((a) => ({ t: a.title, h: a.href }))).map((l) => (
                            <a key={l.h} href={l.h} className="rounded-md px-3 py-2.5 text-[.95rem] font-bold text-muted hover:bg-mist hover:text-brand" onClick={() => setMobile(false)}>
                              {l.t}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a href={n.href} className="block py-4 font-display text-2xl" onClick={() => setMobile(false)}>
                      {n.label}
                    </a>
                  )}
                </div>
              ))}
              <ApptLink className="mt-6 w-full" />
              <a href={site.phoneHref} className="btn btn-outline mt-3 w-full">
                <Icon name="phone" size={16} /> {site.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
