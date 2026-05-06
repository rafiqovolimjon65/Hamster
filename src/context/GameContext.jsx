import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { loadState, saveState, DAILY_QUESTS_TEMPLATE, getTodayComboIds } from "../utils/storage";
import {
  recalcStats, calcOfflineEarnings, getUpgradeCost, getMineCost,
  getDailyReward, canClaimDaily, getLevel,
  shouldResetQuests, updateQuestProgress, isBoostActive, getBoostMultiplier,
} from "../utils/gameLogic";
import { sound } from "../utils/sound";

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = loadState();
    const stats = recalcStats(saved.upgrades, saved.mineCards);
    const lvl = getLevel(saved.totalCoins);
    // Reset daily quests if new day
    let dailyQuests = saved.dailyQuests;
    if (shouldResetQuests(saved.lastQuestReset)) {
      dailyQuests = DAILY_QUESTS_TEMPLATE.map(q => ({ ...q, progress: 0, claimed: false }));
    }
    return { ...saved, ...stats, levelName: lvl.name, levelColor: lvl.color, dailyQuests };
  });

  const [offlineBonus, setOfflineBonus] = useState(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Offline earnings on mount
  useEffect(() => {
    const saved = loadState();
    const { offlineCoins, offlineSeconds, capped } = calcOfflineEarnings(saved.lastSeen, saved.coinsPerSecond);
    if (offlineCoins > 0) {
      setState(s => ({ ...s, coins: s.coins + offlineCoins, totalCoins: s.totalCoins + offlineCoins, sessionStart: Date.now() }));
      setOfflineBonus({ coins: offlineCoins, seconds: offlineSeconds, capped });
    }
  }, []);

  // Auto-save every 3s
  useEffect(() => {
    const t = setInterval(() => saveState(stateRef.current), 3000);
    return () => clearInterval(t);
  }, []);

  // Save on unload
  useEffect(() => {
    const handler = () => saveState({ ...stateRef.current, lastSeen: Date.now() });
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, []);

  // Passive income + energy regen + boost expiry check every second
  useEffect(() => {
    const t = setInterval(() => {
      setState(s => {
        const newEnergy = Math.min(s.maxEnergy, s.energy + s.energyRegenRate);
        const earned = s.coinsPerSecond ?? 0;
        const newCoins = s.coins + earned;
        const newTotal = s.totalCoins + earned;
        const lvl = getLevel(newTotal);
        // expire boost
        const boost = s.boost?.active && Date.now() >= s.boost.endsAt
          ? { ...s.boost, active: false }
          : s.boost;
        // update passive quest progress
        const dailyQuests = updateQuestProgress(s.dailyQuests, "passive", earned > 0 ? 1 : 0);
        return { ...s, energy: newEnergy, coins: newCoins, totalCoins: newTotal, levelName: lvl.name, levelColor: lvl.color, boost, dailyQuests };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const tap = useCallback(() => {
    setState(s => {
      if (s.energy < 1) return s;
      const boostMult = getBoostMultiplier(s.boost);
      const earned = s.coinsPerTap * boostMult;
      const newTotal = s.totalCoins + earned;
      const newTaps = (s.totalTaps ?? 0) + 1;
      const lvl = getLevel(newTotal);
      // update quests
      let dq = updateQuestProgress(s.dailyQuests, "taps", 1);
      dq = updateQuestProgress(dq, "earn", earned);
      // check missions
      const missions = checkMissions(s.missions, { totalCoins: newTotal, totalTaps: newTaps });
      sound.tap();
      return {
        ...s,
        coins: s.coins + earned,
        totalCoins: newTotal,
        energy: Math.max(0, s.energy - 1),
        totalTaps: newTaps,
        levelName: lvl.name,
        levelColor: lvl.color,
        dailyQuests: dq,
        missions,
      };
    });
  }, []);

  const buyUpgrade = useCallback((key) => {
    setState(s => {
      const upgrade = s.upgrades[key];
      const cost = getUpgradeCost(upgrade);
      if (s.coins < cost) { sound.error(); return s; }
      const newUpgrades = { ...s.upgrades, [key]: { ...upgrade, level: upgrade.level + 1 } };
      const stats = recalcStats(newUpgrades, s.mineCards);
      const newBought = (s.totalUpgradesBought ?? 0) + 1;
      let dq = updateQuestProgress(s.dailyQuests, "upgrade", 1);
      const missions = checkMissions(s.missions, { totalCoins: s.totalCoins, totalTaps: s.totalTaps ?? 0 });
      sound.buy();
      return { ...s, coins: s.coins - cost, upgrades: newUpgrades, ...stats, totalUpgradesBought: newBought, dailyQuests: dq, missions };
    });
  }, []);

  const buyMineCard = useCallback((category, cardId) => {
    setState(s => {
      const card = s.mineCards[category].find(c => c.id === cardId);
      if (!card) return s;
      const cost = getMineCost(card);
      if (s.coins < cost) { sound.error(); return s; }

      const newCards = s.mineCards[category].map(c =>
        c.id === cardId ? { ...c, level: c.level + 1 } : c
      );
      const newMineCards = { ...s.mineCards, [category]: newCards };
      const stats = recalcStats(s.upgrades, newMineCards);

      // Update daily combo — check if this card is one of today's combo cards
      const todayIds = getTodayComboIds();
      const today = new Date().toDateString();
      const prevCombo = s.dailyCombo ?? { purchasedIds: [], reward: 5_000_000, claimed: false, date: null };
      const isNewDay = prevCombo.date !== today;
      const basePurchased = isNewDay ? [] : (prevCombo.purchasedIds ?? []);
      const isComboCard = todayIds.includes(cardId);
      const alreadyAdded = basePurchased.includes(cardId);
      const newPurchased = isComboCard && !alreadyAdded
        ? [...basePurchased, cardId]
        : basePurchased;
      const allThreeDone = newPurchased.length >= 3 && todayIds.every(id => newPurchased.includes(id));
      let comboReward = 0;
      let newClaimed = prevCombo.claimed && !isNewDay;
      if (allThreeDone && !newClaimed) {
        comboReward = prevCombo.reward ?? 5_000_000;
        newClaimed = true;
        sound.reward();
      }
      const newCombo = { purchasedIds: newPurchased, reward: prevCombo.reward ?? 5_000_000, claimed: newClaimed, date: today };

      // Also count mine card purchase as "upgrade" for quest
      let dq = updateQuestProgress(s.dailyQuests, "upgrade", 1);
      const newBought = (s.totalUpgradesBought ?? 0) + 1;

      sound.buy();
      return {
        ...s,
        coins: s.coins - cost + comboReward,
        totalCoins: s.totalCoins + comboReward,
        mineCards: newMineCards,
        ...stats,
        dailyCombo: newCombo,
        dailyQuests: dq,
        totalUpgradesBought: newBought,
      };
    });
  }, []);

  const claimDaily = useCallback(() => {
    setState(s => {
      if (!canClaimDaily(s.lastDaily)) return s;
      const lastDate = s.lastDaily ? new Date(s.lastDaily) : null;
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = lastDate && lastDate.toDateString() === yesterday.toDateString();
      const newStreak = isConsecutive ? s.dailyStreak + 1 : 1;
      const reward = getDailyReward(newStreak);
      sound.reward();
      return {
        ...s,
        coins: s.coins + reward,
        totalCoins: s.totalCoins + reward,
        lastDaily: new Date().toISOString(),
        dailyStreak: newStreak,
      };
    });
  }, []);

  const claimQuest = useCallback((questId) => {
    setState(s => {
      const quest = s.dailyQuests.find(q => q.id === questId);
      if (!quest || quest.claimed || quest.progress < quest.target) return s;
      const newQuests = s.dailyQuests.map(q =>
        q.id === questId ? { ...q, claimed: true } : q
      );
      sound.reward();
      return {
        ...s,
        coins: s.coins + quest.reward.coins,
        totalCoins: s.totalCoins + quest.reward.coins,
        gems: (s.gems ?? 0) + quest.reward.gems,
        dailyQuests: newQuests,
        lastQuestReset: new Date().toISOString(),
      };
    });
  }, []);

  const claimMission = useCallback((missionId) => {
    setState(s => {
      const mission = s.missions.find(m => m.id === missionId);
      if (!mission || mission.done || !isMissionComplete(mission, s)) return s;
      const newMissions = s.missions.map(m =>
        m.id === missionId ? { ...m, done: true } : m
      );
      sound.reward();
      return {
        ...s,
        coins: s.coins + mission.reward.coins,
        totalCoins: s.totalCoins + mission.reward.coins,
        gems: (s.gems ?? 0) + mission.reward.gems,
        missions: newMissions,
      };
    });
  }, []);

  const activateBoost = useCallback((durationSec = 10, multiplier = 2, gemCost = 5) => {
    setState(s => {
      if ((s.gems ?? 0) < gemCost) { sound.error(); return s; }
      sound.boost();
      return {
        ...s,
        gems: s.gems - gemCost,
        boost: { active: true, multiplier, endsAt: Date.now() + durationSec * 1000 },
      };
    });
  }, []);

  const watchAdBoost = useCallback(() => {
    // Simulate watching an ad — give 30s x2 boost for free
    setState(s => {
      sound.boost();
      return {
        ...s,
        boost: { active: true, multiplier: 2, endsAt: Date.now() + 30 * 1000 },
      };
    });
  }, []);

  const dismissOfflineBonus = useCallback(() => setOfflineBonus(null), []);

  return (
    <GameContext.Provider value={{
      state, tap, buyUpgrade, buyMineCard,
      claimDaily, claimQuest, claimMission,
      activateBoost, watchAdBoost,
      offlineBonus, dismissOfflineBonus,
    }}>
      {children}
    </GameContext.Provider>
  );
}

// helpers
function isMissionComplete(mission, state) {
  if (mission.type === "totalCoins") return state.totalCoins >= mission.target;
  if (mission.type === "totalTaps")  return (state.totalTaps ?? 0) >= mission.target;
  if (mission.type === "mineLevel")  return (state.totalUpgradesBought ?? 0) >= mission.target;
  return false;
}

function checkMissions(missions, { totalCoins, totalTaps }) {
  return missions.map(m => {
    if (m.done) return m;
    return m; // missions are claimed manually
  });
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}
