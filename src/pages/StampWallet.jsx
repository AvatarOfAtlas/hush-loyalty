import { useState } from "react";

const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

const CARD_THEMES = [
  { name: "Rose Smoke",    bg: "#5c2940", accent: "#e8a0bf" },
  { name: "Deep Night",    bg: "#0f1c2e", accent: "#38BDF8" },
  { name: "Obsidian Gold", bg: "#0a0a0a", accent: "#FCD34D" },
  { name: "Jade Mist",     bg: "#0d2e1e", accent: "#6EE7B7" },
  { name: "Violet Dusk",   bg: "#1a0a2e", accent: "#A78BFA" },
  { name: "Slate Chrome",  bg: "#1c1c1e", accent: "#a0a0a0" },
];

const CARDS = [
  { id: 1, business: "Serenity Massage", category: "Massage", stamps: 18, total: 20, reward: "Free 60min Massage", expiring: 0, daysLeft: 140, themeIndex: 1 },
  { id: 2, business: "Lotus Therapy", category: "Wellness", stamps: 14, total: 15, reward: "Free Aromatherapy Session", expiring: 0, daysLeft: 162, themeIndex: 4 },
  { id: 3, business: "Zen Garden Spa", category: "Spa", stamps: 7, total: 20, reward: "Free Hot Stone Treatment", expiring: 1, daysLeft: 30, themeIndex: 3 },
  { id: 4, business: "Harmony Wellness", category: "Wellness", stamps: 12, total: 20, reward: "Free Deep Tissue Massage", expiring: 0, daysLeft: 200, themeIndex: 0 },
  { id: 5, business: "Cloud Nine Massage", category: "Massage", stamps: 9, total: 10, reward: "Free Express Massage", expiring: 0, daysLeft: 90, themeIndex: 2 },
  { id: 6, business: "The Still Point", category: "Relaxation", stamps: 2, total: 15, reward: "Free Relaxation Package", expiring: 0, daysLeft: 180, themeIndex: 5 },
  { id: 7, business: "Pure Bliss Studio", category: "Studio", stamps: 9, total: 20, reward: "Free Bliss Session", expiring: 0, daysLeft: 120, themeIndex: 1 },
];

// Sort by closest to reward
const SORTED_CARDS = [...CARDS].sort((a, b) => {
  const aRemaining = a.total - a.stamps;
  const bRemaining = b.total - b.stamps;
  if (a.expiring > 0 && b.expiring === 0) return -1;
  if (b.expiring > 0 && a.expiring === 0) return 1;
  return aRemaining - bRemaining;
});

const PEEK = 56;
const CARD_HEIGHT = 148;

export default function StampWallet() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedCard = SORTED_CARDS.find(c => c.id === selectedId);
  const totalStamps = CARDS.reduce((sum, c) => sum + c.stamps, 0);
  const readyCards = CARDS.filter(c => c.stamps >= c.total).length;

  return (
    <div style={{
      minHeight: "100vh",
      position: "relative",
      fontFamily: "'Inter', -apple-system, sans-serif",
      color: "white"
    }}>
      {/* Fixed background image */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />

      {/* Content wrapper */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 390, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ padding: "56px 24px 0px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>My Cards</div>
              <div style={{ fontSize: 12, opacity: 0.45, marginTop: 2 }}>スタンプカード入れ</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, padding: "6px 14px", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#F59E0B", fontSize: 14 }}>⭐</span>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{totalStamps}</span>
              <span style={{ fontSize: 11, opacity: 0.5 }}>total</span>
            </div>
          </div>

          {/* Summary strip */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            <div style={{ flex: 1, background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 14, padding: "10px 14px" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#F59E0B" }}>{SORTED_CARDS.filter(c => c.total - c.stamps <= 3).length}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>Almost There</div>
              <div style={{ fontSize: 9, opacity: 0.4 }}>もうすぐ達成</div>
            </div>
            <div style={{ flex: 1, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 14, padding: "10px 14px" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#F87171" }}>{CARDS.filter(c => c.expiring > 0).length}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>Expiring Soon</div>
              <div style={{ fontSize: 9, opacity: 0.4 }}>期限切れ間近</div>
            </div>
            <div style={{ flex: 1, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 14, padding: "10px 14px" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#34D399" }}>{readyCards}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>Ready to Use</div>
              <div style={{ fontSize: 9, opacity: 0.4 }}>利用可能</div>
            </div>
          </div>
        </div>

        {/* Card Stack or Expanded */}
        <div style={{ paddingBottom: 120 }}>
          {selectedCard ? (
            <div style={{ padding: "0 24px" }}>
              <button
                onClick={() => setSelectedId(null)}
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: 20, padding: "7px 18px", marginBottom: 16, cursor: "pointer", fontSize: 13, backdropFilter: "blur(10px)" }}
              >
                ← Back / 戻る
              </button>
              <ExpandedCard card={selectedCard} />
            </div>
          ) : (
            <div style={{ position: "relative", height: PEEK * (SORTED_CARDS.length - 1) + CARD_HEIGHT + 20, marginLeft: 24, marginRight: 24 }}>
              {SORTED_CARDS.map((card, i) => {
                const remaining = card.total - card.stamps;
                const pct = (card.stamps / card.total) * 100;
                const isClose = remaining <= 3;
                const isExpiring = card.expiring > 0;
                const theme = CARD_THEMES[card.themeIndex];

                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedId(card.id)}
                    style={{
                      position: "absolute",
                      top: i * PEEK,
                      left: 0,
                      right: 0,
                      height: CARD_HEIGHT,
                      background: theme.bg,
                      borderRadius: 22,
                      padding: "18px 20px",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
                      border: isExpiring
                        ? "1px solid rgba(239,68,68,0.5)"
                        : isClose
                        ? "1px solid rgba(245,158,11,0.4)"
                        : "1px solid rgba(255,255,255,0.1)",
                      zIndex: i,
                      overflow: "hidden",
                      transition: "transform 0.15s ease"
                    }}
                  >
                    {/* Shimmer overlay */}
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, transparent 100%)", borderRadius: "22px 22px 0 0", pointerEvents: "none" }} />

                    {/* Expiring badge */}
                    {isExpiring && (
                      <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(239,68,68,0.85)", borderRadius: 10, padding: "3px 10px", fontSize: 10, fontWeight: 700, color: "white" }}>
                        ⚠ Expiring / 期限切れ
                      </div>
                    )}

                    {/* Top row */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.3 }}>{card.business}</div>
                        <div style={{ fontSize: 10, opacity: 0.5, marginTop: 1 }}>{card.category}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 20, fontWeight: 900, color: "#F59E0B", lineHeight: 1 }}>{card.stamps}<span style={{ fontSize: 12, opacity: 0.6, color: "white" }}>/{card.total}</span></div>
                        <div style={{ fontSize: 9, opacity: 0.5, marginTop: 1 }}>stamps</div>
                      </div>
                    </div>

                    {/* Bottom row */}
                    <div>
                      {/* Progress bar */}
                      <div style={{ height: 5, background: "rgba(255,255,255,0.15)", borderRadius: 5, overflow: "hidden", marginBottom: 8 }}>
                        <div style={{
                          height: "100%",
                          width: `${pct}%`,
                          background: isClose ? "#F59E0B" : theme.accent,
                          borderRadius: 5,
                          boxShadow: isClose ? "0 0 8px rgba(245,158,11,0.6)" : "none",
                          transition: "width 0.5s ease"
                        }} />
                      </div>

                      {/* Reward nudge */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        {remaining === 0 ? (
                          <span style={{ fontSize: 11, fontWeight: 700, color: "#34D399" }}>🎉 Reward Ready! / 特典利用可能</span>
                        ) : isClose ? (
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#FCD34D" }}>
                            {remaining} more stamp{remaining > 1 ? "s" : ""} to reward · あと{remaining}スタンプ
                          </span>
                        ) : (
                          <span style={{ fontSize: 11, opacity: 0.5 }}>{remaining} stamps to go · あと{remaining}スタンプ</span>
                        )}
                        <span style={{ fontSize: 10, opacity: 0.4 }}>{card.daysLeft}d left</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <BottomNav active="cards" />
      </div>
    </div>
  );
}

function ExpandedCard({ card }) {
  const remaining = card.total - card.stamps;
  const pct = (card.stamps / card.total) * 100;
  const isReady = remaining === 0;
  const isClose = remaining <= 3 && !isReady;
  const theme = CARD_THEMES[card.themeIndex];

  return (
    <div>
      {/* Main card */}
      <div style={{ background: theme.bg, borderRadius: 24, padding: "28px 24px", boxShadow: "0 20px 60px rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.15)", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)", pointerEvents: "none" }} />

        <div style={{ fontSize: 11, opacity: 0.5, marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>{card.category}</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>{card.business}</div>

        {/* Big stamp count */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "20px 0 4px" }}>
          <span style={{ fontSize: 64, fontWeight: 900, color: "#F59E0B", lineHeight: 1 }}>{card.stamps}</span>
          <span style={{ fontSize: 24, opacity: 0.4 }}>/ {card.total}</span>
        </div>
        <div style={{ fontSize: 11, opacity: 0.5, marginBottom: 20 }}>Stamps collected / 集めたスタンプ</div>

        {/* Progress bar */}
        <div style={{ height: 10, background: "rgba(255,255,255,0.12)", borderRadius: 10, overflow: "hidden", marginBottom: 10 }}>
          <div style={{
            height: "100%",
            width: `${pct}%`,
            background: isReady ? "#34D399" : "#F59E0B",
            borderRadius: 10,
            boxShadow: "0 0 12px rgba(245,158,11,0.5)",
            transition: "width 0.6s ease"
          }} />
        </div>

        {/* Reward nudge */}
        {isReady ? (
          <div style={{ background: "rgba(52,211,153,0.2)", border: "1px solid rgba(52,211,153,0.4)", borderRadius: 14, padding: "12px 16px", textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#34D399" }}>🎉 Reward Ready!</div>
            <div style={{ fontSize: 12, color: "#6EE7B7", marginTop: 2 }}>特典利用可能</div>
          </div>
        ) : isClose ? (
          <div style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 14, padding: "12px 16px", marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#FCD34D" }}>
              Just {remaining} more stamp{remaining > 1 ? "s" : ""} away! 🔥
            </div>
            <div style={{ fontSize: 11, opacity: 0.6, marginTop: 2 }}>あと{remaining}スタンプで特典獲得</div>
          </div>
        ) : (
          <div style={{ fontSize: 12, opacity: 0.55, marginBottom: 16 }}>
            {remaining} more stamps to unlock your reward · あと{remaining}スタンプ
          </div>
        )}

        {/* Reward */}
        <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 16, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.5, marginBottom: 2 }}>Your Reward / 特典</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>🎁 {card.reward}</div>
          </div>
          {isReady && (
            <div style={{ background: "#34D399", color: "#064E3B", borderRadius: 12, padding: "6px 14px", fontSize: 12, fontWeight: 800 }}>Redeem</div>
          )}
        </div>
      </div>

      {/* Expiry info */}
      {card.expiring > 0 && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 16, padding: "14px 18px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#FCA5A5" }}>⚠ {card.expiring} stamp{card.expiring > 1 ? "s" : ""} expiring</div>
            <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>期限切れ間近</div>
          </div>
          <div style={{ fontSize: 13, color: "#F87171", fontWeight: 700 }}>in {card.daysLeft}d</div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: 16, padding: "14px", cursor: "pointer", fontSize: 13, fontWeight: 600, backdropFilter: "blur(10px)" }}>
          ♡ Favourite
        </button>
        <button style={{ flex: 1, background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)", color: "#FCA5A5", borderRadius: 16, padding: "14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
          Remove
        </button>
      </div>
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
        <div style={{ position: "relative", background: "rgba(14,22,48,0.55)", backdropFilter: "blur(40px) saturate(180%)", WebkitBackdropFilter: "blur(40px) saturate(180%)", borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "10px 6px", border: "1px solid rgba(255,255,255,0.18)", boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.22) inset, 0 -1px 0 rgba(0,0,0,0.3) inset, 0 0 0 0.5px rgba(255,255,255,0.06) inset" }}>
          {/* Prismatic top-edge sheen */}
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 30%, rgba(200,220,255,0.4) 55%, rgba(255,255,255,0.55) 70%, transparent)", borderRadius: 1, pointerEvents: "none" }} />
          {/* Soft inner ambient glow */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(120,160,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          {tabs.map(tab => {
            const isActive = active === tab.id;
            return (
              <a key={tab.id} href={tab.href} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 10px", borderRadius: 24, textDecoration: "none", color: isActive ? "#F59E0B" : "rgba(255,255,255,0.5)", background: isActive ? "rgba(245,158,11,0.12)" : "transparent", boxShadow: isActive ? "inset 0 1px 0 rgba(245,158,11,0.25), inset 0 0 12px rgba(245,158,11,0.06), 0 1px 8px rgba(0,0,0,0.2)" : "none", transition: "all 0.25s ease" }}>
                {isActive && <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)", borderRadius: 1 }} />}
                <span style={{ filter: isActive ? "drop-shadow(0 0 7px rgba(245,158,11,0.9))" : "none", transition: "filter 0.25s ease" }}>{navIcons[tab.id]}</span>
                <span style={{ fontSize: 9, fontWeight: isActive ? 700 : 500, letterSpacing: isActive ? 0.2 : 0 }}>{tab.label}</span>
                <span style={{ fontSize: 7, opacity: 0.5, fontFamily: "'Noto Sans JP', sans-serif" }}>{tab.sub}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
