# 🐹 Hamster Kombat Clone

A full production-ready idle clicker game inspired by Hamster Kombat.

## Project Structure

```
/                   → React frontend (Vite + TailwindCSS)
  src/
    pages/          → Home, Shop, Rewards, Stats
    components/     → Navbar, TopBar, OfflineBonusModal
    context/        → GameContext (global state)
    utils/          → gameLogic.js, storage.js
server/             → Express backend
bot/                → Telegram bot
```

## Running the Frontend

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Running the Backend

```bash
cd server
npm install
npm run dev
```

Runs on http://localhost:3001

## Running the Telegram Bot

1. Create a bot via [@BotFather](https://t.me/BotFather) and get your token
2. Set your game URL (deployed frontend URL)

```bash
cd bot
npm install
BOT_TOKEN=your_token_here GAME_URL=https://your-game.com node index.js
```

## Features

- **Tap to earn** — tap the hamster, earn coins
- **Energy system** — depletes on tap, regenerates over time
- **Upgrade shop** — 5 upgrades: tap power, energy tank, auto miner, energy regen, coin boost
- **Passive income** — auto miners earn coins per second
- **Offline earnings** — earn while away, capped at 3 hours
- **Daily rewards** — streak-based system with 24h cooldown and countdown timer
- **Stats page** — full breakdown of all player stats
- **localStorage persistence** — all progress saved automatically
- **Telegram bot** — /start, /stats, /help commands + hourly motivational messages + 3h inactivity reminders

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/sync | Register/update user activity |
| GET | /api/user/:id | Get user data |
| GET | /api/users | List all users |
