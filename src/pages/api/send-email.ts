import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

import { AppConfig } from '@/utils/AppConfig';

type ApiResponse = { success: true } | { error: string };

const unavailable = 'The form is unavailable. Please email Katy directly.';

export const config = {
  api: { bodyParser: { sizeLimit: '24kb' } },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({ error: 'Expected JSON.' });
  }

  const { body }: { body: unknown } = req;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Enter your email and a message.' });
  }

  const { name, email, message, website } = body as Record<string, unknown>;
  const senderName = typeof name === 'string' ? name.trim() : '';
  const replyTo = typeof email === 'string' ? email.trim() : '';
  const text = typeof message === 'string' ? message.trim() : '';

  if (
    (name !== undefined && (!senderName || senderName.length > 100)) ||
    replyTo.length > 254 ||
    !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(replyTo) ||
    !text ||
    text.length > 4000
  ) {
    return res
      .status(400)
      .json({ error: 'Check your name, email and message.' });
  }

  if (website) {
    return res.status(200).json({ success: true });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!key || !from) {
    return res.status(503).json({ error: unavailable });
  }

  try {
    const resend = new Resend(key);
    const { data, error } = await resend.emails.send({
      from,
      to: AppConfig.contactEmail,
      replyTo,
      subject: 'New Aviemore Pet Services enquiry',
      text: `From: ${senderName ? `${senderName} <${replyTo}>` : replyTo}\n\n${text}`,
    });

    if (error || !data?.id) {
      // eslint-disable-next-line no-console
      console.error('Resend rejected a contact enquiry', error?.name);
      return res.status(502).json({ error: unavailable });
    }

    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ error: unavailable });
  }
}
