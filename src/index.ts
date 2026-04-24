import 'dotenv/config';
import { startScheduler } from './cron.js';
import { run } from './cron.js';

if (process.argv.includes('--run')) {
  run().catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
} else {
  startScheduler();
}