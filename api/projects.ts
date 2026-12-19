
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };

    return entities[char];
  });
}

export default async function handler(req: any, res: any) {
  // Only POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  try {
    const {
      name,
      business,
      phone,
      email,
      plan,
      websiteType,
      country,
      project,
    } = req.body || {};

    // Required fields
    if (!name || !country || !project || !websiteType || !plan) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.',
      });
    }

    // At least one contact method
    if (!phone && !email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your phone number or email.',
      });
    }

    // Basic validation
    if (
      typeof name !== 'string' ||
      typeof project !== 'string' ||
      name.length > 100 ||
      project.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid form data.',
      });
    }

    if (
      email &&
      (typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address.',
      });
    }

    const {
      RESEND_API_KEY,
      PROJECT_EMAIL,
      RESEND_FROM,
    } = process.env;

    if (!RESEND_API_KEY || !PROJECT_EMAIL || !RESEND_FROM) {
      console.error('Missing Resend environment variables');

      return res.status(500).json({
        success: false,
        message: 'Email service is not configured.',
      });
    }

    // Escape user input before inserting into HTML
    const safe = {
      name: escapeHtml(name.trim()),
      business: escapeHtml(String(business || 'Not provided')),
      phone: escapeHtml(String(phone || 'Not provided')),
      email: escapeHtml(String(email || 'Not provided')),
      plan: escapeHtml(String(plan)),
      websiteType: escapeHtml(String(websiteType)),
      country: escapeHtml(String(country)),
      project: escapeHtml(String(project)),
    };

    const { data, error } = await resend.emails.send({
      from: RESEND_FROM,
      to: [PROJECT_EMAIL],
      replyTo: email || undefined,
      subject: `New Project Request — ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#171025;">
          <div style="background:#170d27;padding:30px;border-radius:16px 16px 0 0;">
            <h1 style="color:#ffdf55;margin:0;">New Project Request</h1>
            <p style="color:#ffffff;">You have received a new project inquiry.</p>
          </div>

          <div style="padding:25px;border:1px solid #eee;border-radius:0 0 16px 16px;">

            <h2>Client Information</h2>

            <p><strong>Name:</strong> ${safe.name}</p>
            <p><strong>Business:</strong> ${safe.business}</p>
            <p><strong>Phone:</strong> ${safe.phone}</p>
            <p><strong>Email:</strong> ${safe.email}</p>
            <p><strong>Country:</strong> ${safe.country}</p>

            <hr style="border:0;border-top:1px solid #eee;margin:25px 0;" />

            <h2>Project Details</h2>

            <p><strong>Plan:</strong> ${safe.plan}</p>
            <p><strong>Website Type:</strong> ${safe.websiteType}</p>

            <div style="background:#f8f6fc;padding:18px;border-radius:12px;margin-top:15px;">
              <strong>Project Description:</strong>
              <p style="white-space:pre-wrap;line-height:1.7;">${safe.project}</p>
            </div>

            <p style="color:#999;font-size:12px;margin-top:30px;">
              Sent from your portfolio website.
            </p>
          </div>
        </div>
      `,
      text: `
New Project Request

Name: ${name}
Business: ${business || 'Not provided'}
Phone: ${phone || 'Not provided'}
Email: ${email || 'Not provided'}
Country: ${country}

Plan: ${plan}
Website Type: ${websiteType}

Project:
${project}
      `,
    });

    if (error) {
      console.error('Resend error:', error);

      return res.status(502).json({
        success: false,
        message: 'Failed to send project request.',
      });
    }

    console.log('Project email sent:', data?.id);

    return res.status(200).json({
      success: true,
      message: 'Project request sent successfully!',
      id: data?.id,
    });

  } catch (error) {
    console.error('Projects API error:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }
}
