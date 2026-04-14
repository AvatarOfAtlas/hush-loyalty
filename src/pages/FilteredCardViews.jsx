import React, { useState } from "react";
import { PageShell, PageHeader, GlassSection, EmptyState } from "../components/shared/index.jsx";

/* ─── Mock Data ─── */

const CARD_THEMES = [
  { name: "Rose Smoke", bg: "#5c2940", accent: "#f5c6d8", textPrimary: "#f5c6d8", textSecondary: "rgba(245,198,216,0.75)", textMuted: "rgba(245,198,216,0.45)", motif: "circles" },
  { name: "Deep Night", bg: "#0f1c2e", accent: "#e8d5a3", textPrimary: "#e8d5a3", textSecondary: "rgba(232,213,163,0.75)", textMuted: "rgba(232,213,163,0.45)", motif: "diagonal" },
  { name: "Obsidian Gold", bg: "#0a0a0a", accent: "#d4a843", textPrimary: "#d4a843", textSecondary: "rgba(212,168,67,0.75)", textMuted: "rgba(212,168,67,0.4)", motif: "halftone" },
  { name: "Jade Mist", bg: "#0d2e1e", accent: "#a8e6cc", textPrimary: "#a8e6cc", textSecondary: "rgba(168,230,204,0.75)", textMuted: "rgba(168,230,204,0.4)", motif: "vertical" },
  { name: "Violet Dusk", bg: "#1a0a2e", accent: "#d4b8f0", textPrimary: "#d4b8f0", textSecondary: "rgba(212,184,240,0.75)", textMuted: "rgba(212,184,240,0.4)", motif: "circles" },
  { name: "Slate Chrome", bg: "#1c1c1e", accent: "#e8e8ea", textPrimary: "#e8e8ea", textSecondary: "rgba(232,232,234,0.7)", textMuted: "rgba(232,232,234,0.38)", motif: "diagonal" },
];

const MOCK_CARDS = [
  { id: 1, business: "Serenity Massage", stamps: 20, total: 20, reward: "Free 60min Massage", expiringStamps: 0, daysToExpiry: 140, themeIndex: 1 },
  { id: 2, business: "Lotus Therapy", stamps: 15, total: 15, reward: "Free Aromatherapy Session", expiringStamps: 0, daysToExpiry: 162, themeIndex: 4 },
  { id: 3, business: "Zen Garden Spa", stamps: 7, total: 20, reward: "Free Hot Stone Treatment", expiringStamps: 3, daysToExpiry: 5, themeIndex: 3 },
  { id: 4, business: "Harmony Wellness", stamps: 12, total: 20, reward: "Free Deep Tissue Massage", expiringStamps: 2, daysToExpiry: 6, themeIndex: 0 },
  { id: 5, business: "Cloud Nine Massage", stamps: 10, total: 10, reward: "Free Express Massage", expiringStamps: 0, daysToExpiry: 90, themeIndex: 2 },
  { id: 6, business: "The Still Point", stamps: 2, total: 15, reward: "Free Relaxation Package", expiringStamps: 1, daysToExpiry: 3, themeIndex: 5 },
  { id: 7, business: "Pure Bliss Studio", stamps: 9, total: 20, reward: "Free Bliss Session", expiringStamps: 0, daysToExpiry: 120, themeIndex: 1 },
];

const SORT_OPTIONS = [
  { key: "favourites", label: "Favourites" },
  { key: "rewards", label: "Rewards Available" },
  { key: "expiring", label: "Expiring Stamps" },
  { key: "mostActive", label: "Most Active" },
  { key: "leastActive", label: "Least Active" },
  { key: "aToZ", label: "A to Z (Stamp Card Wallet)" },
  { key: "zToA", label: "Z to A (Stamp Card Wallet)" },
  { key: "country", label: "Country" },
];

const COUNTRY_OPTIONS = ["Australia", "Malaysia", "India", "USA", "UK", "Singapore"];

/* ─── Sort Icon SVG ─── */

function SortIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="16" y2="12" />
      <line x1="4" y1="18" x2="12" y2="18" />
    </svg>
  );
}

/* ─── SortSheet ─── */

function SortSheet({ open, onClose, activeSort, onSelect }) {
  const [countryExpanded, setCountryExpanded] = useState(false);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 390,
          background: "rgba(30,30,34,0.95)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderBottom: "none",
          borderRadius: "20px 20px 0 0",
          padding: "20px 24px 32px",
          animation: "slideUp 0.25s ease",
        }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)", margin: "0 auto 18px" }} />
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, color: "white" }}>Sort By</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'Noto Sans JP', sans-serif", marginBottom: 16 }}>並べ替え</div>

        {SORT_OPTIONS.map((opt) => {
          const isActive = activeSort === opt.key;
          const isCountry = opt.key === "country";

          return (
            <div key={opt.key}>
              <button
                onClick={() => {
                  if (isCountry) {
                    setCountryExpanded((p) => !p);
                  } else {
                    onSelect(opt.key);
                    onClose();
                  }
                }}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  padding: "13px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  color: isActive ? "#F59E0B" : "rgba(255,255,255,0.8)",
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  fontFamily: "'Inter', sans-serif",
                  textAlign: "left",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {opt.label}
                  {isCountry && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transition: "transform 0.2s ease",
                        transform: countryExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </span>
                {isActive && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>

              {isCountry && countryExpanded && (
                <div style={{ paddingLeft: 16 }}>
                  {COUNTRY_OPTIONS.map((c) => {
                    const countryKey = "country_" + c.toLowerCase().replace(/\s/g, "");
                    const isCountryActive = activeSort === countryKey;
                    return (
                      <button
                        key={c}
                        onClick={() => {
                          onSelect(countryKey);
                          onClose();
                        }}
                        style={{
                          width: "100%",
                          background: "none",
                          border: "none",
                          borderBottom: "1px solid rgba(255,255,255,0.04)",
                          padding: "11px 0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          cursor: "pointer",
                          color: isCountryActive ? "#F59E0B" : "rgba(255,255,255,0.6)",
                          fontSize: 13,
                          fontWeight: isCountryActive ? 600 : 400,
                          fontFamily: "'Inter', sans-serif",
                          textAlign: "left",
                        }}
                      >
                        <span>{c}</span>
                        {isCountryActive && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── StampCard ─── */

function StampCard({ card }) {
  const theme = CARD_THEMES[card.themeIndex] || CARD_THEMES[0];
  const progress = Math.min((card.stamps / card.total) * 100, 100);
  const hasExpiry = card.expiringStamps > 0 && card.daysToExpiry <= 7;

  return (
    <div
      style={{
        background: theme.bg,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        animation: "fadeIn 0.3s ease",
      }}
    >
      <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginBottom: 8 }}>
        {card.business}
      </div>

      <div style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 8 }}>
        <span style={{ color: "#F59E0B", fontWeight: 700 }}>{card.stamps}</span>
        <span> / {card.total} stamps</span>
      </div>

      <div
        style={{
          width: "100%",
          height: 5,
          borderRadius: 3,
          background: "rgba(255,255,255,0.1)",
          marginBottom: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: progress + "%",
            height: "100%",
            borderRadius: 3,
            background: theme.accent,
            transition: "width 0.4s ease",
          }}
        />
      </div>

      <div style={{ fontSize: 12, color: theme.textSecondary, marginBottom: hasExpiry ? 8 : 0 }}>
        {card.reward}
      </div>

      {hasExpiry && (
        <div style={{ fontSize: 12, fontWeight: 600, color: "#ef4444", marginTop: 4 }}>
          {card.expiringStamps} Stamp{card.expiringStamps > 1 ? "s" : ""} expiring in {card.daysToExpiry} day{card.daysToExpiry > 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
}

/* ─── SearchBar ─── */

function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      <div
        style={{
          position: "absolute",
          left: 12,
          top: "50%",
          transform: "translateY(-50%)",
          color: "rgba(255,255,255,0.35)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <input
        type="text"
        placeholder="Search business name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 12,
          padding: "11px 14px 11px 36px",
          fontSize: 13,
          color: "white",
          outline: "none",
          fontFamily: "'Inter', sans-serif",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

/* ─── SubHeader ─── */

function SubHeader({ label, onSortClick }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 14,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>{label}</div>
      <button
        onClick={onSortClick}
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 10,
          width: 34,
          height: 34,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "rgba(255,255,255,0.6)",
        }}
      >
        <SortIcon />
      </button>
    </div>
  );
}

/* ─── RewardsAvailable Page ─── */

export function RewardsAvailable() {
  const [search, setSearch] = useState("");
  const [sortOpen, setSortOpen] = useState(false);
  const [activeSort, setActiveSort] = useState("rewards");

  const rewardCards = MOCK_CARDS.filter(
    (c) =>
      c.stamps >= c.total &&
      c.business.toLowerCase().includes(search.toLowerCase())
  );

  const totalRewards = rewardCards.length;
  const totalCards = MOCK_CARDS.filter((c) => c.stamps >= c.total).length;

  const giftIcon = (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );

  return (
    <PageShell>
      <PageHeader
        title="Rewards Available"
        sub="利用可能な報酬"
        onBack={() => window.history.back()}
      />

      <SubHeader
        label={`${totalRewards} Reward${totalRewards !== 1 ? "s" : ""} / ${totalCards} Card${totalCards !== 1 ? "s" : ""}`}
        onSortClick={() => setSortOpen(true)}
      />

      <SearchBar value={search} onChange={setSearch} />

      {rewardCards.length > 0 ? (
        rewardCards.map((card) => <StampCard key={card.id} card={card} />)
      ) : (
        <EmptyState
          icon={giftIcon}
          title="No rewards available yet"
          sub="まだ報酬がありません"
        />
      )}

      <SortSheet
        open={sortOpen}
        onClose={() => setSortOpen(false)}
        activeSort={activeSort}
        onSelect={setActiveSort}
      />
    </PageShell>
  );
}

/* ─── ExpiringStamps Page ─── */

export function ExpiringStamps() {
  const [search, setSearch] = useState("");
  const [sortOpen, setSortOpen] = useState(false);
  const [activeSort, setActiveSort] = useState("expiring");

  const expiringCards = MOCK_CARDS.filter(
    (c) =>
      c.expiringStamps > 0 &&
      c.daysToExpiry <= 7 &&
      c.business.toLowerCase().includes(search.toLowerCase())
  );

  const totalStamps = expiringCards.reduce((sum, c) => sum + c.expiringStamps, 0);
  const totalCards = MOCK_CARDS.filter((c) => c.expiringStamps > 0 && c.daysToExpiry <= 7).length;

  const clockIcon = (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  return (
    <PageShell>
      <PageHeader
        title="Expiring Stamps"
        sub="期限切れスタンプ"
        onBack={() => window.history.back()}
      />

      <SubHeader
        label={`${totalStamps} Stamp${totalStamps !== 1 ? "s" : ""} / ${totalCards} Card${totalCards !== 1 ? "s" : ""}`}
        onSortClick={() => setSortOpen(true)}
      />

      <SearchBar value={search} onChange={setSearch} />

      {expiringCards.length > 0 ? (
        expiringCards.map((card) => <StampCard key={card.id} card={card} />)
      ) : (
        <EmptyState
          icon={clockIcon}
          title="No stamps expiring soon"
          sub="期限切れスタンプはありません"
        />
      )}

      <SortSheet
        open={sortOpen}
        onClose={() => setSortOpen(false)}
        activeSort={activeSort}
        onSelect={setActiveSort}
      />
    </PageShell>
  );
}
