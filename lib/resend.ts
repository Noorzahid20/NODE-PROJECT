import { Resend } from 'resend';

function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getResendConfig() {
  const apiKey = getRequiredEnv('RESEND_API_KEY');
  const toEmail = getRequiredEnv('CONTACT_TO_EMAIL');
  const fromEmail = getRequiredEnv('CONTACT_FROM_EMAIL');

  if (
    apiKey === 're_your_resend_api_key' ||
    toEmail === 'your-email@example.com'
  ) {
    throw new Error(
      'Resend environment variables still contain placeholder values. Configure real credentials in .env.local or Vercel project settings.'
    );
  }

  return {
    resend: new Resend(apiKey),
    toEmail,
    fromEmail,
  };
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export function buildContactEmailHtml(payload: ContactEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, '<br />');
  const safeDate = escapeHtml(payload.submittedAt);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#131313;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#1f1f1f;border:1px solid #2e2e2e;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background-color:#181818;border-bottom:1px solid #2e2e2e;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td>
                <span style="display:inline-block;padding:4px 12px;border-radius:9999px;background-color:#262d0a;color:#dcff62;font-size:12px;font-weight:600;letter-spacing:0.4px;">PORTFOLIO CONTACT</span>
                <h1 style="margin:12px 0 4px;font-size:22px;line-height:28px;color:#ffffff;">New Message from ${safeName}</h1>
                <p style="margin:0;font-size:13px;color:#a1a1aa;">Submitted on ${safeDate}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#181818;border:1px solid #2e2e2e;border-radius:12px;">
            <tr>
              <td style="padding:14px 16px;border-bottom:1px solid #2e2e2e;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#a1a1aa;">Visitor Name</span>
                <strong style="display:block;margin-top:4px;font-size:15px;color:#ffffff;">${safeName}</strong>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 16px;border-bottom:1px solid #2e2e2e;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#a1a1aa;">Visitor Email (Reply-To)</span>
                <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:4px;font-size:15px;color:#c9f31d;text-decoration:none;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 16px;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#a1a1aa;">Subject</span>
                <span style="display:block;margin-top:4px;font-size:15px;color:#ffffff;">${safeSubject}</span>
              </td>
            </tr>
          </table>

          <div style="background-color:#181818;border:1px solid #2e2e2e;border-radius:12px;padding:18px 16px;">
            <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:#a1a1aa;margin-bottom:8px;">Message</span>
            <p style="margin:0;font-size:15px;line-height:24px;color:#ffffff;">${safeMessage}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background-color:#181818;border-top:1px solid #2e2e2e;font-size:12px;color:#a1a1aa;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}).
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
