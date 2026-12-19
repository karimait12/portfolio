
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      business,
      phone,
      email,
      plan,
      websiteType,
      country,
      project,
    } = body;

    // Validation
    if (
      !name ||
      !country ||
      !project ||
      (!phone && !email)
    ) {
      return NextResponse.json(
        { error: 'Please complete the required fields.' },
        { status: 400 }
      );
    }

    if (
      typeof name !== 'string' ||
      typeof project !== 'string' ||
      typeof country !== 'string' ||
      name.length > 100 ||
      project.length > 5000 ||
      country.length > 100
    ) {
      return NextResponse.json(
        { error: 'Invalid form data.' },
        { status: 400 }
      );
    }

    if (email && (
      typeof email !== 'string' ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    if (phone && (
      typeof phone !== 'string' ||
      phone.length > 30
    )) {
      return NextResponse.json(
        { error: 'Invalid phone number.' },
        { status: 400 }
      );
    }

    if (
      !process.env.RESEND_API_KEY ||
      !process.env.RESEND_FROM ||
      !process.env.PROJECT_EMAIL
    ) {
      throw new Error('Missing Resend configuration.');
    }

    const fields = [
      ['Name', name],
      ['Business', business],
      ['Phone / WhatsApp', phone],
      ['Email', email],
      ['Plan', plan],
      ['Website Type', websiteType],
      ['Country', country],
      ['Project Description', project],
    ];

    const html = `
      <!DOCTYPE html>
      <html>
      <body style="
        margin:0;
        padding:30px 15px;
        background:#0a0a0a;
        font-family:Arial,sans-serif;
        color:#fafafa;
      ">
        <div style="
          max-width:600px;
          margin:auto;
          padding:30px;
          background:#141414;
          border:1px solid #333;
          border-radius:14px;
        ">
          <p style="
            color:#999;
            font-size:11px;
            letter-spacing:3px;
          ">
            NEW PROJECT REQUEST / PORTFOLIO
          </p>

          <h1 style="
            font-size:28px;
            margin-bottom:25px;
          ">
            Let's build something.
          </h1>

          ${fields.map(([label, value]) => `
            <div style="
              padding:15px 0;
              border-top:1px solid #333;
            ">
              <p style="
                margin:0 0 7px;
                color:#999;
                font-size:11px;
                text-transform:uppercase;
              ">
                ${escapeHtml(label)}
              </p>

              <p style="
                margin:0;
                color:#fff;
                font-size:14px;
                line-height:1.7;
                white-space:pre-wrap;
              ">
                ${escapeHtml(value || 'Not provided')}
              </p>
            </div>
          `).join('')}

          <p style="
            margin-top:25px;
            color:#777;
            font-size:11px;
          ">
            Sent from your portfolio website.
          </p>
        </div>
      </body>
      </html>
    `;

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: [process.env.PROJECT_EMAIL],
      subject: `New Project Request — ${name}`,
      html,
      ...(email ? { replyTo: email } : {}),
    });

    if (error) {
      console.error('Resend error:', error);

      return NextResponse.json(
        { error: 'Failed to send email.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Project request sent successfully.',
      id: data?.id,
    });

  } catch (error) {
    console.error('Project API error:', error);

    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    );
  }
}
