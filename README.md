# Game Deals Digest

Sends game deals to your email every 3 days. Uses CheapShark API + Resend.

## Tech Stack

Node.js, TypeScript, Resend, node-cron, PM2, Frankfurter (exchange rates)

## Quick Start

```bash
npm install
echo "RESEND_API_KEY=re_xxx" > .env
npm run send
```

## Run

```bash
npm start          # Dev (terminal open)
pm2 start src/index.ts   # Production (background)
```

## PM2 Commands

```bash
pm2 status
pm2 logs
pm2 stop game-deals-digest
```

## Customize

Edit `src/config.ts` to change stores, filters, schedule, or email.