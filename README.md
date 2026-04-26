# Game Deals Digest

Sends game deals to your email every 3 days automatically.

## What It Does

- Fetches deals from 7 game stores (Steam, GOG, Green Man Gaming, etc.)
- Filters: 50%+ off, 8+ rating, max $50
- Sends a formatted HTML email with prices converted to Philippine Pesos
- Runs on a schedule (every 3 days at 9:00 AM PH time)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Get your Resend API key**
   - Go to [resend.com](https://resend.com)
   - Sign up and create an API key
   - Create a `.env` file in the project root:
     ```
     RESEND_API_KEY=re_xxxxxxxxxxxx
     ```

## How to Run

### Option 1: Run Once (Manual)
```bash
npm run send
```
Fetches deals and sends email immediately. Good for testing.

### Option 2: Run in Background (Persistently)
```bash
npm run pm2:start
```
Starts the scheduler and keeps running even if you close VSCode/terminal.
- Check logs: `npm run pm2:logs`
- Stop: `npm run pm2:stop`
- Restart: `npm run pm2:restart`

### Option 3: Auto-Start on Computer Restart (Optional)

Only do this if you want the program to survive computer restarts.

1. Generate startup command:
   ```bash
   npm run pm2:startup
   ```
   Copy the command it outputs (something like `sudo env PATH=...`)

2. Run that command as **Administrator** (elevated)

3. Enable auto-start:
   ```bash
   npm run pm2:enable
   ```

Now it will automatically run after every computer restart.

## Commands Reference

| Command | What it does |
|---------|--------------|
| `npm run send` | Run once (manual trigger) |
| `npm start` | Run with terminal open (dev mode) |
| `npm run pm2:start` | Start in background |
| `npm run pm2:stop` | Stop the background process |
| `npm run pm2:restart` | Restart |
| `npm run pm2:logs` | View output logs |
| `npm run pm2:save` | Save current process list |

## Customize

Edit `src/config.ts` to change:
- `STORES` - Which stores to fetch from
- `MAX_GAMES` - Max deals per store (default: 10)
- `MIN_SAVINGS` - Minimum discount % (default: 50)
- `MIN_DEAL_RATING` - Minimum deal rating (default: 8)
- `MAX_PRICE` - Maximum price in USD (default: 50)
- `CRON_SCHEDULE` - How often to run (default: every 3 days)
- `TO_EMAIL` - Where to send the email
- `FROM_EMAIL` - Sender email address

## Tech Stack

Node.js, TypeScript, Resend (email), node-cron (scheduler), PM2 (process manager), Frankfurter API (exchange rates)