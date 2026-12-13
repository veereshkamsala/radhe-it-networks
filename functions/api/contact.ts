interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_WEBHOOK_URL?: string;
}

type PagesContext<E> = {
  request: Request;
  env: E;
};

type PagesHandler<E> = (context: PagesContext<E>) => Promise<Response> | Response;

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  message?: unknown;
  website_url?: unknown;
  submittedAfterMs?: unknown;
}

const ALLOWED_SERVICES = new Set([
  'Enterprise Networking',
  'Industrial IoT',
  'Network Security',
  'Cloud Services',
  'AI Solutions & Intelligent Automation',
  'Web Development',
  'Mobile App Development',
  'Digital Marketing',
  'General Enquiry',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,20}$/;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export const onRequestPost: PagesHandler<Env> = async ({ request, env }) => {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return jsonResponse({ ok: false, message: 'Unsupported content type.' }, 415);
    }

    const raw = (await request.json()) as ContactPayload;

    // Anti-spam honeypot check
    const honeypot = cleanString(raw.website_url, 200);
    if (honeypot.length > 0) {
      return jsonResponse({ ok: false, message: 'Submission rejected.' }, 400);
    }

    // Anti-spam submission timing check
    const submittedAfterMs = typeof raw.submittedAfterMs === 'number' ? raw.submittedAfterMs : 0;
    if (submittedAfterMs > 0 && submittedAfterMs < 1200) {
      return jsonResponse(
        { ok: false, message: 'Please take a moment before submitting the form.' },
        429
      );
    }

    const fullName = cleanString(raw.fullName, 120);
    const email = cleanString(raw.email, 160);
    const phone = cleanString(raw.phone, 40);
    const company = cleanString(raw.company, 160);
    const service = cleanString(raw.service, 80);
    const message = cleanString(raw.message, 4000);

    const errors: Record<string, string> = {};
    if (fullName.length < 2) {
      errors.fullName = 'Please provide your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please provide a valid email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '').length;
    if (!PHONE_REGEX.test(phone) || phoneDigits < 7) {
      errors.phone = 'Please provide a valid phone number.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      errors.service = 'Please select a valid service category.';
    }
    if (message.length < 10) {
      errors.message = 'Please describe your project requirements (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return jsonResponse(
        {
          ok: false,
          message: 'Please correct the highlighted fields and try again.',
          errors,
        },
        400
      );
    }

    const submittedAt = new Date().toISOString();
    const toEmail = env.CONTACT_TO_EMAIL || 'veereshk@radheitnetworks.com';
    const fromEmail = env.CONTACT_FROM_EMAIL || 'Radhe IT Networks <onboarding@resend.dev>';

    // Primary transport: Resend transactional email API
    if (env.RESEND_API_KEY) {
      const emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Website Enquiry] ${service} — ${fullName}`,
          text: [
            `New Website Enquiry — Radhe IT Networks`,
            `Submitted At: ${submittedAt}`,
            `Full Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Company: ${company || 'Not specified'}`,
            `Service Required: ${service}`,
            ``,
            `Project Description:`,
            message,
          ].join('\n'),
        }),
      });

      if (!emailResp.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackAvailable: true,
            message:
              'We could not deliver your message via email right now. Please use our official Google Enquiry Form or WhatsApp below.',
          },
          502
        );
      }

      return jsonResponse(
        {
          ok: true,
          message: 'Thank you. Your enquiry has been sent to the Radhe IT Networks team.',
        },
        200
      );
    }

    // Secondary transport: Server-side webhook URL
    if (env.CONTACT_WEBHOOK_URL) {
      const webhookResp = await fetch(env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'radheitnetworks.com',
          submittedAt,
          fullName,
          email,
          phone,
          company: company || null,
          service,
          message,
        }),
      });

      if (!webhookResp.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackAvailable: true,
            message:
              'Unable to forward your enquiry right now. Please use our official Google Enquiry Form or WhatsApp below.',
          },
          502
        );
      }

      return jsonResponse(
        {
          ok: true,
          message: 'Thank you. Your enquiry has been received by the Radhe IT Networks team.',
        },
        200
      );
    }

    // Honest status when no delivery secret is configured yet (never simulate success)
    return jsonResponse(
      {
        ok: false,
        fallbackAvailable: true,
        message:
          'Direct email delivery is not configured on this server yet. Please submit your enquiry directly through our official Google Enquiry Form or WhatsApp below.',
      },
      503
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        fallbackAvailable: true,
        message: 'Invalid request payload. Please check your inputs and try again.',
      },
      400
    );
  }
};

export const onRequest: PagesHandler<Env> = async () => {
  return jsonResponse({ ok: false, message: 'Method not allowed.' }, 405);
};
