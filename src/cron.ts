import cron from 'node-cron';
import { fetchAllDeals } from './api.js';
import { sendEmail } from './email.js';
import { CRON_SCHEDULE } from './config.js';

export async function run(): Promise<void> {
  console.log('Fetching deals from CheapShark...\n');
  const dealsMap = await fetchAllDeals();
  
  console.log('\n=== Sending email ===');
  await sendEmail(dealsMap);
  console.log('Email sent successfully!');
}

export function startScheduler(): void {
  console.log('Starting Game Deals Email Cron Job...');
  console.log(`Schedule: every 3 days at 9:00 AM Philippine time (UTC 1:00)`);
  console.log('Press Ctrl+C to stop.\n');

  cron.schedule(CRON_SCHEDULE, async () => {
    console.log('\n=== Cron job triggered ===');
    try {
      await run();
    } catch (error) {
      console.error('Cron job failed:', error);
      process.exit(1);
    }
  });
}