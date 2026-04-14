import { useState } from "react";
import { PageShell, PageHeader } from "../components/shared/index.jsx";

const TRANSACTIONS = [
  // April 2026
  { id: 1,  date: "2026-04-12", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 2,  date: "2026-04-10", business: "Sushi Zen",         initials: "SZ", color: "#0f1c2e", accent: "#e8d5a3", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 3,  date: "2026-04-08", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 4,  date: "2026-04-05", business: "Serenity Massage",  initials: "SM", color: "#0a0a0a", accent: "#d4a843", type: "redeem", stamps: 10, description: "Reward redeemed",     reward: "Free 60-min Massage" },
  { id: 5,  date: "2026-04-03", business: "Zen Tea House",     initials: "ZT", color: "#0d2e1e", accent: "#a8e6cc", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 6,  date: "2026-04-01", business: "Sushi Zen",         initials: "SZ", color: "#0f1c2e", accent: "#e8d5a3", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  // March 2026
  { id: 7,  date: "2026-03-29", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 8,  date: "2026-03-27", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "redeem", stamps: 10, description: "Reward redeemed",     reward: "Free Coffee" },
  { id: 9,  date: "2026-03-25", business: "Zen Tea House",     initials: "ZT", color: "#0d2e1e", accent: "#a8e6cc", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 10, date: "2026-03-22", business: "Sushi Zen",         initials: "SZ", color: "#0f1c2e", accent: "#e8d5a3", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 11, date: "2026-03-20", business: "Serenity Massage",  initials: "SM", color: "#0a0a0a", accent: "#d4a843", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 12, date: "2026-03-15", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 13, date: "2026-03-10", business: "Zen Tea House",     initials: "ZT", color: "#0d2e1e", accent: "#a8e6cc", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  // February 2026
  { id: 14, date: "2026-02-28", business: "Sushi Zen",         initials: "SZ", color: "#0f1c2e", accent: "#e8d5a3", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 15, date: "2026-02-20", business: "Hush Coffeehouse",  initials: "HC", color: "#5c2940", accent: "#f5c6d8", type: "redeem", stamps: 10, description: "Reward redeemed",     reward: "Free Coffee" },
  { id: 16, date: "2026-02-14", business: "Serenity Massage",  initials: "SM", color: "#0a0a0a", accent: "#d4a843", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 17, date: "2026-02-10", business: "Zen Tea House",     initials: "ZT", color: "#0d2e1e", accent: "#a8e6cc", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
  { id: 18, date: "2026-02-05", business: "Sushi Zen",         initials: "SZ", color: "#0f1c2e", accent: "#e8d5a3", type: "earn",   stamps: 1,  description: "Visit stamp",         reward: null },
];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }).toUpperCase();
}

function getMonthYear(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-AU", { month: "long", year: "numeric" });
}

function groupByMonth(transactions) {
  const groups = {};
  transactions.forEach(t => {
    const key = getMonthYear(t.date);
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });
  return groups;
}

export default function StampActivity() {
  const [filter, setFilter] = useState("all"); // all | earn | redeem

  const filtered = TRANSACTIONS.filter(t => filter === "all" || t.type === filter);
  const grouped = groupByMonth(filtered);

  const totalEarned = TRANSACTIONS.filter(t => t.type === "earn").reduce((s, t) => s + t.stamps, 0);
  const totalRedeemed = TRANSACTIONS.filter(t => t.type === "redeem").reduce((s, t) => s + t.stamps, 0);

  return (
    <PageShell navActive="home">
      <PageHeader title="Stamp Activity" sub="スタンプ履歴" onBack={() => window.history.back()} />

      {/* Summary bar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <div style={{ flex: 1, background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: 14, padding: "12px 14px" }}>
          <div style={{ fontSize: 10, color: "rgba(52,211,153,0.7)", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>Total Earned</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#34d399" }}>+{totalEarned}</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>stamps collected</div>
        </div>
        <div style={{ flex: 1, background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: 14, padding: "12px 14px" }}>
          <div style={{ fontSize: 10, color: "rgba(248,113,113,0.7)", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 }}>Total Redeemed</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#f87171" }}>-{totalRedeemed}</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 2 }}>stamps used</div>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[["all", "All"], ["earn", "Earned"], ["redeem", "Redeemed"]].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            style={{
              padding: "7px 16px", borderRadius: 20, border: "none", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Inter', sans-serif",
              background: filter === val ? "#F59E0B" : "rgba(255,255,255,0.08)",
              color: filter === val ? "white" : "rgba(255,255,255,0.5)",
              boxShadow: filter === val ? "0 4px 12px rgba(245,158,11,0.3)" : "none",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Grouped transactions */}
      {Object.entries(grouped).map(([month, txns]) => (
        <div key={month} style={{ marginBottom: 24 }}>
          {/* Month header */}
          <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 10, paddingLeft: 2 }}>
            {month}
          </div>

          {/* Transactions */}
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 16, overflow: "hidden" }}>
            {txns.map((t, i) => {
              const isEarn = t.type === "earn";
              const stampColor = isEarn ? "#34d399" : "#f87171";
              const stampBg = isEarn ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)";
              const stampBorder = isEarn ? "rgba(52,211,153,0.25)" : "rgba(248,113,113,0.25)";

              return (
                <div
                  key={t.id}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "13px 16px",
                    borderBottom: i < txns.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  {/* Business avatar */}
                  <div style={{ width: 40, height: 40, borderRadius: 11, background: t.color, border: `1px solid ${t.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: t.accent, flexShrink: 0 }}>
                    {t.initials}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {t.business}
                    </div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                      {t.reward ? `🎁 ${t.reward}` : t.description}
                    </div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", marginTop: 2 }}>
                      {formatDate(t.date)}
                    </div>
                  </div>

                  {/* Stamp count */}
                  <div style={{ background: stampBg, border: `1px solid ${stampBorder}`, borderRadius: 10, padding: "5px 10px", textAlign: "center", flexShrink: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: stampColor }}>
                      {isEarn ? "+" : "-"}{t.stamps}
                    </div>
                    <div style={{ fontSize: 9, color: stampColor, opacity: 0.7, marginTop: 1 }}>
                      {t.stamps === 1 ? "stamp" : "stamps"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>
    </PageShell>
  );
}
