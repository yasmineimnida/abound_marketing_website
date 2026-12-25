import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CircleAlert, CircleCheck, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './ui/Reveal';
import SignalWaves from './ui/SignalWaves';
import { BRAND, SITE, isPlaceholder } from '../config/site';

const ROLES = [
  'Owner / Executive',
  'Deployment / Project Manager',
  'Project Engineer',
  'QA / Close-Out Coordinator',
  'Field Crew Lead / Technician',
  'Operations / Billing',
  'Other',
];
const VOLUMES = [
  '1–5 crews / under 25 active sites',
  '6–15 crews / 25–100 active sites',
  '16–40 crews / 100–300 active sites',
  '40+ crews / 300+ active sites',
  'Not sure yet',
];

const VALUE_POINTS = [
  'A walkthrough tailored to your close-out requirements and templates',
  'See the Android crew app, Pre-Departure Check, and upload queue',
  'Live Close-Out PDF export with your preferred photo grids',
  'Pipeline, crew calendar, and invoicing workflows for your team',
];

interface FormState {
  fullName: string;
  email: string;
  company: string;
  role: string;
  volume: string;
  notes: string;
  website: string; // honeypot
}
type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { fullName: '', email: '', company: '', role: '', volume: '', notes: '', website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid work email address.';
  if (v.company.trim().length < 2) e.company = 'Please enter your company name.';
  if (!v.role) e.role = 'Please select your role.';
  if (!v.volume) e.volume = 'Please select your crew / site volume.';
  if (v.notes.length > 1000) e.notes = 'Please keep notes under 1,000 characters.';
  return e;
}

const FIELD_ORDER: (keyof FormState)[] = ['fullName', 'email', 'company', 'role', 'volume', 'notes'];

function ErrorText({ name, errors }: { name: keyof FormState; errors: Errors }) {
  if (!errors[name]) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-300">
      <CircleAlert className="h-3.5 w-3.5" aria-hidden="true" />
      {errors[name]}
    </p>
  );
}

export default function DemoSection() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: validate(next)[name as keyof FormState] }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstInvalid = FIELD_ORDER.find((k) => errs[k]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (values.website) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    const payload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      role: values.role,
      volume: values.volume,
      notes: values.notes.trim(),
      source: 'abarca-marketing-site',
      submittedAt: new Date().toISOString(),
    };

    try {
      if (isPlaceholder(SITE.demoFormEndpoint)) {
        await new Promise((r) => setTimeout(r, 900));
        console.info('[Abarca] Demo request (not sent — configure SITE.demoFormEndpoint):', payload);
      } else {
        const res = await fetch(SITE.demoFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      }
      setStatus('success');
      setValues(EMPTY);
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (name: keyof FormState) =>
    `mt-1.5 block w-full rounded-lg border bg-midnight/75 px-3.5 py-2.5 text-sm text-white placeholder:text-brand-200/45 transition-colors focus:outline-none focus:ring-2 ${
      errors[name]
        ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
        : 'border-white/20 focus:border-brand-400 focus:ring-brand-400/30'
    }`;

  const a11y = (name: keyof FormState) => ({
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="demo" aria-labelledby="demo-heading" className="relative isolate overflow-x-clip bg-midnight py-20 sm:py-28">
      <img
        src={BRAND.backgrounds.heroTower}
        alt=""
        aria-hidden="true"
        className="photo-fade-y pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-right opacity-45 select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-midnight/62 to-midnight"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-midnight/90 via-midnight/65 to-transparent"
        aria-hidden="true"
      />
      <SignalWaves className="wave-fade absolute inset-x-0 bottom-6 -z-10 h-60 w-full opacity-80" flip />
      <div className="container-page relative grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left: value + contact */}
        <Reveal variant="left" className="text-white">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
            <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-brand-400 to-gold-400" aria-hidden="true" />
            Schedule a Demo
          </p>
          <h2 id="demo-heading" className="mt-3 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Start your Abarca journey <span className="text-gradient-vibrant">now.</span>
          </h2>
          <p className="mt-4 leading-relaxed text-brand-100/85">
            Deliver quality close-outs. Eliminate return site visits. Get invoices out sooner. Tell us about your team for a tailored live walkthrough.
          </p>
          <ul className="mt-8 space-y-3.5">
            {VALUE_POINTS.map((v) => (
              <li key={v} className="flex gap-3 text-[15px] text-white/95">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                {v}
              </li>
            ))}
          </ul>

          <address className="glass-dark mt-10 grid gap-3 rounded-2xl p-5 not-italic">
            <a href={isPlaceholder(SITE.contactEmail) ? '#demo' : `mailto:${SITE.contactEmail}`} className="flex items-center gap-3 text-sm text-white hover:text-brand-300">
              <Mail className="h-4 w-4 text-gold-400" aria-hidden="true" /> {SITE.contactEmail}
            </a>
            <a href={isPlaceholder(SITE.phoneNumber) ? '#demo' : `tel:${SITE.phoneNumber.replace(/[^\d+]/g, '')}`} className="flex items-center gap-3 text-sm text-white hover:text-brand-300">
              <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" /> {SITE.phoneNumber}
            </a>
            <p className="flex items-center gap-3 text-sm text-white">
              <MapPin className="h-4 w-4 text-gold-400" aria-hidden="true" /> {SITE.companyLocation}
            </p>
          </address>
        </Reveal>

        {/* Right: frosted dark emerald glass form card */}
        <Reveal delay={140} variant="right">
          <div className="glass-emerald rounded-2xl p-6 sm:p-8">
            {status === 'success' ? (
              <div ref={successRef} tabIndex={-1} role="status" className="flex animate-fade-in flex-col items-center py-10 text-center focus:outline-none">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-400/20 ring-8 ring-brand-400/10">
                  <CircleCheck className="h-8 w-8 text-brand-400" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">Thanks—your demo request is in.</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-100/85">
                  Our team will reach out shortly to schedule a walkthrough. If it’s urgent, email us at{' '}
                  <span className="font-semibold text-white">{SITE.contactEmail}</span>.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm font-semibold text-brand-400 hover:underline">
                  Submit another request
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-hint">
                <h3 className="text-lg font-bold text-white">Request a live demo</h3>
                <p id="form-hint" className="mt-1 text-sm text-brand-100/75">
                  Fields marked <span className="text-gold-400">*</span> are required.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="text-sm font-medium text-brand-100">
                      Full Name <span className="text-gold-400">*</span>
                    </label>
                    <input id="fullName" name="fullName" type="text" autoComplete="name" value={values.fullName} onChange={onChange} className={fieldClass('fullName')} {...a11y('fullName')} />
                    <ErrorText name="fullName" errors={errors} />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium text-brand-100">
                      Work Email <span className="text-gold-400">*</span>
                    </label>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange} className={fieldClass('email')} {...a11y('email')} />
                    <ErrorText name="email" errors={errors} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="company" className="text-sm font-medium text-brand-100">
                      Company Name <span className="text-gold-400">*</span>
                    </label>
                    <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={onChange} className={fieldClass('company')} {...a11y('company')} />
                    <ErrorText name="company" errors={errors} />
                  </div>
                  <div>
                    <label htmlFor="role" className="text-sm font-medium text-brand-100">
                      Role <span className="text-gold-400">*</span>
                    </label>
                    <select id="role" name="role" value={values.role} onChange={onChange} className={fieldClass('role')} {...a11y('role')}>
                      <option value="" className="bg-midnight text-brand-100">
                        Select your role
                      </option>
                      {ROLES.map((r) => (
                        <option key={r} className="bg-midnight text-white">
                          {r}
                        </option>
                      ))}
                    </select>
                    <ErrorText name="role" errors={errors} />
                  </div>
                  <div>
                    <label htmlFor="volume" className="text-sm font-medium text-brand-100">
                      Crew / Site Volume <span className="text-gold-400">*</span>
                    </label>
                    <select id="volume" name="volume" value={values.volume} onChange={onChange} className={fieldClass('volume')} {...a11y('volume')}>
                      <option value="" className="bg-midnight text-brand-100">
                        Select volume
                      </option>
                      {VOLUMES.map((v) => (
                        <option key={v} className="bg-midnight text-white">
                          {v}
                        </option>
                      ))}
                    </select>
                    <ErrorText name="volume" errors={errors} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="text-sm font-medium text-brand-100">
                      Notes <span className="font-normal text-brand-200/65">(optional)</span>
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={values.notes}
                      onChange={onChange}
                      placeholder="e.g. current close-out process, client PDF templates, number of active sites…"
                      className={`${fieldClass('notes')} resize-y`}
                      {...a11y('notes')}
                    />
                    <ErrorText name="notes" errors={errors} />
                  </div>
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
                  </div>
                </div>

                {status === 'error' && (
                  <p role="alert" className="mt-5 flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-2.5 text-sm text-rose-200">
                    <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Something went wrong sending your request. Please try again or email {SITE.contactEmail}.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-400 to-brand-500 px-6 py-4 text-xs font-bold uppercase tracking-[0.1em] text-midnight shadow-[0_14px_34px_-8px_rgba(0,208,104,0.55)] transition-colors hover:brightness-110 disabled:cursor-wait disabled:opacity-80"
                >
                  {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {status === 'submitting' ? 'Sending…' : 'Schedule My Demo'}
                </button>
                <p className="mt-3 text-center text-xs text-brand-200/70">
                  We’ll only use your details to arrange your demo. See our{' '}
                  <a href={isPlaceholder(SITE.privacyPolicyUrl) ? '#/privacy' : SITE.privacyPolicyUrl} className="font-medium text-brand-300 underline-offset-2 hover:underline">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
