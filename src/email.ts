import { Resend } from 'resend';
import { Deal } from './types.js';
import { TO_EMAIL, FROM_EMAIL } from './config.js';

const resend = new Resend(process.env.RESEND_API_KEY);

function generateEmailHtml(dealsMap: Map<string, Deal[]>): string {
  const date = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  let dealsHtml = '';
  for (const [store, deals] of dealsMap) {
    dealsHtml += `
      <h2 style="margin: 20px 0 10px; color: #333;">${store}</h2>
      <table style="width: 100%; border-collapse: collapse;">
        ${deals.map(deal => {
          const savings = Math.round(parseFloat(deal.savings));
          return `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 8px 0;">
                <a href="https://www.cheapshark.com/deal/${deal.dealID}" style="color: #0066cc; text-decoration: none; font-weight: bold;">${deal.title}</a>
              </td>
              <td style="padding: 8px; text-align: right;">$${deal.salePrice}</td>
              <td style="padding: 8px; text-align: right; color: #666; text-decoration: line-through;">$${deal.normalPrice}</td>
              <td style="padding: 8px; text-align: right; color: #28a745; font-weight: bold;">${savings}% off</td>
            </tr>
          `;
        }).join('')}
      </table>
    `;
  }

  return `
    <html>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #333;">Game Deals - ${date}</h1>
        <p style="color: #666;">Top deals with 50%+ off and 8+ rating</p>
        ${dealsHtml}
        <hr style="margin-top: 30px; border: none; border-top: 1px solid #eee;">
        <p style="color: #999; font-size: 12px;">Sent from Game Deals API</p>
      </body>
    </html>
  `;
}

export async function sendEmail(dealsMap: Map<string, Deal[]>): Promise<void> {
  if (!process.env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY not set');
  }

  const html = generateEmailHtml(dealsMap);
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