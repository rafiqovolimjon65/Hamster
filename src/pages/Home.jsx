import { useState, useCallback, useRef } from "react";
import { useGame } from "../context/GameContext";
import TopBar from "../components/TopBar";
import { isBoostActive, getBoostMultiplier } from "../utils/gameLogic";
import hamsterImg from "../assets/image 2.png";

export default function Home() {
  const { state, tap, activateBoost, watchAdBoost } = useGame();
  const [clicks, setClicks] = useState([]);
  const [tapping, setTapping] = useState(false);
  const [showBoostMenu, setShowBoostMenu] = useState(false);
  const idRef = useRef(0);

  const handleTap = useCallback((e) => {
    if (state.energy < 1) return;
    
    // Single tap only — ignore multi-touch
    tap();

    const rect = e.currentTarget.getBoundingClientRect();
    const boostMult = getBoostMultiplier(state.boost);
    const earned = state.coinsPerTap * boostMult;

    // Get first touch point only
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const id = ++idRef.current;
    setClicks(c => [...c, { id, x, y, earned }]);
    setTimeout(() => setClicks(c => c.filter(cl => cl.id !== id)), 700);
  }, [state.energy, state.coinsPerTap, state.boost, tap]);

  const noEnergy = state.energy < 1;
  const energyPct = Math.min(100, (state.energy / state.maxEnergy) * 100);
  const boostOn = isBoostActive(state.boost);
  const boostSecsLeft = boostOn ? Math.ceil((state.boost.endsAt - Date.now()) / 1000) : 0;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20 select-none">
      <TopBar />

      {/* Boost active banner */}
      {boostOn && (
        <div className="mx-4 mb-1 bg-yellow-500/15 border border-yellow-500/40 rounded-xl px-3 py-2 flex items-center justify-between">
          <span className="text-yellow-400 text-sm font-bold">⚡ x{state.boost.multiplier} Boost active!</span>
          <span className="text-yellow-300 text-sm font-mono">{boostSecsLeft}s</span>
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-between px-4 py-2">
        {/* Hamster tap area */}
        <div
          className="relative mt-2"
          onTouchStart={(e) => { e.preventDefault(); setTapping(true); handleTap(e); }}
          onTouchEnd={() => setTapping(false)}
          onMouseDown={(e) => { setTapping(true); handleTap(e); }}
          onMouseUp={() => setTapping(false)}
          onMouseLeave={() => setTapping(false)}
        >
          {/* Glow ring */}
          <div
            className="w-64 h-64 rounded-full flex items-center justify-center"
            style={{
              background: boostOn
                ? "radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
            }}
          >
            <div
              className={`w-60 h-60 rounded-full flex items-center justify-center cursor-pointer overflow-hidden transition-transform duration-75
                ${tapping && !noEnergy ? "scale-90" : "scale-100"}
                ${noEnergy ? "opacity-50" : ""}
              `}
              style={{
                background: "radial-gradient(circle at 40% 35%, #5b3fa0, #2d1b69 60%, #1a0f3d)",
                boxShadow: boostOn
                  ? "0 0 50px rgba(251,191,36,0.5), 0 0 100px rgba(251,191,36,0.2)"
                  : noEnergy ? "none" : "0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2)",
              }}
            >
              {hamsterImg ? (
                <img src={hamsterImg} alt="Hamster" className="w-48 h-48 object-contain pointer-events-none" />
              ) : (
                <span className="text-[110px] leading-none pointer-events-none">🐹</span>
              )}
            </div>
          </div>

          {/* Floating +coins */}
          {clicks.map(cl => (
            <div
              key={cl.id}
              className={`absolute pointer-events-none font-bold text-xl drop-shadow-lg float-anim ${boostOn ? "text-yellow-300" : "text-white"}`}
              style={{ left: cl.x, top: cl.y, zIndex: 10 }}
            >
              +{Math.floor(cl.earned)}
            </div>
          ))}
        </div>

        {/* Energy + Boost row */}
        <div className="w-full max-w-sm mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="text-yellow-400 text-lg">⚡</span>
              <span className="text-white font-semibold text-sm">
                {Math.floor(state.energy)} / {state.maxEnergy}
              </span>
            </div>
            <button
              onClick={() => setShowBoostMenu(v => !v)}
              className={`text-xs font-bold px-4 py-1.5 rounded-full border transition-colors ${
                boostOn
                  ? "bg-yellow-500/20 border-yellow-400/60 text-yellow-300"
                  : "bg-[#1e1e35] border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              }`}
            >
              {boostOn ? `⚡ ${boostSecsLeft}s` : "Boost"}
            </button>
          </div>

          {/* Energy bar */}
          <div className="w-full h-3 bg-[#1e1e35] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${energyPct}%`,
                background: energyPct > 50
                  ? "linear-gradient(90deg,#fbbf24,#f59e0b)"
                  : energyPct > 20
                  ? "linear-gradient(90deg,#f97316,#ef4444)"
                  : "linear-gradient(90deg,#ef4444,#dc2626)",
              }}
            />
          </div>
          {noEnergy && (
            <p className="text-red-400 text-xs text-center mt-1.5 animate-pulse">Energy regenerating...</p>
          )}
        </div>
      </div>

      {/* Boost menu modal */}
      {showBoostMenu && (
        <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-50" onClick={() => setShowBoostMenu(false)}>
          <div className="bg-[#16162a] border border-white/10 rounded-t-3xl p-6 w-full max-w-md slide-up" onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-gray-600 rounded-full mx-auto mb-5" />
            <h3 className="text-white text-lg font-bold mb-4 text-center">⚡ Boosts</h3>

            <div className="space-y-3 mb-4">
              {/* Watch ad boost */}
              <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl">📺</div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">Watch Ad</div>
                  <div className="text-gray-400 text-xs">x2 coins for 30 seconds</div>
                </div>
                <button
                  onClick={() => { watchAdBoost(); setShowBoostMenu(false); }}
                  className="bg-green-500 hover:bg-green-400 active:scale-95 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all"
                >
                  Free
                </button>
              </div>

              {/* Gem boost x2 */}
              <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl">💎</div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">x2 Boost</div>
                  <div className="text-gray-400 text-xs">Double coins for 10 seconds</div>
                </div>
                <button
                  onClick={() => { activateBoost(10, 2, 5); setShowBoostMenu(false); }}
                  disabled={(state.gems ?? 0) < 5}
                  className={`font-bold px-4 py-2 rounded-xl text-sm transition-all ${
                    (state.gems ?? 0) >= 5
                      ? "bg-blue-500 hover:bg-blue-400 active:scale-95 text-white"
                      : "bg-gray-700 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  💎 5
                </button>
              </div>

              {/* Gem boost x5 */}
              <div className="bg-[#1a1a30] border border-white/5 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl">🚀</div>
                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">x5 Mega Boost</div>
                  <div className="text-gray-400 text-xs">5x coins for 10 seconds</div>
                </div>
                <button
                  onClick={() => { activateBoost(10, 5, 15); setShowBoostMenu(false); }}
                  disabled={(state.gems ?? 0) < 15}
                  className={`font-bold px-4 py-2 rounded-xl text-sm transition-all ${
                    (state.gems ?? 0) >= 15
                      ? "bg-purple-500 hover:bg-purple-400 active:scale-95 text-white"
                      : "bg-gray-700 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  💎 15
                </button>
              </div>
            </div>

            <div className="text-center text-gray-400 text-xs">
              Your gems: <span className="text-blue-400 font-bold">💎 {state.gems ?? 0}</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes floatUp {
          0%   { opacity:1; transform:translate(-50%,-50%) scale(1.2); }
          100% { opacity:0; transform:translate(-50%,-160%) scale(0.8); }
        }
        .float-anim { animation: floatUp 0.65s ease-out forwards; }
        @keyframes slideUp {
          from { transform:translateY(20px); opacity:0; }
          to   { transform:translateY(0);    opacity:1; }
        }
        .slide-up { animation: slideUp 0.3s ease; }
      `}</style>
    </div>
  );
}
