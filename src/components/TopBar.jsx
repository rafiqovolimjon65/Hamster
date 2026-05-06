import { useGame } from "../context/GameContext";
import { formatNumber } from "../utils/gameLogic";

export default function TopBar() {
  const { state } = useGame();

  // Level thresholds — compatible with all browsers
  const LEVELS = [0, 5000, 25000, 100000, 1_000_000, 10_000_000];
  let currentLevelIdx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (state.totalCoins >= LEVELS[i]) currentLevelIdx = i;
  }
  const prevThreshold = LEVELS[currentLevelIdx] ?? 0;
  const nextThreshold = LEVELS[currentLevelIdx + 1] ?? prevThreshold;
  const progressPct = nextThreshold > prevThreshold
    ? Math.min(100, ((state.totalCoins - prevThreshold) / (nextThreshold - prevThreshold)) * 100)
    : 100;

  return (
    <div className="w-full px-4 pt-4 pb-0">
      {/* Profile row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xl shrink-0">
            🐹
          </div>
          <div>
            <div className="text-white text-sm font-bold leading-tight">Nick Jay</div>
            <div className="text-orange-400 text-xs font-medium">{state.levelName}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-[#1c1c2e] border border-white/10 rounded-full px-3 py-1.5">
          <span className="text-yellow-400 text-sm">◈</span>
          <span className="text-white text-xs font-semibold">{state.exchange}</span>
        </div>
      </div>

      {/* Stat boxes — matches screenshot exactly */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <StatBox label="Earn per tap"      value={`+${state.coinsPerTap}`} />
        <StatBox label="Coins to level up" value={formatNumber(Math.max(0, nextThreshold - state.totalCoins))} />
        <StatBox label="Profit per hour"   value={`+${formatNumber(state.coinsPerHour ?? 0)}`} accent />
      </div>

      {/* Big balance */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="text-3xl leading-none">🪙</span>
        <span className="text-white text-4xl font-bold tracking-tight leading-none">
          {formatNumber(state.coins)}
        </span>
      </div>

      {/* Level progress bar */}
      <div className="flex items-center gap-2 pb-2">
        <span className="text-gray-400 text-xs shrink-0">{state.levelName}</span>
        <div className="flex-1 h-1.5 bg-[#2a2a45] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progressPct}%`,
              background: "linear-gradient(90deg, #f97316, #fbbf24)",
            }}
          />
        </div>
        <span className="text-gray-400 text-xs shrink-0">Level {currentLevelIdx + 1}</span>
      </div>
    </div>
  );
}

function StatBox({ label, value, accent }) {
  return (
    <div className="bg-[#1c1c2e] border border-white/5 rounded-2xl px-3 py-3">
      <div className="text-gray-400 text-[11px] leading-none mb-2">{label}</div>
      <div className={`flex items-center gap-1.5 text-sm font-bold ${accent ? "text-green-400" : "text-white"}`}>
        <span className="text-base leading-none">🪙</span>
        <span>{value}</span>
      </div>
    </div>
  );
}
