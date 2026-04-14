import { useState, useRef, useEffect, useCallback } from "react";

const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

// ── Hush Loyalty Card Themes ──────────────────────────────────
const CARD_THEMES = [
  {
    name: "Rose Smoke",
    bg: "#5c2940",
    accent: "#f5c6d8",
    glow: "240,100,160",
    textPrimary: "#f5c6d8",
    textSecondary: "rgba(245,198,216,0.75)",
    textMuted: "rgba(245,198,216,0.45)",
    motif: "circles",
  },
  {
    name: "Deep Night",
    bg: "#0f1c2e",
    accent: "#e8d5a3",
    glow: "200,176,122",
    textPrimary: "#e8d5a3",
    textSecondary: "rgba(232,213,163,0.75)",
    textMuted: "rgba(232,213,163,0.45)",
    motif: "diagonal",
  },
  {
    name: "Obsidian Gold",
    bg: "#0a0a0a",
    accent: "#d4a843",
    glow: "212,168,67",
    textPrimary: "#d4a843",
    textSecondary: "rgba(212,168,67,0.75)",
    textMuted: "rgba(212,168,67,0.4)",
    motif: "halftone",
  },
  {
    name: "Jade Mist",
    bg: "#0d2e1e",
    accent: "#a8e6cc",
    glow: "168,230,204",
    textPrimary: "#a8e6cc",
    textSecondary: "rgba(168,230,204,0.75)",
    textMuted: "rgba(168,230,204,0.4)",
    motif: "vertical",
  },
  {
    name: "Violet Dusk",
    bg: "#1a0a2e",
    accent: "#d4b8f0",
    glow: "196,168,232",
    textPrimary: "#d4b8f0",
    textSecondary: "rgba(212,184,240,0.75)",
    textMuted: "rgba(212,184,240,0.4)",
    motif: "circles",
  },
  {
    name: "Slate Chrome",
    bg: "#1c1c1e",
    accent: "#e8e8ea",
    glow: "170,170,175",
    textPrimary: "#e8e8ea",
    textSecondary: "rgba(232,232,234,0.7)",
    textMuted: "rgba(232,232,234,0.38)",
    motif: "diagonal",
  },
];

// ── SVG Motif decorative layer ────────────────────────────────
function CardMotif({ motif, accent, width = 358, height = 200 }) {
  if (motif === "circles") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 16 }} preserveAspectRatio="xMidYMid slice">
        <circle cx={width * 0.85} cy={height * 0.72} r={height * 0.75} fill="none" stroke={accent} strokeWidth="1" opacity="0.12" />
        <circle cx={width * 0.85} cy={height * 0.72} r={height * 0.48} fill="none" stroke={accent} strokeWidth="1" opacity="0.1" />
        <circle cx={width * 0.85} cy={height * 0.72} r={height * 0.26} fill={accent} opacity="0.07" />
      </svg>
    );
  }
  if (motif === "diagonal") {
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 16 }} preserveAspectRatio="xMidYMid slice">
        <polygon points={`0,${height * 0.45} ${width},0 ${width},${height} 0,${height}`} fill="rgba(0,0,0,0.28)" />
        <line x1="0" y1={height * 0.45} x2={width} y2="0" stroke={accent} strokeWidth="0.5" opacity="0.25" />
      </svg>
    );
  }
  if (motif === "halftone") {
    const dots = [];
    const spacing = 14;
    const dotR = 1.5;
    for (let col = 0; col < Math.ceil(width / spacing); col++) {
      for (let row = 0; row < Math.ceil(height / spacing); row++) {
        const x = width - col * spacing - spacing;
        const y = row * spacing + spacing;
        if (x < width * 0.3) continue;
        dots.push(<circle key={`${col}-${row}`} cx={x} cy={y} r={dotR} fill={accent} opacity="0.18" />);
      }
    }
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 16 }} preserveAspectRatio="xMidYMid slice">
        {dots}
      </svg>
    );
  }
  if (motif === "vertical") {
    const lines = [];
    const count = 18;
    const startX = width * 0.5;
    const gap = (width * 0.5) / count;
    for (let i = 0; i < count; i++) {
      lines.push(<line key={i} x1={startX + i * gap} y1="0" x2={startX + i * gap} y2={height} stroke={accent} strokeWidth="0.8" opacity={0.06 + (i / count) * 0.1} />);
    }
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", borderRadius: 16 }} preserveAspectRatio="xMidYMid slice">
        {lines}
      </svg>
    );
  }
  return null;
}

// ── Gift icon SVG — reused at different sizes/opacities ───────
// isMilestone: smaller, slightly different style for mid-bar checkpoints
function GiftIcon({ accent, size = 20, isMilestone = false, redeemed = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ filter: `drop-shadow(0 0 ${isMilestone ? 3 : 5}px ${accent}${redeemed ? "ff" : "bb"})`, display: "block" }}
    >
      {/* Box body */}
      <rect x="3" y="11" width="18" height="11" rx="1.5" fill={accent} opacity={redeemed ? "1" : isMilestone ? "0.55" : "0.9"} />
      {/* Lid */}
      <rect x="2" y="7" width="20" height="4" rx="1" fill={accent} opacity={redeemed ? "0.9" : isMilestone ? "0.45" : "0.75"} />
      {/* Ribbon vertical */}
      <rect x="11" y="7" width="2" height="15" rx="0.5" fill="rgba(0,0,0,0.28)" />
      {/* Ribbon horizontal on lid */}
      <rect x="2" y="9" width="20" height="2" rx="0.5" fill="rgba(0,0,0,0.22)" />
      {/* Bow left */}
      <path d="M12 7 C10 4, 6 4, 7 7" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={redeemed ? "1" : isMilestone ? "0.6" : "0.95"} />
      {/* Bow right */}
      <path d="M12 7 C14 4, 18 4, 17 7" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={redeemed ? "1" : isMilestone ? "0.6" : "0.95"} />
    </svg>
  );
}

// ── Peek Progress Bar ─────────────────────────────────────────
// progress:   0.0–1.0 (stamp fill ratio)
// accent:     card colour
// milestones: array of 0.0–1.0 values where the business offers a mid-reward
//             e.g. [0.5] means a gift at the halfway point
function PeekProgressBar({ progress, accent, isReady, milestones = [] }) {
  const pct = Math.min(Math.max(progress, 0), 1);
  const BAR_H = 5;
  const END_ICON = 22;   // final gift icon size
  const MID_ICON = 16;   // milestone gift icon size
  // Right edge inset so the end icon isn't half off-card
  const END_INSET = END_ICON / 2 + 4;

  return (
    <div style={{
      position: "absolute",
      top: 0, left: 0, right: 0,
      height: BAR_H + END_ICON + 4,
      zIndex: 10,
      pointerEvents: "none",
      overflow: "visible",
    }}>
      {/* Track background — sits flush with top, respects card radius */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: BAR_H,
        background: `${accent}1a`,
        borderRadius: "16px 16px 0 0",
        overflow: "hidden",
      }}>
        {/* Fill */}
        <div style={{
          height: "100%",
          // Inset the fill slightly from the right so it never overlaps the end icon
          width: `calc(${pct * 100}% - ${END_INSET}px)`,
          maxWidth: `calc(100% - ${END_INSET * 2}px)`,
          background: isReady
            ? accent
            : `linear-gradient(90deg, ${accent}55, ${accent}cc)`,
          borderRadius: "16px 0 0 0",
          transition: "width 0.5s ease",
          boxShadow: pct > 0.05 ? `0 0 8px ${accent}66` : "none",
        }} />
      </div>

      {/* ── End gift — always fixed at right edge ── */}
      <div style={{
        position: "absolute",
        top: BAR_H / 2 - END_ICON / 2,
        right: 6,
        width: END_ICON,
        height: END_ICON,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <GiftIcon accent={accent} size={END_ICON} isMilestone={false} redeemed={isReady} />
      </div>

      {/* ── Milestone gifts — pinned at their percentage on the track ── */}
      {milestones.map((m, idx) => {
        const milePct = Math.min(Math.max(m, 0), 1);
        // Has the user's progress reached this milestone?
        const reached = pct >= milePct;
        // left% position, clamped so icon doesn't go off either edge
        // We use the track width minus the end icon zone
        const trackUsable = `calc((100% - ${END_INSET * 2}px) * ${milePct} + ${END_INSET}px - ${MID_ICON / 2}px)`;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: BAR_H / 2 - MID_ICON / 2,
              left: trackUsable,
              width: MID_ICON,
              height: MID_ICON,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "opacity 0.4s ease",
            }}
          >
            {/* Vertical tick mark on the track */}
            <div style={{
              position: "absolute",
              top: MID_ICON / 2 - BAR_H / 2,
              left: MID_ICON / 2 - 1,
              width: 2,
              height: BAR_H,
              background: reached ? accent : `${accent}44`,
              borderRadius: 1,
              transition: "background 0.4s ease",
            }} />
            <GiftIcon
              accent={accent}
              size={MID_ICON}
              isMilestone={true}
              redeemed={reached}
            />
          </div>
        );
      })}
    </div>
  );
}

const CARD_HEIGHT = 200;
const EXPANDED_EXTRA = 200;
const PEEK_DEFAULT = 64;
const PEEK_MIN = 12;
const PEEK_MAX = 140;
const SPRING_STIFFNESS = 180;
const SPRING_DAMPING = 22;

function getStatus(card) {
  const remaining = card.total - card.stamps;
  if (card.stamps >= card.total) return "ready";
  if (card.expiring) return "expiring";
  if (remaining <= 2) return "close";
  return null;
}

const STATUS_CONFIG = {
  ready:    { label: "Reward Ready",  bg: "rgba(245,158,11,0.18)", border: "rgba(245,158,11,0.6)", color: "#F59E0B",  pulse: true  },
  expiring: { label: "Expiring Soon", bg: "rgba(239,68,68,0.18)",  border: "rgba(239,68,68,0.6)",  color: "#f87171", pulse: false },
  close:    { label: "Almost There",  bg: "rgba(52,211,153,0.18)", border: "rgba(52,211,153,0.55)", color: "#34d399", pulse: false },
};

// ── Cards data
// milestones: optional array of fractional positions (0–1) where a
//             mid-progress reward is offered by the business.
//             e.g. 0.5 = halfway, 0.33 = after every third stamp on a 9-stamp card
const cards = [
  { id: "hush-coffeehouse", name: "Hush Coffeehouse", stamps: 8,  total: 10, reward: "Free Coffee",    initials: "HC" },
  { id: "sushi-zen",        name: "Sushi Zen",        stamps: 5,  total: 10, reward: "Free Dessert",   initials: "SZ",  milestones: [0.5] },
  { id: "bookworm-cafe",    name: "Bookworm Café",    stamps: 3,  total: 8,  reward: "Free Pastry",    initials: "BC",  expiring: true },
  { id: "zen-tea-house",    name: "Zen Tea House",    stamps: 6,  total: 12, reward: "Free Matcha",    initials: "ZT",  milestones: [0.5] },
  { id: "ramen-ichiban",    name: "Ramen Ichiban",    stamps: 9,  total: 10, reward: "Free Ramen",     initials: "RI" },
  { id: "sakura-bakery",    name: "Sakura Bakery",    stamps: 4,  total: 8,  reward: "Free Croissant", initials: "SB",  milestones: [0.5] },
  { id: "tokyo-tacos",      name: "Tokyo Tacos",      stamps: 5,  total: 10, reward: "Free Burrito",   initials: "TT" },
  { id: "matcha-and-more",  name: "Matcha & More",    stamps: 3,  total: 6,  reward: "Free Latte",     initials: "M+",  milestones: [0.33, 0.66] },
  { id: "the-bento-box",    name: "The Bento Box",    stamps: 1,  total: 8,  reward: "Free Bento",     initials: "BB" },
  { id: "udon-station",     name: "Udon Station",     stamps: 10, total: 10, reward: "Free Udon",      initials: "US" },
  { id: "kyoto-kitchen",    name: "Kyoto Kitchen",    stamps: 3,  total: 10, reward: "Free Curry",     initials: "KK",  milestones: [0.5] },
  { id: "noodle-bar",       name: "Noodle Bar",       stamps: 4,  total: 8,  reward: "Free Ramen",     initials: "NB" },
  { id: "osaka-grill",      name: "Osaka Grill",      stamps: 5,  total: 12, reward: "Free Skewer",    initials: "OG",  milestones: [0.5] },
  { id: "mochi-dreams",     name: "Mochi Dreams",     stamps: 3,  total: 6,  reward: "Free Mochi",     initials: "MD" },
  { id: "tempura-house",    name: "Tempura House",    stamps: 8,  total: 10, reward: "Free Set Meal",  initials: "TH",  milestones: [0.5] },
  { id: "wagashi-studio",   name: "Wagashi Studio",   stamps: 4,  total: 8,  reward: "Free Sweet",     initials: "WS" },
];

function magneticCompress(peek, delta) {
  const target = peek + delta;
  if (target >= PEEK_MIN) return target;
  const over = PEEK_MIN - target;
  return Math.max(PEEK_MIN - over * Math.exp(-over / 8) * 0.9, PEEK_MIN * 0.6);
}
function fanRubberBand(peek, delta) {
  const target = peek + delta;
  if (target <= PEEK_MAX) return target;
  return PEEK_MAX + (target - PEEK_MAX) * 0.12;
}

function HeartIcon({ filled, color }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  );
}
function TrashIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
    </svg>
  );
}

function StampGrid({ stamps, total, accent }) {
  const dotSize = total <= 5 ? 26 : total <= 10 ? 20 : 15;
  const gap = total <= 5 ? 10 : total <= 10 ? 7 : 5;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap, marginTop: 12 }}>
      {Array.from({ length: total }).map((_, idx) => {
        const filled = idx < stamps;
        return (
          <div key={idx} style={{
            width: dotSize, height: dotSize, borderRadius: "50%", flexShrink: 0,
            background: filled ? `radial-gradient(circle at 38% 32%, rgba(255,255,255,0.9) 0%, ${accent} 60%)` : "rgba(255,255,255,0.07)",
            border: filled ? "none" : `1.5px solid ${accent}44`,
            boxShadow: filled ? `0 0 0 2px rgba(255,255,255,0.12), 0 0 8px ${accent}66` : "none",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {filled && (
              <svg width={dotSize * 0.48} height={dotSize * 0.48} viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="rgba(0,0,0,0.45)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}

function StatusBadge({ status }) {
  if (!status) return null;
  const cfg = STATUS_CONFIG[status];
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "4px 9px 4px 7px", borderRadius: 20,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      backdropFilter: "blur(8px)", flexShrink: 0,
      animation: cfg.pulse ? "statusPulse 2s ease-in-out infinite" : "none",
    }}>
      <div style={{
        width: 6, height: 6, borderRadius: "50%",
        background: cfg.color, boxShadow: `0 0 6px ${cfg.color}`, flexShrink: 0,
        animation: cfg.pulse ? "dotPulse 2s ease-in-out infinite" : "none",
      }} />
      <span style={{ fontSize: 10, fontWeight: 700, color: cfg.color, whiteSpace: "nowrap", letterSpacing: 0.2 }}>
        {cfg.label}
      </span>
    </div>
  );
}

// ── Style Picker Popup ────────────────────────────────────────
function StylePickerPopup({ currentThemeIdx, onSelect, onClose }) {
  const handleBackdrop = (e) => { if (e.target === e.currentTarget) onClose(); };
  return (
    <div onClick={handleBackdrop} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)", display: "flex", flexDirection: "column", justifyContent: "flex-end", animation: "fadeIn 0.18s ease" }}>
      <div style={{ background: "#111118", borderRadius: "24px 24px 0 0", paddingBottom: 40, border: "1px solid rgba(255,255,255,0.1)", borderBottom: "none", animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, paddingBottom: 4 }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)" }} />
        </div>
        <div style={{ padding: "12px 24px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "white", letterSpacing: -0.3 }}>Card Style</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 2 }}>カードスタイルを選択</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "rgba(255,255,255,0.6)", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 14, overflowX: "auto", padding: "4px 24px 12px", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }} className="no-scrollbar">
          {CARD_THEMES.map((t, ti) => {
            const isSelected = currentThemeIdx === ti;
            return (
              <div key={ti} style={{ flexShrink: 0, scrollSnapAlign: "start", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <button
                  onClick={() => { onSelect(ti); onClose(); }}
                  style={{ width: 220, height: 130, borderRadius: 16, background: t.bg, border: isSelected ? `2px solid ${t.accent}` : "2px solid rgba(255,255,255,0.08)", boxShadow: isSelected ? `0 0 28px rgba(${t.glow},0.55)` : "0 4px 20px rgba(0,0,0,0.5)", cursor: "pointer", padding: 0, position: "relative", overflow: "hidden", transform: isSelected ? "scale(1.03)" : "scale(1)", transition: "transform 0.15s ease, box-shadow 0.15s ease" }}
                >
                  <CardMotif motif={t.motif} accent={t.accent} width={220} height={130} />
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 100%)", borderRadius: "14px 14px 0 0" }} />
                  <div style={{ position: "absolute", top: 14, left: 16, textAlign: "left" }}>
                    <div style={{ fontSize: 8, fontWeight: 600, color: t.textMuted, letterSpacing: 0.8, textTransform: "uppercase" }}>Hush Loyalty</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, marginTop: 2 }}>{t.name}</div>
                  </div>
                  <div style={{ position: "absolute", bottom: 12, right: 14, fontSize: 11, fontWeight: 800, color: t.textMuted, letterSpacing: 1 }}>HL</div>
                  {isSelected && (
                    <div style={{ position: "absolute", top: 10, right: 10, width: 22, height: 22, borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                  )}
                </button>
                <div style={{ fontSize: 11, fontWeight: isSelected ? 700 : 400, color: isSelected ? "white" : "rgba(255,255,255,0.35)", transition: "color 0.15s ease", letterSpacing: 0.1 }}>{t.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Loyalty Card ──────────────────────────────────────────────
function LoyaltyCard({ card, originalIdx, isExpanded, isFavorited, themeOverride, onStyleChange, onTap, onFavorite, onDelete }) {
  const [showStylePicker, setShowStylePicker] = useState(false);
  const activeThemeIdx = themeOverride ?? (originalIdx % CARD_THEMES.length);
  const theme = CARD_THEMES[activeThemeIdx];
  const isReady = card.stamps >= card.total;
  const remaining = card.total - card.stamps;
  const progress = card.stamps / card.total;
  const status = getStatus(card);
  const milestones = card.milestones || [];

  return (
    <>
      <div
        onClick={onTap}
        style={{
          width: "100%", height: "100%",
          borderRadius: 16,
          background: theme.bg,
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: isExpanded
            ? `0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)`
            : `0 6px 24px rgba(0,0,0,0.5)`,
          overflow: "visible",
          position: "relative",
          padding: "24px 20px 16px",
          boxSizing: "border-box",
          display: "flex", flexDirection: "column",
          cursor: "pointer", userSelect: "none",
          transition: "background 0.35s ease",
        }}
      >
        {/* ── Peek Progress Bar ── */}
        <PeekProgressBar
          progress={progress}
          accent={theme.accent}
          isReady={isReady}
          milestones={milestones}
        />

        {/* Rounded top clip — keeps bar inside card radius visually */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 16, background: theme.bg, borderRadius: "16px 16px 0 0", pointerEvents: "none", zIndex: 8 }} />

        {/* Motif */}
        <CardMotif motif={theme.motif} accent={theme.accent} />

        {/* Top sheen */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 100%)", borderRadius: "16px 16px 0 0", pointerEvents: "none", zIndex: 1 }} />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 8, position: "relative", zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, flexShrink: 0, background: "rgba(255,255,255,0.12)", border: `1px solid ${theme.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: theme.textPrimary, letterSpacing: -0.5 }}>
              {card.initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: theme.textPrimary, letterSpacing: -0.3, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.name}</div>
              <div style={{ fontSize: 10, color: theme.textMuted, marginTop: 1 }}>{card.reward}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
            <StatusBadge status={status} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: theme.textPrimary, lineHeight: 1 }}>{card.stamps}</span>
              <span style={{ fontSize: 12, color: theme.textMuted, fontWeight: 500 }}>/{card.total}</span>
            </div>
            <div style={{ fontSize: 9, color: theme.textMuted }}>{isReady ? "" : `${remaining} to go`}</div>
          </div>
        </div>

        {/* Stamps */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <StampGrid stamps={card.stamps} total={card.total} accent={theme.accent} />
        </div>

        {/* Inner progress bar (thin, inside card body) */}
        <div style={{ height: 2, background: `${theme.accent}20`, borderRadius: 2, marginTop: 10, overflow: "hidden", position: "relative", zIndex: 2 }}>
          <div style={{ height: "100%", width: `${progress * 100}%`, borderRadius: 2, background: theme.accent, transition: "width 0.4s ease" }} />
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, position: "relative", zIndex: 2 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: `${theme.accent}14`, border: `1px solid ${theme.accent}30`, borderRadius: 20, padding: "3px 10px" }}>
            {isReady
              ? <span style={{ fontSize: 10, fontWeight: 700, color: "#34d399" }}>🎉 Reward ready</span>
              : <span style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 500 }}>{remaining} stamp{remaining > 1 ? "s" : ""} left</span>
            }
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button onClick={(e) => { e.stopPropagation(); onFavorite(); }} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", alignItems: "center", filter: isFavorited ? "drop-shadow(0 0 5px rgba(245,158,11,0.9))" : "none" }}>
              <HeartIcon filled={isFavorited} color={isFavorited ? "#F59E0B" : theme.textMuted} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(); }} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", alignItems: "center" }}>
              <TrashIcon color={theme.textMuted} />
            </button>
          </div>
        </div>

        {/* Expanded section */}
        {isExpanded && (
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${theme.accent}20`, animation: "fadeIn 0.2s ease", position: "relative", zIndex: 2 }}>
            <button
              onClick={(e) => { e.stopPropagation(); setShowStylePicker(true); }}
              style={{ width: "100%", padding: "11px 0", borderRadius: 10, border: `1px solid ${theme.accent}40`, background: `${theme.accent}10`, color: theme.textPrimary, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 10, letterSpacing: 0.1 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={theme.textPrimary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/>
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c.88 0 1.592-.712 1.592-1.592a1.592 1.592 0 0 0-.418-1.085 1.592 1.592 0 0 1 1.186-2.675H16a4 4 0 0 0 4-4 8 8 0 0 0-8-8z"/>
              </svg>
              Change Style · {theme.name}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); window.location.href = `/Business/${card.id}`; }}
              style={{ width: "100%", padding: "11px 0", borderRadius: 10, border: `1px solid ${theme.accent}40`, background: `${theme.accent}08`, color: theme.textPrimary, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 10, letterSpacing: 0.1 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
              View Business Profile · ビジネス詳細
            </button>
            <button
              onClick={(e) => e.stopPropagation()}
              style={{ width: "100%", padding: "13px 0", borderRadius: 10, border: "none", fontSize: 14, fontWeight: 800, letterSpacing: 0.3, fontFamily: "'Inter', sans-serif", cursor: isReady ? "pointer" : "not-allowed", background: isReady ? "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)" : `${theme.accent}12`, color: isReady ? "white" : theme.textMuted, boxShadow: isReady ? "0 6px 20px rgba(245,158,11,0.35)" : "none" }}
            >
              {isReady ? "🎉  Claim Reward" : `Claim Reward  ·  ${remaining} stamps remaining`}
            </button>
            <div style={{ textAlign: "center", marginTop: 4, fontSize: 9, color: theme.textMuted, fontFamily: "'Noto Sans JP', sans-serif" }}>
              {isReady ? "特典を受け取る" : `あと${remaining}スタンプで利用可能`}
            </div>
          </div>
        )}
      </div>

      {showStylePicker && (
        <StylePickerPopup
          currentThemeIdx={activeThemeIdx}
          onSelect={onStyleChange}
          onClose={() => setShowStylePicker(false)}
        />
      )}
    </>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function MyCards() {
  const containerRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [favorites, setFavorites] = useState(new Set());
  const [peek, setPeek] = useState(PEEK_DEFAULT);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [cardThemeOverrides, setCardThemeOverrides] = useState({});

  const peekRef = useRef(PEEK_DEFAULT);
  const velocityRef = useRef(0);
  const springRafRef = useRef(null);
  const drag = useRef({ active: false, startY: 0, startPeek: PEEK_DEFAULT, lastY: 0, lastTime: 0, direction: null });

  const getFilteredCards = () => {
    let filtered = cards.map((card, idx) => ({ card, originalIdx: idx }));
    switch (filter) {
      case "active":       filtered = filtered.filter(({ card }) => card.stamps < card.total); break;
      case "alphabetical": filtered = filtered.sort((a, b) => a.card.name.localeCompare(b.card.name)); break;
      case "stamps":       filtered = filtered.sort((a, b) => (b.card.stamps / b.card.total) - (a.card.stamps / a.card.total)); break;
      case "favorites":    filtered = filtered.filter(({ originalIdx }) => favorites.has(originalIdx)); break;
    }
    return filtered;
  };
  const displayCards = getFilteredCards();

  const startSpring = useCallback((fromPeek, fromVelocity) => {
    if (springRafRef.current) cancelAnimationFrame(springRafRef.current);
    let p = fromPeek, v = fromVelocity;
    const target = PEEK_DEFAULT;
    let lastTime = performance.now();
    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const accel = -SPRING_STIFFNESS * (p - target) + -SPRING_DAMPING * v;
      v += accel * dt; p += v * dt;
      if (Math.abs(p - target) < 0.3 && Math.abs(v) < 1) { peekRef.current = target; setPeek(target); return; }
      peekRef.current = p; setPeek(p);
      springRafRef.current = requestAnimationFrame(step);
    };
    springRafRef.current = requestAnimationFrame(step);
  }, []);

  const onDragStart = useCallback((clientY) => {
    if (springRafRef.current) cancelAnimationFrame(springRafRef.current);
    drag.current = { active: true, startY: clientY, startPeek: peekRef.current, lastY: clientY, lastTime: performance.now(), direction: null };
  }, []);

  const onDragMove = useCallback((clientY, e) => {
    const d = drag.current;
    if (!d.active) return;
    const rawDelta = clientY - d.startY;
    if (!d.direction) {
      if (Math.abs(rawDelta) < 6) return;
      d.direction = rawDelta > 0 ? "fan" : "compress";
      d.startY = clientY; d.startPeek = peekRef.current;
    }
    if (e && e.cancelable) e.preventDefault();
    const delta = (clientY - d.startY) / 2.5;
    const now = performance.now();
    const newPeek = d.direction === "fan" ? fanRubberBand(d.startPeek, delta) : magneticCompress(d.startPeek, delta);
    const dt = now - d.lastTime;
    if (dt > 0) velocityRef.current = ((newPeek - peekRef.current) / dt) * 1000;
    d.lastY = clientY; d.lastTime = now;
    peekRef.current = newPeek; setPeek(newPeek);
  }, []);

  const onDragEnd = useCallback(() => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    startSpring(peekRef.current, velocityRef.current * 0.3);
    velocityRef.current = 0;
  }, [startSpring]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onTouchStart = (e) => onDragStart(e.touches[0].clientY);
    const onTouchMove  = (e) => onDragMove(e.touches[0].clientY, e);
    const onTouchEnd   = () => onDragEnd();
    const onMouseDown  = (e) => onDragStart(e.clientY);
    const onMouseMove  = (e) => { if (drag.current.active) onDragMove(e.clientY, null); };
    const onMouseUp    = () => onDragEnd();
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove",  onTouchMove,  { passive: false });
    el.addEventListener("touchend",   onTouchEnd,   { passive: true });
    el.addEventListener("mousedown",  onMouseDown,  { passive: true });
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup",   onMouseUp);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove",  onTouchMove);
      el.removeEventListener("touchend",   onTouchEnd);
      el.removeEventListener("mousedown",  onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup",   onMouseUp);
    };
  }, [onDragStart, onDragMove, onDragEnd]);

  const handleCardTap = (i) => {
    if (drag.current.direction !== null) return;
    setExpandedIdx(expandedIdx === i ? null : i);
  };
  const toggleFavorite = (originalIdx) => {
    setFavorites(prev => { const s = new Set(prev); s.has(originalIdx) ? s.delete(originalIdx) : s.add(originalIdx); return s; });
  };
  const getCardTop = (i) => {
    const natural = i * peek;
    if (expandedIdx === null || i <= expandedIdx) return natural;
    const expandedBottom = expandedIdx * peek + CARD_HEIGHT + EXPANDED_EXTRA;
    return expandedBottom + (i - expandedIdx) * peek;
  };

  const totalHeight = CARD_HEIGHT + (displayCards.length - 1) * PEEK_DEFAULT + EXPANDED_EXTRA + 100;

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: "0 16px", overflowY: "auto", height: "100vh", boxSizing: "border-box" }} className="no-scrollbar">

        <div style={{ paddingTop: "max(24px, env(safe-area-inset-top))", marginBottom: 4 }}>
          <h1 style={{ fontSize: 56, fontWeight: 900, color: "white", margin: 0, letterSpacing: -1, lineHeight: 1 }}>My Cards</h1>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "'Noto Sans JP', sans-serif", margin: "4px 0 16px" }}>スタンプカード入れ</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>
            <span style={{ fontWeight: 500 }}>Filter</span>
            <span style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: 10, marginLeft: 4 }}>絞り込み</span>
          </div>
          <div style={{ position: "relative" }}>
            <select value={filter} onChange={e => setFilter(e.target.value)} style={{ background: "rgba(255,255,255,0.08)", color: "#F59E0B", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "8px 32px 8px 12px", fontSize: 13, fontWeight: 600, appearance: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>
              {["all","active","alphabetical","stamps","favorites"].map(f => (
                <option key={f} value={f} style={{ background: "#1e293b", color: "white" }}>{f.charAt(0).toUpperCase() + f.slice(1)}</option>
              ))}
            </select>
            <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", pointerEvents: "none", fontSize: 12 }}>▾</span>
          </div>
        </div>

        <div ref={containerRef} style={{ position: "relative", width: "100%", height: totalHeight, userSelect: "none", paddingBottom: 160 }}>
          {displayCards.map(({ card, originalIdx }, i) => {
            const isExpanded = expandedIdx === i;
            const cardHeight = isExpanded ? CARD_HEIGHT + EXPANDED_EXTRA : CARD_HEIGHT;
            return (
              <div
                key={originalIdx}
                onMouseDown={() => { drag.current.direction = null; }}
                onTouchStart={() => { drag.current.direction = null; }}
                style={{ position: "absolute", top: getCardTop(i), left: 0, right: 0, height: cardHeight, zIndex: isExpanded ? 50 : i, transform: `scale(${expandedIdx === null || isExpanded ? 1 : 0.96})`, transition: "height 0.4s cubic-bezier(0.4,0,0.2,1), transform 0.3s ease" }}
              >
                <LoyaltyCard
                  card={card} originalIdx={originalIdx}
                  isExpanded={isExpanded} isFavorited={favorites.has(originalIdx)}
                  themeOverride={cardThemeOverrides[originalIdx]}
                  onStyleChange={(ti) => setCardThemeOverrides(prev => ({ ...prev, [originalIdx]: ti }))}
                  onTap={() => handleCardTap(i)}
                  onFavorite={() => toggleFavorite(originalIdx)}
                  onDelete={() => {}}
                />
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav active="cards" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&display=swap');
        @keyframes fadeIn  { from { opacity: 0; }               to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes statusPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(245,158,11,0); }
          50%       { opacity: 0.85; box-shadow: 0 0 0 4px rgba(245,158,11,0.15); }
        }
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50%       { transform: scale(1.4); opacity: 0.8; }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>
    </div>
  );
}

function BottomNav({ active }) {
  const tabs = [
    { id: "home",    href: "/Home",    label: "Home",     sub: "ホーム" },
    { id: "cards",   href: "/MyCards", label: "My Cards", sub: "カード" },
    { id: "scan",    href: "/Scan",    label: "Scan",     sub: "スキャン" },
    { id: "myqr",    href: "/MyHL",    label: "My QR",    sub: "QRコード" },
    { id: "profile", href: "/Profile", label: "Profile",  sub: "マイページ" },
  ];
  const navIcons = {
    home:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    cards:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>,
    scan:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/></svg>,
    myqr:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="16" y="3" width="5" height="5" rx="0.5"/><rect x="3" y="16" width="5" height="5" rx="0.5"/><rect x="16" y="16" width="2" height="2"/><rect x="19" y="19" width="2" height="2"/><rect x="16" y="19" width="2" height="2"/><rect x="19" y="16" width="2" height="2"/></svg>,
    profile: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  };
  return (
    <nav style={{ position: "fixed", bottom: 16, left: 16, right: 16, zIndex: 50 }}>
      <div style={{ maxWidth: 390, margin: "0 auto" }}>
        <div style={{ position: "relative", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(48px) saturate(200%)", WebkitBackdropFilter: "blur(48px) saturate(200%)", borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "10px 6px", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 8px 40px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.3) inset, 0 -1px 0 rgba(0,0,0,0.15) inset" }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 30%, rgba(200,220,255,0.4) 55%, rgba(255,255,255,0.55) 70%, transparent)", borderRadius: 1, pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(120,160,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          {tabs.map(tab => {
            const isActive = active === tab.id;
            return (
              <a key={tab.id} href={tab.href} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 10px", borderRadius: 24, textDecoration: "none", color: isActive ? "#F59E0B" : "rgba(255,255,255,0.5)", background: isActive ? "rgba(245,158,11,0.12)" : "transparent", boxShadow: isActive ? "inset 0 1px 0 rgba(245,158,11,0.25), inset 0 0 12px rgba(245,158,11,0.06), 0 1px 8px rgba(0,0,0,0.2)" : "none", transition: "all 0.25s ease" }}>
                {isActive && <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)", borderRadius: 1 }} />}
                <span style={{ filter: isActive ? "drop-shadow(0 0 7px rgba(245,158,11,0.9))" : "none", transition: "filter 0.25s ease" }}>{navIcons[tab.id]}</span>
                <span style={{ fontSize: 9, fontWeight: isActive ? 700 : 500, letterSpacing: isActive ? 0.2 : 0 }}>{tab.label}</span>
                <span style={{ fontSize: 7, opacity: 0.5 }}>{tab.sub}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
