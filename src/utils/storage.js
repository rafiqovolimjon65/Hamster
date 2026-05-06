const KEY = "hamsterGame_v6";

export const MINE_CARDS = {
  markets: [
    { id: "cmc",      name: "Top 10 cmc pairs",   desc: "Most traded crypto pairs",  icon: "Ⓜ️",  baseCost: 1000,  baseIncome: 50,   level: 0 },
    { id: "token",    name: "Token sales",         desc: "Profit per hour",           icon: "🪙",  baseCost: 2000,  baseIncome: 120,  level: 0 },
    { id: "margin10", name: "Margin trading x10",  desc: "Profit per hour",           icon: "📈",  baseCost: 5000,  baseIncome: 200,  level: 0 },
    { id: "margin20", name: "Margin trading x20",  desc: "Profit per hour",           icon: "📊",  baseCost: 10000, baseIncome: 400,  level: 0 },
    { id: "margin30", name: "Margin trading x30",  desc: "Profit per hour",           icon: "💹",  baseCost: 20000, baseIncome: 800,  level: 0 },
    { id: "margin50", name: "Margin trading x50",  desc: "Profit per hour",           icon: "🚀",  baseCost: 50000, baseIncome: 2000, level: 0 },
  ],
  prteam: [
    { id: "youtube",  name: "Youtube influencer",  desc: "Profit per hour",           icon: "▶️",  baseCost: 3000,  baseIncome: 150,  level: 0 },
    { id: "twitter",  name: "Twitter campaign",    desc: "Profit per hour",           icon: "🐦",  baseCost: 5000,  baseIncome: 250,  level: 0 },
    { id: "tiktok",   name: "TikTok viral",        desc: "Profit per hour",           icon: "🎵",  baseCost: 8000,  baseIncome: 400,  level: 0 },
    { id: "press",    name: "Press release",       desc: "Profit per hour",           icon: "📰",  baseCost: 15000, baseIncome: 700,  level: 0 },
  ],
  legal: [
    { id: "license",  name: "License Japan",       desc: "Profit per hour",           icon: "🇯🇵",  baseCost: 5000,  baseIncome: 300,  level: 0 },
    { id: "kyc",      name: "KYC verification",    desc: "Profit per hour",           icon: "✅",  baseCost: 8000,  baseIncome: 500,  level: 0 },
    { id: "audit",    name: "Smart contract audit",desc: "Profit per hour",           icon: "🔍",  baseCost: 12000, baseIncome: 800,  level: 0 },
  ],
  specials: [
    { id: "nft",      name: "NFT collection",      desc: "Profit per hour",           icon: "🖼️",  baseCost: 10000, baseIncome: 600,  level: 0 },
    { id: "defi",     name: "DeFi protocol",       desc: "Profit per hour",           icon: "⛓️",  baseCost: 25000, baseIncome: 1500, level: 0 },
    { id: "dao",      name: "DAO governance",      desc: "Profit per hour",           icon: "🏛️",  baseCost: 40000, baseIncome: 2500, level: 0 },
  ],
};

// Reasonable starting levels — costs stay affordable
const START_MINE_CARDS = {
  markets: MINE_CARDS.markets.map((c, i) => ({ ...c, level: [5, 4, 3, 2, 1, 1][i] ?? 1 })),
  prteam:  MINE_CARDS.prteam.map((c, i)  => ({ ...c, level: [4, 3, 2, 1][i] ?? 1 })),
  legal:   MINE_CARDS.legal.map((c, i)   => ({ ...c, level: [3, 2, 1][i] ?? 1 })),
  specials:MINE_CARDS.specials.map((c, i) => ({ ...c, level: [2, 1, 1][i] ?? 1 })),
};

export const DAILY_QUESTS_TEMPLATE = [
  { id: "tap100",     label: "Tap 100 times",        target: 100,    type: "taps",    reward: { coins: 5000,  gems: 2 } },
  { id: "earn500k",   label: "Earn 500K coins",       target: 500000, type: "earn",    reward: { coins: 10000, gems: 3 } },
  { id: "upgrade1",   label: "Buy 1 upgrade",         target: 1,      type: "upgrade", reward: { coins: 8000,  gems: 2 } },
  { id: "passive1h",  label: "Earn 1h passive income",target: 1,      type: "passive", reward: { coins: 20000, gems: 5 } },
];

export const MISSIONS_TEMPLATE = [
  { id: "m1", label: "Reach 100K coins",    target: 100000,    type: "totalCoins", reward: { coins: 50000,  gems: 10 }, done: false },
  { id: "m2", label: "Reach 1M coins",      target: 1000000,   type: "totalCoins", reward: { coins: 200000, gems: 25 }, done: false },
  { id: "m3", label: "Reach 10M coins",     target: 10000000,  type: "totalCoins", reward: { coins: 1000000,gems: 50 }, done: false },
  { id: "m4", label: "Buy 5 mine upgrades", target: 5,         type: "mineLevel",  reward: { coins: 30000,  gems: 8  }, done: false },
  { id: "m5", label: "Reach Gold level",    target: 25000,     type: "totalCoins", reward: { coins: 100000, gems: 20 }, done: false },
  { id: "m6", label: "Tap 1000 times",      target: 1000,      type: "totalTaps",  reward: { coins: 25000,  gems: 5  }, done: false },
  { id: "m7", label: "Reach Platinum level",target: 100000,    type: "totalCoins", reward: { coins: 500000, gems: 40 }, done: false },
];

export const LEADERBOARD_MOCK = [
  { rank: 1,  name: "CryptoKing",   coins: 98500000, level: "Master"   },
  { rank: 2,  name: "HamsterPro",   coins: 75200000, level: "Master"   },
  { rank: 3,  name: "TapMaster",    coins: 52100000, level: "Diamond"  },
  { rank: 4,  name: "CoinHunter",   coins: 38900000, level: "Diamond"  },
  { rank: 5,  name: "GoldRush",     coins: 27400000, level: "Diamond"  },
  { rank: 6,  name: "NightTrader",  coins: 18600000, level: "Platinum" },
  { rank: 7,  name: "MoonShot",     coins: 12300000, level: "Platinum" },
  { rank: 8,  name: "StarMiner",    coins: 8750000,  level: "Platinum" },
  { rank: 9,  name: "QuickTapper",  coins: 5200000,  level: "Gold"     },
  { rank: 10, name: "Nick Jay",     coins: 0,        level: "Bronze", isMe: true },
];

export const DEFAULT_STATE = {
  coins: 10000,
  totalCoins: 10000,
  gems: 50,
  coinsPerTap: 12,
  coinsPerSecond: 0,
  coinsPerHour: 0,
  energy: 500,
  maxEnergy: 500,
  energyRegenRate: 1,
  lastSeen: Date.now(),
  sessionStart: Date.now(),
  lastDaily: null,
  dailyStreak: 0,
  exchange: "Binance",
  levelName: "Bronze",
  totalTaps: 0,
  totalUpgradesBought: 0,
  // Boost state
  boost: { active: false, multiplier: 2, endsAt: 0 },
  // Daily quests (reset each day)
  dailyQuests: DAILY_QUESTS_TEMPLATE.map(q => ({ ...q, progress: 0, claimed: false })),
  lastQuestReset: null,
  // Long-term missions
  missions: MISSIONS_TEMPLATE.map(m => ({ ...m })),
  mineCards: START_MINE_CARDS,
  dailyCombo: { purchasedIds: [], reward: 5_000_000, claimed: false, date: null },
  upgrades: {
    tapPower:    { level: 11, baseCost: 50,   name: "Tap Power",    desc: "+1 coin per tap",     icon: "👆" },
    energyMax:   { level: 0,  baseCost: 100,  name: "Energy Tank",  desc: "+500 max energy",     icon: "🔋" },
    autoMiner:   { level: 0,  baseCost: 200,  name: "Auto Miner",   desc: "+1 coin/sec passive", icon: "⛏️" },
    energyRegen: { level: 0,  baseCost: 150,  name: "Energy Regen", desc: "Faster energy regen", icon: "⚡" },
    multiplier:  { level: 0,  baseCost: 500,  name: "Coin Boost",   desc: "+50% coins per tap",  icon: "🚀" },
  },
};

// Generate today's daily combo card IDs (3 random, deterministic per day)
export function getTodayComboIds() {
  const allIds = [
    ...MINE_CARDS.markets.map(c => c.id),
    ...MINE_CARDS.prteam.map(c => c.id),
    ...MINE_CARDS.legal.map(c => c.id),
    ...MINE_CARDS.specials.map(c => c.id),
  ];
  // Seed based on today's date so it's same for everyone each day
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const shuffled = [...allIds].sort((a, b) => {
    const ha = simpleHash(a + seed);
    const hb = simpleHash(b + seed);
    return ha - hb;
  });
  return shuffled.slice(0, 3);
}

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < String(str).length; i++) {
    h = (Math.imul(31, h) + String(str).charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// Find card info by id across all categories
export function findCardById(id) {
  for (const [cat, cards] of Object.entries(MINE_CARDS)) {
    const card = cards.find(c => c.id === id);
    if (card) return { ...card, category: cat };
  }
  return null;
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...state, lastSeen: Date.now() })); } catch {}
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const saved = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...saved,
      upgrades:    { ...DEFAULT_STATE.upgrades,    ...saved.upgrades },
      mineCards:   saved.mineCards   || DEFAULT_STATE.mineCards,
      missions:    saved.missions    || DEFAULT_STATE.missions,
      dailyQuests: saved.dailyQuests || DEFAULT_STATE.dailyQuests,
      boost:       saved.boost       || DEFAULT_STATE.boost,
    };
  } catch { return { ...DEFAULT_STATE }; }
}

export function clearState() { localStorage.removeItem(KEY); }
