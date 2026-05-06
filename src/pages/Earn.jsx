import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { canClaimDaily, getDailyReward, secondsUntilDaily, formatCountdown, formatNumber } from "../utils/gameLogic";

const DAILY_TASKS = [
  { id: "d1",  label: "Day 1",  reward: 500,      gems: 1,  icon: "🪙" },
  { id: "d2",  label: "Day 2",  reward: 1000,     gems: 2,  icon: "🪙" },
  { id: "d3",  label: "Day 3",  reward: 2500,     gems: 3,  icon: "🪙" },
  { id: "d4",  label: "Day 4",  reward: 5000,     gems: 5,  icon: "🪙" },
  { id: "d5",  label: "Day 5",  reward: 15000,    gems: 8,  icon: "🪙" },
  { id: "d6",  label: "Day 6",  reward: 25000,    gems: 10, icon: "🪙" },
  { id: "d7",  label: "Day 7",  reward: 100000,   gems: 15, icon: "💎" },
  { id: "d8",  label: "Day 8",  reward: 500000,   gems: 20, icon: "💎" },
  { id: "d9",  label: "Day 9",  reward: 1000000,  gems: 30, icon: "💎" },
  { id: "d10", label: "Day 10", reward: 5000000,  gems: 50, icon: "💎" },
];

const TASKS = [
  { id: "t1", label: "Subscribe to Hamster Kombat YouTube", reward: 5000,  gems: 5,  icon: "▶️" },
  { id: "t2", label: "Follow on Twitter / X",               reward: 5000,  gems: 5,  icon: "🐦" },
  { id: "t3", label: "Join Telegram channel",               reward: 5000,  gems: 5,  icon: "✈️" },
  { id: "t4", label: "Invite 3 friends",                    reward: 25000, gems: 15, icon: "👥" },
];

export default function Earn() {
  const { state, claimDaily } = useGame();
  const [countdown, setCountdown] = useState(secondsUntilDaily(state.lastDaily));
  const [claimed, setClaimed] = useState(false);
  const claimable = canClaimDaily(state.lastDaily);

  useEffect(() => {
    const t = setInterval(() => setCountdown(secondsUntilDaily(state.lastDaily)), 1000);
    return () => clearInterval(t);
  }, [state.lastDaily]);

  const handleClaim = () => {
    if (!claimable) return;
    claimDaily();
    setClaimed(true);
    setTimeout(() => setClaimed(false), 2000);
  };

  const todayReward = DAILY_TASKS[Math.min(state.dailyStreak, DAILY_TASKS.length - 1)];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20">
      <div className="px-4 pt-5">
        {/* Gems balance */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold leading-tight">Earn more coins</h1>
            <p className="text-gray-400 text-sm">Complete tasks for coins & gems</p>
          </div>
          <div className="bg-[#1a1a30] border border-blue-500/30 rounded-2xl px-4 py-2 flex items-center gap-2">
            <span className="text-xl">💎</span>
            <span className="text-blue-400 font-bold text-lg">{state.gems ?? 0}</span>
          </div>
        </div>

        {/* Daily reward section */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-semibold">Daily reward</h2>
            {!claimable && (
              <span className="text-gray-400 text-xs font-mono bg-[#1a1a30] px-2 py-1 rounded-lg">{formatCountdown(countdown)}</span>
            )}
          </div>

          <div className="grid grid-cols-5 gap-1.5 mb-3">
            {DAILY_TASKS.map((task, i) => {
              const done = state.dailyStreak > i;
              const isToday = state.dailyStreak === i && claimable;
              return (
                <div
                  key={task.id}
                  className={`rounded-xl p-2 text-center border transition-all ${
                    done    ? "bg-yellow-500/15 border-yellow-500/40" :
                    isToday ? "bg-[#2a2a50] border-yellow-400/60" :
                              "bg-[#1a1a30] border-white/5"
                  }`}
                >
                  <div className="text-base mb-0.5">{done ? "✅" : isToday ? "🎁" : "🔒"}</div>
                  <div className="text-[9px] text-gray-400">{task.label}</div>
                  <div className="text-[9px] text-yellow-400 font-bold">{formatNumber(task.reward)}</div>
                  {task.gems > 0 && <div className="text-[9px] text-blue-400">+{task.gems}💎</div>}
                </div>
              );
            })}
          </div>

          {claimable ? (
            claimed ? (
              <div className="w-full bg-green-500/20 border border-green-500/30 text-green-400 font-bold py-3.5 rounded-2xl text-center">
                ✅ Claimed! Come back tomorrow
              </div>
            ) : (
              <button
                onClick={handleClaim}
                className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold py-3.5 rounded-2xl transition-all"
              >
                Claim — 🪙 {formatNumber(getDailyReward(state.dailyStreak + 1))}
                {todayReward?.gems > 0 && ` + 💎 ${todayReward.gems}`}
              </button>
            )
          ) : (
            <div className="w-full bg-[#1a1a30] border border-white/5 text-gray-400 font-semibold py-3.5 rounded-2xl text-center text-sm">
              Come back tomorrow
            </div>
          )}
        </div>

        {/* Tasks */}
        <h2 className="text-white font-semibold mb-3">Tasks list</h2>
        <div className="space-y-2">
          {TASKS.map(task => (
            <div key={task.id} className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl shrink-0">
                {task.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-semibold leading-tight">{task.label}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-yellow-400 text-xs">🪙 +{formatNumber(task.reward)}</span>
                  <span className="text-blue-400 text-xs">💎 +{task.gems}</span>
                </div>
              </div>
              <button className="shrink-0 bg-[#2a2a50] hover:bg-[#3a3a60] border border-white/10 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors">
                Go
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
