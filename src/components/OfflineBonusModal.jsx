import { useGame } from "../context/GameContext";
import { formatNumber } from "../utils/gameLogic";

export default function OfflineBonusModal() {
  const { offlineBonus, dismissOfflineBonus } = useGame();
  if (!offlineBonus) return null;

  const hours = Math.floor(offlineBonus.seconds / 3600);
  const mins = Math.floor((offlineBonus.seconds % 3600) / 60);

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 px-4">
      <div className="bg-[#16162a] border border-yellow-500/20 rounded-3xl p-7 max-w-sm w-full text-center fade-in">
        <div className="text-6xl mb-4">💤</div>
        <h2 className="text-white text-xl font-bold mb-1">Welcome Back!</h2>
        <p className="text-gray-400 text-sm mb-1">
          You were away for {hours}h {mins}m
        </p>
        {offlineBonus.capped && (
          <p className="text-yellow-500 text-xs mb-3">⚠️ Capped at 3 hours max</p>
        )}
        <div className="bg-[#0f0f1a] rounded-2xl p-4 my-5">
          <div className="text-gray-400 text-xs mb-1">Offline earnings</div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl">🪙</span>
            <span className="text-yellow-400 text-3xl font-bold">+{formatNumber(offlineBonus.coins)}</span>
          </div>
        </div>
        <button
          onClick={dismissOfflineBonus}
          className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold py-3.5 rounded-2xl transition-all text-base"
        >
          Collect & Continue
        </button>
      </div>
    </div>
  );
}
