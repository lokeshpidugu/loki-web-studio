import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, MessageCircle, Send } from 'lucide-react';
import { services } from '../data/services';
import { site } from '../data/site';
import { isDeliveryConnected, submitEnquiry, type Enquiry } from '../services/contact';
import Reveal from './Reveal';
import SocialLinks from './SocialLinks';

type Errors = Partial<Record<keyof Enquiry, string>>;
type Status = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'failed' | 'offline'; message: string };

const empty: Enquiry = { fullName: '', email: '', company: '', service: '', budget: '', details: '' };
const budgets = ['Under ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', 'Above ₹50,000', 'Not sure yet'];

function validate(values: Enquiry): Errors {
  const errors: Errors = {};
  if (values.fullName.trim().length < 2) errors.fullName = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!values.service) errors.service = 'Choose the service you need.';
  if (!values.budget) errors.budget = 'Choose a budget, or “Not sure yet”.';
  if (values.details.trim().length < 20) errors.details = 'Describe your project in at least 20 characters.';
  return errors;
}

function Field({ name, label, error, optional, children }: { name: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label} {optional && <span className="font-normal text-mist">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-rose-300">
          <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const location = useLocation();
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [copied, setCopied] = useState('');
  const trap = useRef<HTMLInputElement>(null);

  // "Ask about this service" preselects the service in the form.
  const requested = (location.state as { service?: string } | null)?.service;
  useEffect(() => {
    if (requested) setValues((v) => ({ ...v, service: requested }));
  }, [requested, location.key]);

  const bind = (name: keyof Enquiry) => ({
    id: name,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      const next = { ...values, [name]: e.target.value };
      setValues(next);
      if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
      if (status.kind !== 'sending') setStatus({ kind: 'idle' });
      setCopied('');
    },
  });

  const message = () =>
    `Name: ${values.fullName}\nEmail: ${values.email}\nBusiness: ${values.company || '-'}\nService: ${values.service}\nBudget: ${values.budget}\n\n${values.details}`;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status.kind === 'sending') return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus({ kind: 'idle' });
      document.getElementById(first)?.focus();
      return;
    }
    if (trap.current?.value) return; // spam bot filled the hidden field
    if (!isDeliveryConnected) {
      setStatus({ kind: 'offline', message: 'Your message was not sent. This form is not connected to a delivery service yet.' });
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      await submitEnquiry(values);
      setValues(empty);
      setStatus({ kind: 'sent' });
    } catch {
      setStatus({ kind: 'failed', message: 'Your message was not sent. Check your connection and try again; your details are still here.' });
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message());
      setCopied('Message copied.');
    } catch {
      setCopied('Copying is blocked here. Select the text in the form instead.');
    }
  }

  const channels = [
    { label: 'Email', icon: Mail, value: site.email, href: `mailto:${site.email}` },
    { label: 'WhatsApp', icon: MessageCircle, value: site.whatsapp && `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}` },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden">
      <div aria-hidden className="aurora -right-[10%] bottom-0 -z-10 size-[44rem] bg-[#4f37c9]/35" />
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <h2 id="contact-title" className="text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-6xl">
            Have an Idea? Let’s Build Something Great.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
            Have a project in mind? Let’s discuss how we can turn your idea into a digital experience.
          </p>
          <dl className="mt-10 border-t border-line">
            {channels.map(({ label, icon: Icon, value, href }) => (
              <div key={label} className="flex items-center gap-4 border-b border-line py-5">
                <Icon size={20} className="text-cyan" aria-hidden />
                <div className="min-w-0">
                  <dt className="text-sm text-mist">{label}</dt>
                  <dd className="break-all">
                    {value ? (
                      <a href={href} target="_blank" rel="noreferrer" className="hover:text-violet">{value}</a>
                    ) : (
                      <span className="text-mist">To be added</span>
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-6"><SocialLinks /></div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form noValidate onSubmit={onSubmit} aria-label="Project enquiry" className="glass rounded-[2rem] p-5 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="fullName" label="Full Name" error={errors.fullName}>
                <input className="field" autoComplete="name" required maxLength={80} {...bind('fullName')} />
              </Field>
              <Field name="email" label="Email Address" error={errors.email}>
                <input className="field" type="email" autoComplete="email" required maxLength={120} {...bind('email')} />
              </Field>
              <div className="sm:col-span-2">
                <Field name="company" label="Business / Company" optional>
                  <input className="field" autoComplete="organization" maxLength={120} {...bind('company')} />
                </Field>
              </div>
              <Field name="service" label="Service Required" error={errors.service}>
                <select className="field" required {...bind('service')}>
                  <option value="">Choose a service</option>
                  {services.map((s) => <option key={s.id}>{s.title}</option>)}
                  <option>Something else</option>
                </select>
              </Field>
              <Field name="budget" label="Project Budget" error={errors.budget}>
                <select className="field" required {...bind('budget')}>
                  <option value="">Choose a range</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field name="details" label="Project Details" error={errors.details}>
                  <textarea className="field min-h-36 resize-y" required maxLength={2000} placeholder="What does your business do, and what would you like to build?" {...bind('details')} />
                </Field>
              </div>
            </div>
            <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />

            <button type="submit" disabled={status.kind === 'sending'} className="btn btn-solid mt-7 w-full disabled:cursor-wait disabled:opacity-70">
              {status.kind === 'sending' ? (
                <><LoaderCircle size={18} className="animate-spin" aria-hidden /> Sending message</>
              ) : (
                <>Send message <Send size={16} aria-hidden /></>
              )}
            </button>

            <div aria-live="polite">
              {status.kind === 'sent' && (
                <p className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4">
                  <CircleCheck className="shrink-0 text-emerald-400" aria-hidden />
                  Message sent. Thank you, I’ll reply to the email address you gave.
                </p>
              )}
              {(status.kind === 'failed' || status.kind === 'offline') && (
                <div className="mt-5 rounded-xl border border-rose-400/30 bg-rose-400/10 p-4">
                  <p className="flex items-start gap-3">
                    <CircleAlert className="shrink-0 text-rose-300" aria-hidden />
                    {status.message}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={copy} className="btn btn-ghost">
                      <Copy size={16} aria-hidden /> Copy message
                    </button>
                    {site.email && (
                      <a className="btn btn-ghost" href={`mailto:${site.email}?subject=Project enquiry&body=${encodeURIComponent(message())}`}>
                        <Mail size={16} aria-hidden /> Open in email app
                      </a>
                    )}
                    <span className="text-sm text-mist">{copied}</span>
                  </div>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
