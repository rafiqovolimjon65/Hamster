const MAX_OFFLINE_SECONDS = 3 * 60 * 60;

export function recalcStats(upgrades, mineCards) {
  const tapBase = 1 + upgrades.tapPower.level;
  const multiplier = 1 + upgrades.multiplier.level * 0.5;
  const coinsPerTap = Math.floor(tapBase * multiplier);
  const maxEnergy = 500 + upgrades.energyMax.level * 500;
  const energyRegenRate = 1 + upgrades.energyRegen.level * 0.5;

  let mineIncome = 0;
  if (mineCards) {
    Object.values(mineCards).forEach(cat =>
      cat.forEach(card => { mineIncome += card.level * card.baseIncome; })
    );
  }
  const coinsPerHour = upgrades.autoMiner.level * 3600 + mineIncome;
  const coinsPerSecond = coinsPerHour / 3600;

  return { coinsPerTap, coinsPerSecond, coinsPerHour, maxEnergy, energyRegenRate };
}

export function calcOfflineEarnings(lastSeen, coinsPerSecond) {
  if (!coinsPerSecond || coinsPerSecond <= 0) return { offlineCoins: 0, offlineSeconds: 0, capped: false };
  const elapsedSeconds = Math.floor((Date.now() - lastSeen) / 1000);
  const cappedSeconds = Math.min(elapsedSeconds, MAX_OFFLINE_SECONDS);
  return {
    offlineCoins: cappedSeconds * coinsPerSecond,
    offlineSeconds: cappedSeconds,
    capped: elapsedSeconds > MAX_OFFLINE_SECONDS,
  };
}

export function getUpgradeCost(upgrade) {
  return Math.floor(upgrade.baseCost * Math.pow(1.8, upgrade.level));
}

export function getMineCost(card) {
  return Math.floor(card.baseCost * Math.pow(1.6, card.level));
}

export function formatNumber(n) {
  n = Math.floor(n);
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + "B";
  if (n >= 1_000_000)     return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000)         return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

export function formatCountdown(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map(v => String(v).padStart(2, "0")).join(":");
}

export function getDailyReward(streak) {
  const base = [500, 1000, 2500, 5000, 15000, 25000, 100000, 500000, 1000000, 5000000];
  return base[Math.min(streak - 1, base.length - 1)] ?? 500;
}

export function canClaimDaily(lastDaily) {
  if (!lastDaily) return true;
  return Date.now() - new Date(lastDaily).getTime() >= 24 * 60 * 60 * 1000;
}

export function secondsUntilDaily(lastDaily) {
  if (!lastDaily) return 0;
  return Math.max(0, Math.floor(24 * 3600 - (Date.now() - new Date(lastDaily).getTime()) / 1000));
}

export const LEVEL_NAMES = [
  { min: 0,         name: "Bronze",   color: "#cd7f32" },
  { min: 5000,      name: "Silver",   color: "#c0c0c0" },
  { min: 25000,     name: "Gold",     color: "#fbbf24" },
  { min: 100000,    name: "Platinum", color: "#67e8f9" },
  { min: 1000000,   name: "Diamond",  color: "#60a5fa" },
  { min: 10000000,  name: "Master",   color: "#c084fc" },
];

export function getLevel(totalCoins) {
  let lvl = LEVEL_NAMES[0];
  for (const l of LEVEL_NAMES) { if (totalCoins >= l.min) lvl = l; }
  return lvl;
}

export function getNextLevelThreshold(totalCoins) {
  for (const l of LEVEL_NAMES) {
    if (totalCoins < l.min) return l.min;
  }
  return LEVEL_NAMES[LEVEL_NAMES.length - 1].min;
}

// Check if daily quests need reset (new day)
export function shouldResetQuests(lastQuestReset) {
  if (!lastQuestReset) return true;
  const last = new Date(lastQuestReset);
  const now = new Date();
  return last.toDateString() !== now.toDateString();
}

// Update quest progress
export function updateQuestProgress(quests, type, amount) {
  return quests.map(q => {
    if (q.claimed || q.type !== type) return q;
    const newProgress = Math.min(q.target, q.progress + amount);
    return { ...q, progress: newProgress };
  });
}

// Check boost active
export function isBoostActive(boost) {
  return boost?.active && Date.now() < boost.endsAt;
}

export function getBoostMultiplier(boost) {
  return isBoostActive(boost) ? (boost.multiplier ?? 2) : 1;
}
