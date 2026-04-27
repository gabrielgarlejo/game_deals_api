import { Resend } from 'resend';
import { Deal } from './types.js';
import { TO_EMAIL, FROM_EMAIL } from './config.js';
import { generateEmailHtml, getRate } from './email-html.js';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(dealsMap: Map<string, Deal[]>): Promise<void> {
  if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY not set');
  }

  const rate = await getRate();
  const html = generateEmailHtml(dealsMap, rate);
  const date = new Date().toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });

  await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    subject: `Game Deals - ${date}`,
    html,
  });
}