import { useState } from "react";
import { useGame } from "../context/GameContext";
import { formatNumber } from "../utils/gameLogic";
import { LEADERBOARD_MOCK } from "../utils/storage";

const TABS = ["Daily", "Missions", "Leaderboard"];

export default function Quests() {
  const [tab, setTab] = useState("Daily");
  const { state, claimQuest, claimMission } = useGame();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20">
      <div className="px-4 pt-5 pb-2">
        <h1 className="text-2xl font-bold mb-1">Quests</h1>
        <p className="text-gray-400 text-sm mb-4">Complete tasks to earn coins & gems</p>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#1a1a30] rounded-2xl p-1 mb-5">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                tab === t ? "bg-[#2a2a50] text-white" : "text-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Daily"       && <DailyTab quests={state.dailyQuests} onClaim={claimQuest} />}
        {tab === "Missions"    && <MissionsTab missions={state.missions} state={state} onClaim={claimMission} />}
        {tab === "Leaderboard" && <LeaderboardTab totalCoins={state.totalCoins} />}
      </div>
    </div>
  );
}

function DailyTab({ quests, onClaim }) {
  return (
    <div className="space-y-3">
      {quests.map(q => {
        const pct = Math.min(100, (q.progress / q.target) * 100);
        const complete = q.progress >= q.target;
        return (
          <div key={q.id} className={`bg-[#1a1a30] border rounded-2xl p-4 ${q.claimed ? "border-green-500/20 opacity-60" : "border-white/5"}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex-1">
                <div className="text-white font-semibold text-sm">{q.label}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-yellow-400 text-xs">🪙 +{formatNumber(q.reward.coins)}</span>
                  <span className="text-blue-400 text-xs">💎 +{q.reward.gems}</span>
                </div>
              </div>
              {q.claimed ? (
                <span className="text-green-400 text-sm font-bold">✅ Done</span>
              ) : complete ? (
                <button
                  onClick={() => onClaim(q.id)}
                  className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all"
                >
                  Claim
                </button>
              ) : (
                <span className="text-gray-400 text-xs font-mono">
                  {formatNumber(q.progress)}/{formatNumber(q.target)}
                </span>
              )}
            </div>
            {/* Progress bar */}
            {!q.claimed && (
              <div className="w-full h-1.5 bg-[#0f0f1a] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    background: complete ? "linear-gradient(90deg,#22c55e,#16a34a)" : "linear-gradient(90deg,#fbbf24,#f97316)",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function MissionsTab({ missions, state, onClaim }) {
  return (
    <div className="space-y-3">
      {missions.map(m => {
        const complete = isMissionComplete(m, state);
        return (
          <div key={m.id} className={`bg-[#1a1a30] border rounded-2xl p-4 ${m.done ? "border-green-500/20 opacity-60" : complete ? "border-yellow-500/30" : "border-white/5"}`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="text-white font-semibold text-sm">{m.label}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-yellow-400 text-xs">🪙 +{formatNumber(m.reward.coins)}</span>
                  <span className="text-blue-400 text-xs">💎 +{m.reward.gems}</span>
                </div>
              </div>
              {m.done ? (
                <span className="text-green-400 text-sm font-bold">✅ Done</span>
              ) : complete ? (
                <button
                  onClick={() => onClaim(m.id)}
                  className="bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all"
                >
                  Claim
                </button>
              ) : (
                <span className="text-gray-500 text-xs">🔒</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LeaderboardTab({ totalCoins }) {
  const board = LEADERBOARD_MOCK.map(e =>
    e.isMe ? { ...e, coins: Math.floor(totalCoins) } : e
  ).sort((a, b) => b.coins - a.coins).map((e, i) => ({ ...e, rank: i + 1 }));

  const LEVEL_COLORS = {
    Master: "text-purple-400", Diamond: "text-blue-400",
    Platinum: "text-cyan-300", Gold: "text-yellow-400",
    Silver: "text-gray-300",   Bronze: "text-amber-600",
  };

  return (
    <div className="space-y-2">
      {board.map(entry => (
        <div
          key={entry.rank}
          className={`flex items-center gap-3 rounded-2xl px-4 py-3 border ${
            entry.isMe
              ? "bg-yellow-500/10 border-yellow-500/30"
              : "bg-[#1a1a30] border-white/5"
          }`}
        >
          <div className={`w-7 text-center font-bold text-sm ${
            entry.rank === 1 ? "text-yellow-400" :
            entry.rank === 2 ? "text-gray-300" :
            entry.rank === 3 ? "text-amber-600" : "text-gray-500"
          }`}>
            {entry.rank <= 3 ? ["🥇","🥈","🥉"][entry.rank-1] : `#${entry.rank}`}
          </div>
          <div className="flex-1 min-w-0">
            <div className={`font-semibold text-sm ${entry.isMe ? "text-yellow-300" : "text-white"}`}>
              {entry.name} {entry.isMe && "(You)"}
            </div>
            <div className={`text-xs ${LEVEL_COLORS[entry.level] ?? "text-gray-400"}`}>{entry.level}</div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400 text-xs">🪙</span>
            <span className="text-white text-sm font-bold">{formatNumber(entry.coins)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function isMissionComplete(mission, state) {
  if (mission.type === "totalCoins") return state.totalCoins >= mission.target;
  if (mission.type === "totalTaps")  return (state.totalTaps ?? 0) >= mission.target;
  if (mission.type === "mineLevel")  return (state.totalUpgradesBought ?? 0) >= mission.target;
  return false;
}
