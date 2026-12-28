import { NextResponse, type NextRequest } from 'next/server';
import { buildContactEmailHtml, getResendConfig } from '@/lib/resend';
import { contactSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        error: 'Please check all required fields and try again.',
        fieldErrors: {
          name: flattened.name?.[0],
          email: flattened.email?.[0],
          subject: flattened.subject?.[0],
          message: flattened.message?.[0],
        },
      },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Spam protection rejected this submission.' },
      { status: 400 }
    );
  }

  let config: ReturnType<typeof getResendConfig>;
  try {
    config = getResendConfig();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Email service configuration error.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }

  const submittedAt = `${new Date().toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Kathmandu',
  })} (NPT)`;

  const html = buildContactEmailHtml({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
    submittedAt,
  });

  const text = [
    `New Portfolio Contact Message`,
    `Submitted: ${submittedAt}`,
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    `Subject: ${parsed.data.subject}`,
    '',
    'Message:',
    parsed.data.message,
  ].join('\n');

  try {
    const { data, error } = await config.resend.emails.send({
      from: config.fromEmail,
      to: [config.toEmail],
      replyTo: parsed.data.email,
      subject: `[Portfolio] ${parsed.data.subject}`,
      html,
      text,
    });

    if (error || !data?.id) {
      console.error('Resend send failure:', error);
      return NextResponse.json(
        {
          ok: false,
          error:
            error?.message ||
            'Unable to send message through Resend. Verify your API key and sender domain.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: data.id,
        message: 'Thank you! Your message has been sent successfully.',
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Unexpected contact API error:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'An unexpected error occurred while sending your message.',
      },
      { status: 500 }
    );
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, error: 'Method not allowed. Use POST.' },
    { status: 405 }
  );
}
