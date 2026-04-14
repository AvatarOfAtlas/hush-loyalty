import React, { useState, useRef, useCallback, useEffect } from "react";
import { CreditCard, Star, Gift, Heart, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CARD_COLORS = [
  ["#1d4ed8", "#1e3a8a"],
  ["#7c3aed", "#4c1d95"],
  ["#059669", "#064e3b"],
  ["#e11d48", "#881337"],
  ["#d97706", "#78350f"],
  ["#0891b2", "#164e63"],
];

const CARD_HEIGHT = 260;
const PEEK_DEFAULT = 64;
const PEEK_MIN = 20;

function rubberBand(value, min, coefficient = 0.18) {
  if (value >= min) return value;
  const excess = min - value;
  return min - excess * coefficient;
}

export default function CardWallet({ cards, scrollRef, favorites, setFavorites, originalCards }) {
  const [peek, setPeek] = useState(PEEK_DEFAULT);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [cardList, setCardList] = useState(cards);

  const toggleFavorite = (originalIdx, e) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newSet = new Set(prev);
      newSet.has(originalIdx) ? newSet.delete(originalIdx) : newSet.add(originalIdx);
      return newSet;
    });
  };

  // All gesture state in refs so event listeners never need to be re-attached
  const gestureRef = useRef({
    startY: null,
    startPeek: PEEK_DEFAULT,
    active: false,
  });

  const PEEK_MAX = 120; // max fan-out peek

  const isAtBottom = () => {
    const el = scrollRef?.current;
    if (!el) return false;
    return el.scrollHeight - el.scrollTop - el.clientHeight < 8;
  };

  const isAtTop = () => {
    const el = scrollRef?.current;
    if (!el) return false;
    return el.scrollTop < 8;
  };

  const peekRef = useRef(PEEK_DEFAULT);

  const gestureStart = (clientY) => {
    gestureRef.current.startY = clientY;
    gestureRef.current.startPeek = peekRef.current;
    gestureRef.current.active = false;
    gestureRef.current.direction = null;
  };

  const gestureMove = (clientY, preventDefault) => {
    const g = gestureRef.current;
    if (g.startY === null) return;
    const dy = clientY - g.startY;

    if (!g.active) {
      // Drag UP at the bottom → stack (decrease peek)
      if (dy < -8 && isAtBottom()) {
        g.active = true;
        g.direction = "stack";
        g.startPeek = peekRef.current;
        g.startY = clientY;
      }
      // Drag DOWN at the top → fan (increase peek)
      else if (dy > 8 && isAtTop()) {
        g.active = true;
        g.direction = "fan";
        g.startPeek = peekRef.current;
        g.startY = clientY;
      } else {
        return;
      }
    }

    preventDefault();
    const delta = (clientY - g.startY) / 3;
    let newPeek;
    if (g.direction === "stack") {
      // drag up = smaller peek, with rubber band floor
      newPeek = rubberBand(g.startPeek + delta, PEEK_MIN);
      newPeek = Math.min(newPeek, PEEK_DEFAULT);
    } else {
      // drag down = larger peek, with rubber band ceiling
      newPeek = g.startPeek + delta;
      if (newPeek > PEEK_MAX) newPeek = PEEK_MAX + (newPeek - PEEK_MAX) * 0.18;
      newPeek = Math.max(newPeek, PEEK_DEFAULT);
    }
    peekRef.current = newPeek;
    setPeek(newPeek);
  };

  const gestureEnd = () => {
    const g = gestureRef.current;
    g.startY = null;
    if (g.active) {
      g.active = false;
      g.direction = null;
      peekRef.current = PEEK_DEFAULT;
      setPeek(PEEK_DEFAULT);
    }
  };

  useEffect(() => {
    const el = scrollRef?.current;
    if (!el) return;

    const onTouchStart = (e) => gestureStart(e.touches[0].clientY);
    const onTouchMove = (e) => gestureMove(e.touches[0].clientY, () => e.preventDefault());
    const onTouchEnd = () => gestureEnd();

    const onMouseDown = (e) => gestureStart(e.clientY);
    const onMouseMove = (e) => gestureMove(e.clientY, () => e.preventDefault());
    const onMouseUp = () => gestureEnd();

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [scrollRef]); // only run once

  const handleCardTap = (i) => {
    if (gestureRef.current.active) return;
    setExpandedIdx(expandedIdx === i ? null : i);
  };

  const deleteCard = (i, e) => {
    e.stopPropagation();
    setCardList(cardList.filter((_, idx) => idx !== i));
    setExpandedIdx(null);
  };

  const getCardY = (i) => {
    if (expandedIdx === null) return i * peek;
    if (i === expandedIdx) return i * peek;
    if (i < expandedIdx) return i * peek - 130;
    return i * peek + 130;
  };

  const getCardZ = (i) => (expandedIdx === i ? 50 : i);
  const getCardScale = (i) => (expandedIdx === null || expandedIdx === i ? 1 : 0.93);
  const getCardOpacity = (i) => 1;

  const totalHeight = CARD_HEIGHT + (cardList.length - 1) * PEEK_DEFAULT + 80;

  return (
    <div
      className="relative w-full select-none"
      style={{ height: totalHeight }}
    >
      {cardList.map(({ card, originalIdx }, i) => {
        const [c1, c2] = CARD_COLORS[originalIdx % CARD_COLORS.length];
        const progress = Math.round((card.stamps / card.total) * 100);
        const isExpanded = expandedIdx === i;
        const isFavorited = favorites.has(originalIdx);

        return (
          <motion.div
            key={i}
            className="absolute left-0 right-0 cursor-pointer"
            style={{ zIndex: getCardZ(i), height: CARD_HEIGHT }}
            animate={{
              y: getCardY(i),
              scale: getCardScale(i),
              opacity: getCardOpacity(i),
            }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
            onClick={() => handleCardTap(i)}
          >
            <div
              className="w-full h-full rounded-[20px] border overflow-hidden relative"
              style={{ 
                background: `rgba(255, 255, 255, 0.07)`,
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "inset 0 0 60px rgba(255, 255, 255, 0.05)"
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%)" }}
              />

              <div className="relative z-10 p-4 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5 flex-1">
                      <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                        <CreditCard className="w-5 h-5 text-white/90" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white font-bold text-sm leading-tight">{card.name}</p>
                        <p className="text-white/50 text-[10px] font-medium">{card.stamps}/{card.total} stamps</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex flex-col gap-1">
                        {card.stamps < card.total && card.stamps > 0 && (
                          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full whitespace-nowrap" style={{background: "rgba(239,68,68,0.2)", color: "#EF4444"}}>
                            Expiring Soon
                          </span>
                        )}
                        {progress >= 100 && (
                          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full whitespace-nowrap" style={{background: "rgba(245,158,11,0.2)", color: "#F59E0B"}}>
                            Reward Ready
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => toggleFavorite(originalIdx, e)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                        style={{background: isFavorited ? "rgba(245,158,11,0.2)" : "rgba(255,255,255,0.1)"}}
                      >
                        <Heart className={`w-4 h-4 ${isFavorited ? "text-amber-400 fill-amber-400" : "text-white/50"}`} />
                      </button>
                      {isExpanded && (
                        <button
                          onClick={(e) => deleteCard(i, e)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-red-500/20"
                        >
                          <Trash2 className="w-4 h-4 text-white/50 hover:text-red-400" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="relative h-2 w-full rounded-full bg-white/15 mb-3">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-amber-400 shadow-sm"
                      style={{ width: `${progress}%`, transition: "width 0.4s ease" }}
                    />
                    <div
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center shadow-md border ${
                        progress >= 50
                          ? "bg-amber-400 border-amber-300"
                          : "bg-white/20 border-white/30"
                      }`}
                    >
                      <Gift className={`w-2.5 h-2.5 ${progress >= 50 ? "text-amber-900" : "text-white/60"}`} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {Array.from({ length: card.total }).map((_, j) => (
                      <div
                        key={j}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                          j < card.stamps ? "bg-amber-400/30 border-amber-400/80" : "bg-white/5 border-white/15"
                        }`}
                      >
                        <Star className={`w-4 h-4 ${j < card.stamps ? "text-amber-400 fill-amber-400" : "text-white/20"}`} />
                      </div>
                    ))}
                  </div>

                  <p className="text-white/60 text-xs text-center mb-3">{progress}% Complete</p>

                  <button
                    className="w-full rounded-lg py-2 font-semibold text-sm transition-colors"
                    style={{
                      background: progress >= 100 ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.08)",
                      color: progress >= 100 ? "#F59E0B" : "rgba(255,255,255,0.5)",
                      border: "1px solid " + (progress >= 100 ? "rgba(245,158,11,0.3)" : "rgba(255,255,255,0.1)")
                    }}
                    disabled={progress < 100}
                  >
                    {progress >= 100 ? "Claim Reward" : "Earn " + (card.total - card.stamps) + " more stamps"}
                  </button>
                </div>
              </div>
            </div>


          </motion.div>
        );
      })}
    </div>
  );
}