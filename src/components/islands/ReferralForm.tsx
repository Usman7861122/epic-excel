import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';

type Status = 'idle' | 'sending' | 'sent';

const field =
  'w-full rounded-md border border-line bg-white px-3.5 py-3 text-[.95rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-brand focus:shadow-[0_0_0_3px_rgba(20,114,184,.15)]';
const label = 'mb-1.5 block text-xs font-black uppercase tracking-[.14em] text-muted';

function Legend({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <legend className="mb-4 flex items-center gap-3 font-display text-[1.45rem] leading-none text-ink">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-brand font-sans text-sm font-black text-white">{n}</span>
      {children}
    </legend>
  );
}

export default function ReferralForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fileName, setFileName] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // TODO: connect to a HIPAA-compliant form backend before launch. This form collects patient information.
    setTimeout(() => setStatus('sent'), 900);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status !== 'sent' ? (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="space-y-8">
          <fieldset>
            <Legend n="1">Patient information</Legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={label}>First name</span>
                <input required name="patient_first" autoComplete="off" className={field} />
              </label>
              <label className="block">
                <span className={label}>Last name</span>
                <input required name="patient_last" autoComplete="off" className={field} />
              </label>
              <label className="block">
                <span className={label}>Date of birth</span>
                <input required name="patient_dob" type="date" className={field} />
              </label>
              <label className="block">
                <span className={label}>Contact number</span>
                <input required name="patient_phone" type="tel" autoComplete="off" className={field} placeholder="(724) 555-0123" />
              </label>
              <label className="block sm:col-span-2">
                <span className={label}>Reason for referral</span>
                <textarea required name="reason" rows={4} className={field} placeholder="Diagnosis or symptoms, and any treatment tried so far" />
              </label>
              <div className="sm:col-span-2">
                <span className={label}>Upload records or take a picture (optional)</span>
                <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-line bg-mist px-4 py-3.5 text-sm text-muted transition hover:border-brand hover:bg-white">
                  <Icon name="plus" size={18} className="text-brand" />
                  <span className="truncate font-bold text-ink">{fileName || 'Choose a file or open the camera'}</span>
                  <input
                    type="file"
                    name="records"
                    accept="image/*,.pdf"
                    capture="environment"
                    className="sr-only"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
                  />
                </label>
              </div>
            </div>
          </fieldset>

          <fieldset>
            <Legend n="2">Referring provider</Legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className={label}>First name</span>
                <input required name="provider_first" autoComplete="given-name" className={field} />
              </label>
              <label className="block">
                <span className={label}>Last name</span>
                <input required name="provider_last" autoComplete="family-name" className={field} />
              </label>
              <label className="block">
                <span className={label}>Contact number</span>
                <input required name="provider_phone" type="tel" autoComplete="tel" className={field} />
              </label>
              <label className="block">
                <span className={label}>Fax number</span>
                <input name="provider_fax" type="tel" className={field} />
              </label>
              <label className="block sm:col-span-2">
                <span className={label}>Email</span>
                <input required name="provider_email" type="email" autoComplete="email" className={field} />
              </label>
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status === 'sending'} className="btn btn-appt disabled:opacity-70">
              <span className="spark" />
              <span className="spark" />
              <span className="spark" />
              {status === 'sending' ? 'Sending…' : 'Send referral'}
              <Icon name="arrow" size={16} className="arrow" />
            </button>
            <p className="max-w-sm text-xs text-muted">For urgent needs, call 724.304.4950. In an emergency, call 911.</p>
          </div>
        </motion.form>
      ) : (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center rounded-2xl border border-line bg-mist px-6 py-16 text-center"
          role="status"
        >
          <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
            <Icon name="check" size={28} />
          </span>
          <h3 className="mt-4 text-3xl">Referral received</h3>
          <p className="mt-2 max-w-sm text-muted">Thank you. Our team will review it and contact the patient to schedule a visit.</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
