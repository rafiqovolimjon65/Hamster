import TelegramBot from "node-telegram-bot-api";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "users.json");

// ── Config ──────────────────────────────────────────────────────────────────
const TOKEN = process.env.BOT_TOKEN || "YOUR_BOT_TOKEN_HERE";
const GAME_URL = process.env.GAME_URL || "https://your-game-url.com"; // Mini App URL

const MOTIVATIONAL = [
  "🐹 Your hamster is waiting! Come tap and earn more coins!",
  "💰 Every tap counts! Your rivals are catching up — get back in the game!",
  "⚡ Energy is full! Don't waste it — tap now and dominate the leaderboard!",
  "🚀 Your auto miners are working hard. Come collect your earnings!",
  "🔥 Keep your streak alive! Log in now for your daily bonus!",
  "🏆 Champions never stop tapping. Are you a champion?",
  "💎 Big rewards await! Your hamster needs you right now!",
];

// ── Storage ──────────────────────────────────────────────────────────────────
function loadUsers() {
  if (!existsSync(DB_PATH)) return {};
  try { return JSON.parse(readFileSync(DB_PATH, "utf8")); } catch { return {}; }
}

function saveUsers(users) {
  writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

function upsertUser(id, data) {
  const users = loadUsers();
  users[id] = { ...users[id], ...data, id, lastActive: Date.now() };
  saveUsers(users);
  return users[id];
}

// ── Bot ───────────────────────────────────────────────────────────────────────
const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  const { id, first_name, username } = msg.from;
  upsertUser(id, { first_name, username, joinedAt: Date.now() });

  bot.sendMessage(id,
    `🐹 *Welcome to Hamster Kombat!*\n\n` +
    `Hey ${first_name}! Ready to tap your way to riches?\n\n` +
    `🪙 Tap the hamster to earn coins\n` +
    `⚡ Manage your energy wisely\n` +
    `🛒 Upgrade your hamster for passive income\n` +
    `🎁 Claim daily rewards to boost your streak\n\n` +
    `Let's go! 👇`,
    {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[
          { text: "🎮 Play Now", web_app: { url: GAME_URL } },
        ]],
      },
    }
  );
});

bot.onText(/\/stats/, (msg) => {
  const users = loadUsers();
  const user = users[msg.from.id];
  if (!user) return bot.sendMessage(msg.chat.id, "Use /start first!");

  const lastSeen = user.lastActive
    ? `${Math.floor((Date.now() - user.lastActive) / 60000)} minutes ago`
    : "unknown";

  bot.sendMessage(msg.chat.id,
    `📊 *Your Stats*\n\n` +
    `👤 Name: ${user.first_name}\n` +
    `🕐 Last active: ${lastSeen}\n` +
    `📅 Joined: ${new Date(user.joinedAt).toLocaleDateString()}`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id,
    `🐹 *Hamster Kombat Commands*\n\n` +
    `/start — Start the game\n` +
    `/stats — View your stats\n` +
    `/help — Show this message`,
    { parse_mode: "Markdown" }
  );
});

// ── Scheduled messages ────────────────────────────────────────────────────────
function broadcastToAll(getMessage) {
  const users = loadUsers();
  Object.values(users).forEach((user) => {
    bot.sendMessage(user.id, getMessage(user), { parse_mode: "Markdown" }).catch(() => {});
  });
}

// Every 3 hours — inactivity reminder
setInterval(() => {
  const users = loadUsers();
  const THREE_HOURS = 3 * 60 * 60 * 1000;
  Object.values(users).forEach((user) => {
    const inactive = Date.now() - (user.lastActive || 0) >= THREE_HOURS;
    if (inactive) {
      bot.sendMessage(user.id,
        `⏰ *3 hours have passed!*\n\n` +
        `Your hamster misses you! Come back and:\n` +
        `💰 Collect your offline earnings\n` +
        `🎁 Claim your daily reward\n` +
        `⚡ Your energy is full — don't waste it!`,
        {
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [[{ text: "🎮 Play Now", web_app: { url: GAME_URL } }]],
          },
        }
      ).catch(() => {});
    }
  });
}, 3 * 60 * 60 * 1000);

// Every 1 hour — motivational message
setInterval(() => {
  const msg = MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)];
  broadcastToAll(() => msg);
}, 60 * 60 * 1000);

console.log("🤖 Hamster Kombat bot is running...");
