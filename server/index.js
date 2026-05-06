import express from "express";
import cors from "cors";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "users.json");

const app = express();
app.use(cors());
app.use(express.json());

// Simple JSON file as "database"
function loadUsers() {
  if (!existsSync(DB_PATH)) return {};
  try { return JSON.parse(readFileSync(DB_PATH, "utf8")); } catch { return {}; }
}

function saveUsers(users) {
  writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

// POST /api/sync — register or update user activity
app.post("/api/sync", (req, res) => {
  const { telegramId, username } = req.body;
  if (!telegramId) return res.status(400).json({ error: "telegramId required" });

  const users = loadUsers();
  const now = Date.now();

  if (!users[telegramId]) {
    users[telegramId] = { telegramId, username: username || "unknown", createdAt: now, lastActive: now };
  } else {
    users[telegramId].lastActive = now;
    if (username) users[telegramId].username = username;
  }

  saveUsers(users);
  res.json({ ok: true, user: users[telegramId] });
});

// GET /api/user/:id — get user data
app.get("/api/user/:id", (req, res) => {
  const users = loadUsers();
  const user = users[req.params.id];
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// GET /api/users — list all users (admin)
app.get("/api/users", (req, res) => {
  res.json(Object.values(loadUsers()));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
