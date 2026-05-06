import { useGame } from "../context/GameContext";
import { formatNumber } from "../utils/gameLogic";

export default function Airdrop() {
  const { state } = useGame();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20">
      <div className="px-4 pt-5">
        <h1 className="text-2xl font-bold mb-1">Airdrop</h1>
        <p className="text-gray-400 text-sm mb-6">Your tokens will be distributed here</p>

        {/* Token info */}
        <div className="bg-[#1a1a30] border border-yellow-500/20 rounded-2xl p-5 mb-4 text-center">
          <div className="text-6xl mb-3">🪂</div>
          <div className="text-white text-xl font-bold mb-1">HMSTR Token</div>
          <div className="text-gray-400 text-sm mb-4">Hamster Kombat official token</div>
          <div className="bg-[#0f0f1a] rounded-xl p-3">
            <div className="text-gray-400 text-xs mb-1">Your balance</div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-2xl">🪙</span>
              <span className="text-yellow-400 text-2xl font-bold">{formatNumber(state.coins)}</span>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-2 mb-6">
          {[
            { icon: "✅", label: "Connect TON wallet",     done: false },
            { icon: "✅", label: "Complete KYC",           done: false },
            { icon: "✅", label: "Reach Gold level",       done: state.totalCoins >= 25000 },
            { icon: "✅", label: "Invite 3 friends",       done: false },
          ].map((step, i) => (
            <div key={i} className={`flex items-center gap-3 bg-[#1a1a30] border rounded-xl p-3.5 ${step.done ? "border-green-500/30" : "border-white/5"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step.done ? "bg-green-500 text-white" : "bg-[#2a2a45] text-gray-400"}`}>
                {step.done ? "✓" : i + 1}
              </div>
              <span className={`text-sm font-medium ${step.done ? "text-green-400" : "text-gray-300"}`}>{step.label}</span>
            </div>
          ))}
        </div>

        <button className="w-full bg-[#2a2a50] border border-white/10 text-gray-400 font-bold py-4 rounded-2xl text-base cursor-not-allowed">
          Coming Soon
        </button>
      </div>
    </div>
  );
}
