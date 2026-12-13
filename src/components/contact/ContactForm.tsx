import { useEffect, useState, type SyntheticEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { CONTACT_FORM_SERVICES } from '@/config/navigation';
import { CONTACT_CONFIG } from '@/config/contact';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website_url: string; // Honeypot field
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

interface Props {
  initialService?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,20}$/;

export default function ContactForm({ initialService = '' }: Props) {
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [values, setValues] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: initialService || CONTACT_FORM_SERVICES[0],
    message: '',
    website_url: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service');
    if (paramService) {
      const matched = CONTACT_FORM_SERVICES.find(
        (item) => item.toLowerCase() === paramService.trim().toLowerCase()
      );
      if (matched) {
        setValues((prev) => ({ ...prev, service: matched }));
      }
    }
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitCount = values.phone.replace(/\D/g, '').length;
    if (!PHONE_REGEX.test(values.phone.trim()) || digitCount < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.service.trim()) {
      next.service = 'Please select the service you are interested in.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please enter your message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage('');
    setShowFallback(false);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          message: values.message.trim(),
          website_url: values.website_url,
          submittedAfterMs: Date.now() - formLoadedAt,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? ((await response.json()) as {
            ok?: boolean;
            message?: string;
            errors?: FormErrors;
            fallbackAvailable?: boolean;
          })
        : null;

      if (!response.ok || !payload?.ok) {
        if (payload?.errors) {
          setErrors(payload.errors);
        }
        setStatus('error');
        setServerMessage(
          payload?.message ||
            'Direct form delivery is currently unavailable on this environment. Please submit via our official Google Enquiry Form or email us directly below.'
        );
        setShowFallback(true);
        return;
      }

      setStatus('success');
      setServerMessage(
        payload.message ||
          'Thank you. Your enquiry has been received by RADHE IT NETWORKS.'
      );
      setValues({
        fullName: '',
        email: '',
        phone: '',
        service: values.service,
        message: '',
        website_url: '',
      });
      setErrors({});
    } catch {
      setStatus('error');
      setServerMessage(
        'Could not reach the enquiry endpoint. Please submit via our official Google Enquiry Form or email us directly below.'
      );
      setShowFallback(true);
    }
  };

  const inputBase =
    'w-full rounded-xl bg-[#071426] border border-[#B7C8DC]/20 px-4 py-3 text-sm text-white placeholder-[#8CA2BD]/70 focus:outline-none focus:border-[#21C8E8] focus:ring-1 focus:ring-[#21C8E8] transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-url">Website URL</label>
        <input
          id="contact-website-url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website_url}
          onChange={(e) => setValues({ ...values, website_url: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#B7C8DC] mb-2">
            Name <span className="text-[#21C8E8]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-rose-300" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#B7C8DC] mb-2">
            Email <span className="text-[#21C8E8]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-300" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#B7C8DC] mb-2">
            Phone <span className="text-[#21C8E8]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className={inputBase}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-300" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#B7C8DC] mb-2">
            Service Interested In <span className="text-[#21C8E8]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            className={inputBase}
          >
            {CONTACT_FORM_SERVICES.map((svc) => (
              <option key={svc} value={svc} className="bg-[#0B1F3A] text-white">
                {svc}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-rose-300" role="alert">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#B7C8DC] mb-2">
          Message <span className="text-[#21C8E8]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your requirements, infrastructure goals, or project scope..."
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className={inputBase}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-300" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="rounded-xl bg-emerald-950/60 border border-emerald-500/40 p-4 flex items-start gap-3 text-emerald-200 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="rounded-xl bg-rose-950/60 border border-rose-500/40 p-4 space-y-3 text-rose-200 text-sm"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{serverMessage}</p>
          </div>
          {showFallback && (
            <div className="flex flex-wrap gap-3 pl-8">
              <a
                href={CONTACT_CONFIG.googleEnquiryFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1457C5] hover:bg-[#1A67E0] text-white text-xs font-semibold transition-colors"
              >
                <span>Open Official Google Enquiry Form</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_CONFIG.businessEmail}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#10243C] hover:bg-[#173252] text-white border border-[#B7C8DC]/25 text-xs font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email {CONTACT_CONFIG.businessEmail}</span>
              </a>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1457C5] hover:bg-[#1A67E0] disabled:opacity-65 text-white text-sm font-semibold tracking-wide border border-[#21C8E8]/30 shadow-[0_8px_24px_-6px_rgba(20,87,197,0.65)] transition-all cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send Enquiry</span>
            </>
          )}
        </button>

        <a
          href={CONTACT_CONFIG.googleEnquiryFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#21C8E8] hover:text-white transition-colors"
        >
          <span>Prefer Google Forms? Submit here</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </form>
  );
}
