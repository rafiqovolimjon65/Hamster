import { formatNumber } from "../utils/gameLogic";
import { useGame } from "../context/GameContext";

export default function Friends() {
  const { state } = useGame();

  const handleInvite = () => {
    const text = encodeURIComponent("🐹 Join me in Hamster Kombat! Tap to earn coins!");
    const url = encodeURIComponent(window.location.origin);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20">
      <div className="px-4 pt-5">
        <h1 className="text-2xl font-bold mb-1">Invite friends!</h1>
        <p className="text-gray-400 text-sm mb-5">You and your friend will receive bonuses</p>

        {/* Bonus cards */}
        <div className="space-y-2 mb-6">
          <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl">🎁</div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">Invite a friend</div>
              <div className="text-gray-400 text-xs">For you and your friend</div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-yellow-400 text-sm">🪙</span>
                <span className="text-yellow-400 font-bold text-sm">+5,000</span>
              </div>
              <div className="text-gray-400 text-xs">each</div>
            </div>
          </div>

          <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl">💎</div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">Invite with Telegram Premium</div>
              <div className="text-gray-400 text-xs">For you and your friend</div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-yellow-400 text-sm">🪙</span>
                <span className="text-yellow-400 font-bold text-sm">+25,000</span>
              </div>
              <div className="text-gray-400 text-xs">each</div>
            </div>
          </div>
        </div>

        {/* Friends list */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold">Your friends (0)</h2>
          <button className="text-yellow-400 text-sm">Refresh</button>
        </div>

        <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-8 text-center mb-6">
          <div className="text-5xl mb-3">👥</div>
          <div className="text-gray-400 text-sm">No friends yet</div>
          <div className="text-gray-500 text-xs mt-1">Invite friends to earn bonuses together</div>
        </div>

        {/* Invite button */}
        <button
          onClick={handleInvite}
          className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black font-bold py-4 rounded-2xl transition-all text-base"
        >
          Invite a friend
        </button>
        <button className="w-full mt-2 bg-[#1a1a30] border border-white/10 text-white font-semibold py-3.5 rounded-2xl transition-colors text-sm hover:bg-[#2a2a45]">
          Copy invite link
        </button>
      </div>
    </div>
  );
}
