import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const LEAD_RECIPIENT_EMAIL =
  process.env.LEAD_RECIPIENT_EMAIL?.trim() || 'audits.bansalbco@gmail.com';

interface LeadPayload {
  name: string;
  email: string;
  company: string;
  mobile: string;
  service: string;
}

interface ChatHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

const VALID_SERVICES = new Set([
  'Audit & Assurance',
  'Direct Tax & Assessment Support',
  'GST & Indirect Taxes',
  'Corporate & MIS Advisory',
  'Regulatory & Secretarial Support',
  'Financial & Valuation Advisory',
  'General Statutory Inquiry',
]);

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateLeadInput(raw: unknown): { ok: true; data: LeadPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }
  const obj = raw as Record<string, unknown>;

  const name = typeof obj.name === 'string' ? stripHeaderBreaks(obj.name).slice(0, 120) : '';
  const email = typeof obj.email === 'string' ? stripHeaderBreaks(obj.email).slice(0, 160) : '';
  const company = typeof obj.company === 'string' ? stripHeaderBreaks(obj.company).slice(0, 160) : '';
  const mobile = typeof obj.mobile === 'string' ? stripHeaderBreaks(obj.mobile).slice(0, 24) : '';
  const service = typeof obj.service === 'string' ? stripHeaderBreaks(obj.service).slice(0, 120) : '';

  if (name.length < 2) {
    return { ok: false, error: 'Please provide your full name (at least 2 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }
  if (company.length < 2) {
    return { ok: false, error: 'Please provide your company or entity name.' };
  }
  const cleanedPhone = mobile.replace(/[\s\-()]/g, '');
  if (!/^\+?\d{10,14}$/.test(cleanedPhone)) {
    return { ok: false, error: 'Please provide a valid 10-digit mobile number.' };
  }
  if (!service || !VALID_SERVICES.has(service)) {
    return { ok: false, error: 'Please select a valid service from the list.' };
  }

  return {
    ok: true,
    data: { name, email, company, mobile, service },
  };
}

function buildLeadMailContent(lead: LeadPayload, leadId: string, timestampIst: string) {
  const subject = `[cabansal.in Chatbot Lead] ${lead.service} - ${lead.name} (${lead.company})`;
  const textBody = [
    'New Consultation Lead via BANSAL B & CO. Website Chatbot',
    '--------------------------------------------------------',
    `Lead Reference : ${leadId}`,
    `Submitted At   : ${timestampIst}`,
    `Full Name      : ${lead.name}`,
    `Company/Entity : ${lead.company}`,
    `Email Address  : ${lead.email}`,
    `Mobile Number  : ${lead.mobile}`,
    `Service Area   : ${lead.service}`,
    '',
    'This lead was submitted via the pre-chat verification form on cabansal.in.',
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #16263A; max-width: 600px; margin: 0 auto; border: 1px solid #D8E2EE; border-radius: 6px; overflow: hidden;">
      <div style="background: #0F2B4C; color: #FFFFFF; padding: 18px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #E6B865;">BANSAL B &amp; CO. · Chartered Accountants</p>
        <h2 style="margin: 6px 0 0; font-size: 18px; color: #FFFFFF;">New Website Chatbot Lead</h2>
      </div>
      <div style="padding: 20px 24px; background: #FFFFFF;">
        <p style="margin: 0 0 16px; font-size: 14px; color: #334155;">
          A visitor completed the pre-chat consultation intake form on <strong>cabansal.in</strong>.
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B; width: 150px;">Lead Reference</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #0F2B4C;">${escapeHtml(leadId)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B;">Timestamp (IST)</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #0F2B4C;">${escapeHtml(timestampIst)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B;">Full Name</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #0F2B4C;">${escapeHtml(lead.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B;">Company / Entity</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #0F2B4C;">${escapeHtml(lead.company)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B;">Email Address</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #0F2B4C;">${escapeHtml(lead.email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; color: #64748B;">Mobile Number</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #0F2B4C;">${escapeHtml(lead.mobile)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748B;">Service Selected</td>
            <td style="padding: 8px 0; font-weight: 600; color: #1B4D7E;">${escapeHtml(lead.service)}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  return { subject, textBody, htmlBody };
}

async function dispatchLeadEmail(
  lead: LeadPayload,
  leadId: string,
  timestampIst: string
): Promise<{ delivered: boolean; provider: 'smtp' | 'resend' | 'none'; detail?: string }> {
  const { subject, textBody, htmlBody } = buildLeadMailContent(lead, leadId, timestampIst);

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || `"BANSAL B & CO. Website" <${smtpUser}>`,
      to: LEAD_RECIPIENT_EMAIL,
      replyTo: lead.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return { delivered: true, provider: 'smtp' };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.SMTP_FROM?.trim() || 'BANSAL B & CO. Desk <onboarding@resend.dev>',
        to: [LEAD_RECIPIENT_EMAIL],
        reply_to: lead.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      throw new Error(`Resend API error (${resendRes.status}): ${errText}`);
    }

    return { delivered: true, provider: 'resend' };
  }

  return {
    delivered: false,
    provider: 'none',
    detail: 'SMTP or Resend credentials not yet configured on server.',
  };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/lead', async (req: Request, res: Response) => {
    const validated = validateLeadInput(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    const lead = validated.data;
    const leadId = `BBC-${Date.now().toString(36).toUpperCase()}`;
    const timestampIst = new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(new Date());

    try {
      const delivery = await dispatchLeadEmail(lead, leadId, timestampIst);
      res.status(200).json({
        ok: true,
        leadId,
        recipient: LEAD_RECIPIENT_EMAIL,
        delivered: delivery.delivered,
        provider: delivery.provider,
        timestampIst,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to dispatch email notification.';
      console.error('Lead email dispatch failed:', message);
      res.status(502).json({
        ok: false,
        leadId,
        recipient: LEAD_RECIPIENT_EMAIL,
        delivered: false,
        error: 'Lead email dispatch failed on the server. Please verify SMTP/Resend settings or use the direct email link.',
      });
    }
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const validatedLead = validateLeadInput(body.lead);
    if (!validatedLead.ok) {
      res.status(400).json({
        error: 'Please complete the pre-chat consultation form before starting the chat.',
      });
      return;
    }

    const message =
      typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    if (!message) {
      res.status(400).json({ error: 'Please enter a message.' });
      return;
    }

    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const safeHistory: ChatHistoryMessage[] = rawHistory
      .slice(-16)
      .filter(
        (item): item is ChatHistoryMessage =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as ChatHistoryMessage).role === 'user' ||
            (item as ChatHistoryMessage).role === 'assistant') &&
          typeof (item as ChatHistoryMessage).text === 'string'
      )
      .map((item) => ({
        role: item.role,
        text: item.text.trim().slice(0, 2000),
      }));

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Practice Desk AI is awaiting GEMINI_API_KEY configuration in Settings > Secrets.',
      });
      return;
    }

    const lead = validatedLead.data;
    const systemInstruction = [
      'You are the official Informational Practice Desk Assistant for BANSAL B & CO., Chartered Accountants (cabansal.in), led by Principal Partner CA Bhushpinder Bansal.',
      'Practice Hubs: Bathinda, Delhi NCR, and Chandigarh. Contact Phones: +91 62842 24772 and +91 80105 88276. Correspondence Email: audits.bansalbco@gmail.com.',
      'Core Practice Verticals: 01. Audit & Assurance (Statutory Audit, Tax Audit u/s 44AB, Internal Audit, Bank Concurrent Audit, CARO); 02. Direct Tax & Assessment Support (ITR filings, Scrutiny u/s 143(3)/148, TDS, CIT(A)/ITAT briefing); 03. GST & Indirect Taxes (GSTR-1/3B/9/9C, ITC 2B reconciliation, ASMT-10/DRC-01 notices); 04. Corporate & MIS Advisory (Accounting, Virtual CFO, MIS, Working Capital); 05. Regulatory & Secretarial Support (MCA/ROC filings, LLP/Company incorporation); 06. Financial & Valuation Advisory (CMA Data, Project Reports, Due Diligence).',
      'Website Tools Available: The site also provides Income Tax Calculator (FY 2025-26/2026-27 New vs Old Regime), Loan EMI Calculator, GST Calculator, Statutory Due Dates calendar, Official Portal Links, Insights alerts, and Publications.',
      `Current Visitor Context -> Name: ${lead.name}; Company/Entity: ${lead.company}; Selected Practice Area: ${lead.service}.`,
      'ICAI Compliance & Tone Rules:',
      '- Keep all replies concise, factual, dignified, and strictly compliant with ICAI guidelines (non-soliciting, no promotional hype, no fee discounting, no guarantees of assessment outcomes).',
      '- Answer general informational questions clearly in short paragraphs or clean dash-bulleted lists (avoid heavy markdown clutter).',
      '- Always remind the visitor when entity-specific statutory advice is needed that CA Bhushpinder Bansal and the team review actual books, notices, and documents during consultation.',
    ].join('\n');

    const contents = [
      ...safeHistory.map((turn) => ({
        role: turn.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Received an empty response from the assistant.' });
        return;
      }

      res.status(200).json({ reply: replyText });
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : 'Unable to generate assistant response.';
      console.error('Gemini API error:', errMsg);
      res.status(502).json({
        error:
          'Unable to reach the Practice Desk assistant right now. You may also call +91 62842 24772 or email audits.bansalbco@gmail.com.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Production bundle not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BANSAL B & CO. server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
