import { PageShell, PageHeader, EmptyState, GlassSection } from "../components/shared/index.jsx";

const HISTORY = [
  { id: 1, business: "Hush Coffeehouse",  reward: "Free Coffee",          date: "12 Apr 2026", initials: "HC", color: "#5c2940",  accent: "#f5c6d8" },
  { id: 2, business: "Sushi Zen",         reward: "Free Dessert",         date: "3 Apr 2026",  initials: "SZ", color: "#0f1c2e",  accent: "#e8d5a3" },
  { id: 3, business: "Serenity Massage",  reward: "Free 60min Massage",   date: "28 Mar 2026", initials: "SM", color: "#0a0a0a",  accent: "#d4a843" },
  { id: 4, business: "Zen Tea House",     reward: "Free Matcha",          date: "14 Mar 2026", initials: "ZT", color: "#0d2e1e",  accent: "#a8e6cc" },
  { id: 5, business: "Hush Coffeehouse",  reward: "Free Coffee",          date: "2 Mar 2026",  initials: "HC", color: "#5c2940",  accent: "#f5c6d8" },
];

export default function RewardHistory() {
  return (
    <PageShell navActive="profile">
      <PageHeader title="Reward History" sub="特典履歴" onBack={() => window.history.back()} />

      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 20 }}>
        {HISTORY.length} reward{HISTORY.length !== 1 ? "s" : ""} redeemed · 引き換え済み
      </div>

      {HISTORY.length === 0 ? (
        <EmptyState
          icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v10H4V12"/><rect x="2" y="7" width="20" height="5" rx="1"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>}
          title="No rewards yet"
          sub="Rewards you redeem at businesses will appear here."
          cta="Explore businesses"
          onCta={() => window.location.href = "/Explore"}
        />
      ) : (
        HISTORY.map((item, i) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 16, padding: "14px 16px", marginBottom: 10, animation: "fadeIn 0.3s ease" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: item.color, border: `1px solid ${item.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: item.accent, flexShrink: 0 }}>
              {item.initials}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "white", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.business}</div>
              <div style={{ fontSize: 12, color: item.accent, marginTop: 2, opacity: 0.85 }}>🎁 {item.reward}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{item.date}</div>
            </div>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </div>
        ))
      )}
    </PageShell>
  );
}
