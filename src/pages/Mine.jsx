import { useState, useEffect } from "react";
import { useGame } from "../context/GameContext";
import { getMineCost, formatNumber } from "../utils/gameLogic";
import { getTodayComboIds, findCardById } from "../utils/storage";

const CATEGORIES = [
  { key: "markets", label: "Markets" },
  { key: "prteam",  label: "PR&Team" },
  { key: "legal",   label: "Legal" },
  { key: "specials",label: "Specials" },
];

const COMBO_REWARD = 5_000_000;

export default function Mine() {
  const { state, buyMineCard } = useGame();
  const [activeTab, setActiveTab] = useState("markets");
  const [selected, setSelected] = useState(null);

  const cards = state.mineCards[activeTab] || [];
  const selectedCard = selected ? cards.find(c => c.id === selected) : null;

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  // Level-up thresholds
  const LEVELS = [0, 5000, 25000, 100000, 1_000_000, 10_000_000];
  let curIdx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (state.totalCoins >= LEVELS[i]) curIdx = i;
  }
  const nextThreshold = LEVELS[curIdx + 1] ?? LEVELS[LEVELS.length - 1];
  const coinsToLevelUp = Math.max(0, nextThreshold - state.totalCoins);

  // Daily combo logic
  const todayIds = getTodayComboIds();
  const today = new Date().toDateString();
  const combo = state.dailyCombo ?? { purchasedIds: [], claimed: false, date: null };
  const isNewDay = combo.date !== today;
  const purchasedToday = isNewDay ? [] : (combo.purchasedIds ?? []);
  const comboClaimed = !isNewDay && combo.claimed;

  // Highlight combo cards in the grid
  const isComboCard = (id) => todayIds.includes(id);
  const isPurchasedCombo = (id) => purchasedToday.includes(id);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0f0f1a] via-[#13132a] to-[#0f0f1a] text-white pb-20">

      {/* Header stats */}
      <div className="px-4 pt-4 pb-2">
        <div className="grid grid-cols-3 gap-2 mb-3">
          <MiniStat label="Earn per tap"      value={`+${state.coinsPerTap}`} />
          <MiniStat label="Coins to level up" value={formatNumber(coinsToLevelUp)} />
          <MiniStat label="Profit per hour"   value={`+${formatNumber(state.coinsPerHour || 0)}`} accent />
        </div>
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-3xl">🪙</span>
          <span className="text-white text-4xl font-bold">{formatNumber(state.coins)}</span>
        </div>
      </div>

      {/* Daily combo */}
      <div className="mx-4 mb-3">
        <div className={`border rounded-2xl p-3 ${comboClaimed ? "bg-yellow-500/10 border-yellow-500/30" : "bg-[#1a1a30] border-white/5"}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold text-sm">Daily combo</span>
            <div className="flex items-center gap-1.5">
              <span className="text-yellow-400 text-xs">🪙</span>
              <span className="text-yellow-400 text-xs font-bold">+{formatNumber(COMBO_REWARD)}</span>
              {comboClaimed ? (
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center ml-1">
                  <span className="text-white text-[10px]">✓</span>
                </div>
              ) : (
                <span className="text-gray-400 text-xs ml-1">{purchasedToday.length}/3</span>
              )}
            </div>
          </div>

          {comboClaimed ? (
            <div className="text-center py-2 text-green-400 text-sm font-semibold">
              ✅ Combo claimed! Come back tomorrow
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-2 mb-2">
                {todayIds.map((id, i) => {
                  const cardInfo = findCardById(id);
                  const done = purchasedToday.includes(id);
                  return (
                    <div
                      key={id}
                      className={`rounded-xl h-16 flex flex-col items-center justify-center border transition-all ${
                        done
                          ? "bg-yellow-500/20 border-yellow-500/50"
                          : "bg-[#0f0f1a] border-white/5"
                      }`}
                    >
                      {done ? (
                        <>
                          <span className="text-xl">{cardInfo?.icon ?? "🪙"}</span>
                          <span className="text-[9px] text-yellow-400 mt-0.5">✓</span>
                        </>
                      ) : (
                        <span className="text-gray-600 text-2xl">?</span>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-gray-500 text-[10px] text-center">
                Buy the 3 highlighted cards today to claim {formatNumber(COMBO_REWARD)} coins
              </p>
            </>
          )}
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-1 px-4 mb-3 overflow-x-auto">
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveTab(cat.key)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === cat.key
                ? "bg-[#2a2a50] text-white border border-white/10"
                : "text-gray-400"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-2 px-4">
        {cards.map(card => {
          const cost = getMineCost(card);
          const canAfford = state.coins >= cost;
          const isCombo = isComboCard(card.id);
          const isDoneCombo = isPurchasedCombo(card.id);

          return (
            <button
              key={card.id}
              onClick={() => setSelected(card.id)}
              className={`relative rounded-2xl p-3 text-left transition-all active:scale-95 border ${
                isDoneCombo
                  ? "bg-yellow-500/10 border-yellow-500/40"
                  : isCombo
                  ? "bg-[#1a1a30] border-yellow-500/50"
                  : "bg-[#1a1a30] border-white/5 hover:border-white/15"
              }`}
            >
              {/* Combo badge */}
              {isCombo && !isDoneCombo && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  COMBO
                </div>
              )}
              {isDoneCombo && (
                <div className="absolute top-2 right-2 bg-green-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  ✓
                </div>
              )}

              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#0f0f1a] flex items-center justify-center text-2xl shrink-0">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-xs font-semibold leading-tight truncate pr-6">{card.name}</div>
                  <div className="text-gray-400 text-[10px]">Profit per hour</div>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-2">
                <span className="text-yellow-400 text-[10px]">🪙</span>
                <span className="text-yellow-400 text-xs font-bold">+{formatNumber(card.level * card.baseIncome)}</span>
              </div>

              <div className="border-t border-white/5 pt-2 flex items-center justify-between">
                <span className="text-gray-400 text-[10px]">lvl {card.level}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400 text-[10px]">🪙</span>
                  <span className={`text-xs font-bold ${canAfford ? "text-white" : "text-gray-500"}`}>
                    {formatNumber(cost)}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Card detail modal */}
      {selectedCard && (
        <CardModal
          card={selectedCard}
          coins={state.coins}
          isCombo={isComboCard(selectedCard.id)}
          isDoneCombo={isPurchasedCombo(selectedCard.id)}
          onBuy={() => { buyMineCard(activeTab, selectedCard.id); setSelected(null); }}
          onClose={() => setSelected(null)}
        />
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .slide-up { animation: slideUp 0.28s ease; }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
        .fade-in { animation: fadeIn 0.22s ease; }
      `}</style>
    </div>
  );
}

function CardModal({ card, coins, isCombo, isDoneCombo, onBuy, onClose }) {
  const cost = getMineCost(card);
  const canAfford = coins >= cost;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div
        className="bg-[#16162a] border border-white/10 rounded-3xl p-6 w-full max-w-md overflow-y-auto max-h-[90vh] fade-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-gray-600 rounded-full mx-auto mb-5" />

        <div className="flex flex-col items-center text-center mb-5">
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-5xl mb-3 ${
            isDoneCombo ? "bg-yellow-500/20" : "bg-[#0f0f1a]"
          }`}>
            {card.icon}
          </div>
          <h3 className="text-white text-xl font-bold">{card.name}</h3>
          <p className="text-gray-400 text-sm mt-1">{card.desc}</p>

          {isCombo && !isDoneCombo && (
            <div className="mt-2 bg-yellow-500/15 border border-yellow-500/40 rounded-xl px-3 py-1.5">
              <span className="text-yellow-400 text-xs font-bold">⭐ Daily Combo card — buy to progress!</span>
            </div>
          )}
          {isDoneCombo && (
            <div className="mt-2 bg-green-500/15 border border-green-500/40 rounded-xl px-3 py-1.5">
              <span className="text-green-400 text-xs font-bold">✅ Combo card purchased today</span>
            </div>
          )}
        </div>

        <div className="bg-[#0f0f1a] rounded-2xl p-4 mb-5 flex justify-between items-center">
          <div className="text-center">
            <div className="text-gray-400 text-xs mb-1">Profit per hour</div>
            <div className="flex items-center gap-1 justify-center">
              <span className="text-yellow-400">🪙</span>
              <span className="text-yellow-400 font-bold">+{formatNumber((card.level + 1) * card.baseIncome)}</span>
            </div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="text-gray-400 text-xs mb-1">Level</div>
            <div className="text-white font-bold">{card.level} → {card.level + 1}</div>
          </div>
        </div>

        <button
          onClick={canAfford ? onBuy : undefined}
          className={`w-full py-4 rounded-2xl font-bold text-base transition-all ${
            canAfford
              ? "bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-black"
              : "bg-[#2a2a45] text-gray-500 cursor-not-allowed"
          }`}
        >
          {canAfford
            ? <span className="flex items-center justify-center gap-2">🪙 Go ahead — {formatNumber(cost)}</span>
            : <span>Not enough coins</span>
          }
        </button>
      </div>
    </div>
  );
}

function MiniStat({ label, value, accent }) {
  return (
    <div className="bg-[#1e1e35] border border-white/5 rounded-xl px-2 py-2 text-center">
      <div className="text-gray-400 text-[10px] leading-none mb-1">{label}</div>
      <div className={`flex items-center justify-center gap-1 text-xs font-bold ${accent ? "text-green-400" : "text-white"}`}>
        <span className="text-[11px]">🪙</span>
        <span>{value}</span>
      </div>
    </div>
  );
}
