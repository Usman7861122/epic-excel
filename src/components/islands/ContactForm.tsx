import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';

type Status = 'idle' | 'sending' | 'sent';

const field =
  'w-full rounded-md border border-line bg-white px-3.5 py-3 text-[.95rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-brand focus:shadow-[0_0_0_3px_rgba(20,114,184,.15)]';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // TODO: connect to your form backend (Formspree, Resend, etc.)
    setTimeout(() => setStatus('sent'), 900);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status !== 'sent' ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <label className="block">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted">Full name</span>
              <input required name="name" autoComplete="name" className={field} placeholder="Jane Smith" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted">Phone</span>
              <input required name="phone" type="tel" autoComplete="tel" className={field} placeholder="(724) 555-0123" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted">Email</span>
              <input required name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted">What do you need?</span>
              <select name="reason" className={field} defaultValue="">
                <option value="" disabled>Choose one</option>
                <option>New patient appointment</option>
                <option>Follow-up visit</option>
                <option>Medical marijuana certification</option>
                <option>Recovery support</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted">Tell us about your pain</span>
              <textarea name="message" rows={6} className={field} placeholder="Where does it hurt, and for how long?" />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={status === 'sending'} className="btn btn-appt disabled:opacity-70">
                <span className="spark" />
                <span className="spark" />
                <span className="spark" />
                {status === 'sending' ? 'Sending…' : 'Request appointment'}
                <Icon name="arrow" size={16} className="arrow" />
              </button>
              <p className="text-xs text-muted">We reply within one business day. For emergencies, call 911.</p>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid place-items-center rounded-2xl border border-line bg-mist px-6 py-14 text-center"
            role="status"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
              <Icon name="check" size={28} />
            </span>
            <h3 className="mt-4 text-3xl">Request sent</h3>
            <p className="mt-2 max-w-sm text-muted">Thank you. Our team will call you within one business day to set up your visit.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
