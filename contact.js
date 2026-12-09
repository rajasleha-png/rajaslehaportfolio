import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || 'rajasleha@gmail.com';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseRequestBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use POST /api/contact.',
    });
  }

  const body = parseRequestBody(req);

  // Honeypot field for automated bots
  if (body.website) {
    return res.status(400).json({
      ok: false,
      error: 'Invalid submission.',
    });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in your name, email, subject, and message.',
    });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address.',
    });
  }

  if (name.length > 120 || subject.length > 200 || message.length > 5000) {
    return res.status(400).json({
      ok: false,
      error: 'Input exceeds allowed character length.',
    });
  }

  const smtpUser = process.env.SMTP_USER || RECIPIENT_EMAIL;
  const smtpPass =
    process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '';

  if (!smtpPass) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error:
        'Email server credentials (GMAIL_APP_PASSWORD) are not configured yet.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: `"SLEHA. Portfolio Contact" <${smtpUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: [
        'New message from your Raja Sleha Portfolio Contact Form',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #f3e2d4; border-radius: 12px; overflow: hidden;">
          <div style="background: #fff3e8; padding: 20px 24px; border-bottom: 1px solid #f3e2d4;">
            <h2 style="margin: 0; color: #292524; font-size: 18px;">New Portfolio Inquiry</h2>
            <p style="margin: 6px 0 0; color: #e76f51; font-size: 13px; font-weight: 600;">SLEHA. Portfolio Contact Form</p>
          </div>
          <div style="padding: 24px; color: #292524; line-height: 1.6;">
            <p style="margin: 0 0 10px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 0 0 10px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <div style="padding: 16px; background: #fffaf5; border: 1px solid #f3e2d4; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
          </div>
        </div>
      `,
    });

    return res.status(200).json({
      ok: true,
      messageId: info.messageId,
      message: `Message sent successfully to ${RECIPIENT_EMAIL}.`,
    });
  } catch (error) {
    console.error('Contact mail delivery error:', error);
    return res.status(500).json({
      ok: false,
      error:
        'Unable to send message right now. Please try emailing rajasleha@gmail.com directly.',
    });
  }
}
