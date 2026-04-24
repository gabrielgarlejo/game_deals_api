# Game Deals Email

Get game deals delivered to your email every 3 days. Fetches top deals from CheapShark API and sends them via Resend.

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Email**: Resend
- **Scheduler**: node-cron
- **Process Manager**: PM2

## Features

- Fetches deals from 7 stores: Steam, GreenManGaming, GOG, Humble Store, Fanatical, Epic Games Store, Gamesplanet
- Filters: 50%+ off, 8+ deal rating, under $50
- Shows top 10 games per store (sorted by deal rating)
- Runs every 3 days at 9:00 AM Philippine time (UTC+8)
- HTML email with game titles, prices, and discount %

## Prerequisites

- Node.js 18+
- npm

## Setup

### 1. Clone and install

```bash
npm install
```

### 2. Get API keys

#### Resend API Key
1. Sign up at [resend.com](https://resend.com)
2. Go to API Keys
3. Create a new key
4. Copy it

#### CheapShark API
Free, no key required.

### 3. Configure environment

Create a `.env` file:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
```

### 4. Test manually

```bash
npm run send
```

Check your email (gj.garlejo@gmail.com) - you should receive the deals email.

## Running

### Development (terminal stays open)

```bash
npm start
```

Runs cron scheduler. Press Ctrl+C to stop.

### Production (runs in background)

```bash
npm install -g pm2
pm2 start src/index.ts
pm2 save
```

This runs in the background even after closing the terminal.

### Useful PM2 Commands

```bash
pm2 status           # check status
pm2 logs            # view logs
pm2 logs --err       # view errors
pm2 restart game-deals-email  # restart
pm2 stop game-deals-email    # stop
```

To auto-start on boot:
```bash
pm2 startup
```
Follow the output command it gives you.

## Project Structure

```
src/
├── index.ts    # Entry point
├── config.ts  # Constants (stores, limits, schedule)
├── api.ts    # Fetch & filter deals
├── email.ts   # Generate HTML & send
├── cron.ts   # Scheduler
└── types.ts  # TypeScript interfaces
```

## Schedule

- **Cron expression**: `0 1 */3 * *` (every 3 days at 1:00 UTC = 9:00 AM PH time)
- Configured in `src/config.ts`

## Customization

Edit `src/config.ts`:

| Variable | Description | Default |
|----------|------------|---------|
| STORES | Store IDs | 7 stores |
| MAX_GAMES | Games per store | 10 |
| MIN_SAVINGS | Min discount % | 50 |
| MIN_DEAL_RATING | Min deal rating | 8 |
| MAX_PRICE | Max price | $50 |
| TO_EMAIL | Recipient | your email |
| FROM_EMAIL | Sender | onboarding@resend.dev |

## License

ISC