import { useState } from "react";
import { PageShell, PageHeader, EmptyState } from "../components/shared/index.jsx";

const NOTIFS = [
  { id: 1, type: "stamp",   title: "Stamp earned",         body: "Hush Coffeehouse — 8/10 stamps collected",      time: "2h ago",  read: false },
  { id: 2, type: "expiry",  title: "Stamps expiring soon", body: "Bookworm Café — 2 stamps expire in 7 days",     time: "1d ago",  read: false },
  { id: 3, type: "reward",  title: "Reward unlocked!",     body: "Ramen Ichiban — Free Ramen is ready to claim",  time: "2d ago",  read: true  },
  { id: 4, type: "promo",   title: "Double stamp day",     body: "Serenity Massage — Double stamps this weekend", time: "3d ago",  read: true  },
  { id: 5, type: "stamp",   title: "Stamp earned",         body: "Sushi Zen — 5/10 stamps collected",             time: "5d ago",  read: true  },
];

const TYPE_CONFIG = {
  stamp:  { color: "#e8d5a3", bg: "rgba(232,213,163,0.12)", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> },
  expiry: { color: "#f87171", bg: "rgba(248,113,113,0.12)", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg> },
  reward: { color: "#34d399", bg: "rgba(52,211,153,0.12)", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 12v10H4V12"/><rect x="2" y="7" width="20" height="5" rx="1"/><path d="M12 22V7"/></svg> },
  promo:  { color: "#d4b8f0", bg: "rgba(212,184,240,0.12)", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
};

function getGroup(time) {
  if (time.includes("h ago") || time.includes("min ago") || time === "Just now") return "Today";
  if (time.includes("1d ago")) return "This Week";
  return "Earlier";
}

export default function Notifications() {
  const [notifs, setNotifs] = useState(NOTIFS);
  const unread = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(n => n.map(item => ({ ...item, read: true })));

  const groups = [];
  const groupOrder = ["Today", "This Week", "Earlier"];
  const grouped = {};
  notifs.forEach(n => {
    const g = getGroup(n.time);
    if (!grouped[g]) grouped[g] = [];
    grouped[g].push(n);
  });

  return (
    <PageShell navActive="home">
      <PageHeader
        title="Notifications"
        sub="通知"
        onBack={() => window.history.back()}
        right={unread > 0 && (
          <button onClick={markAllRead} style={{ background: "none", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", borderRadius: 10, padding: "5px 12px", fontSize: 11, cursor: "pointer" }}>
            Mark all read
          </button>
        )}
      />

      {unread > 0 && (
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>
          {unread} unread · 未読
        </div>
      )}

      {notifs.length === 0 ? (
        <EmptyState
          icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>}
          title="No notifications / 通知なし"
          sub="Stamp alerts, expiry warnings and reward unlocks will appear here."
        />
      ) : (
        groupOrder.map(group => {
          const items = grouped[group];
          if (!items || items.length === 0) return null;
          return (
            <div key={group}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, marginTop: 8 }}>{group}</div>
              {items.map(n => {
                const cfg = TYPE_CONFIG[n.type];
                return (
                  <div key={n.id} onClick={() => setNotifs(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item))} style={{ display: "flex", gap: 14, padding: "14px 16px", borderRadius: 16, marginBottom: 8, background: n.read ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.08)", border: `1px solid ${n.read ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.14)"}`, borderLeft: !n.read ? "3px solid #F59E0B" : "3px solid transparent", cursor: "pointer", transition: "all 0.2s ease", animation: "fadeIn 0.3s ease" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 11, background: cfg.bg, color: cfg.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {cfg.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <div style={{ fontSize: 13, fontWeight: n.read ? 500 : 700, color: "white" }}>{n.title}</div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>{n.time}</div>
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 3, lineHeight: 1.4 }}>{n.body}</div>
                    </div>
                    {!n.read && <div style={{ width: 7, height: 7, borderRadius: "50%", background: cfg.color, flexShrink: 0, marginTop: 6 }} />}
                  </div>
                );
              })}
            </div>
          );
        })
      )}
    </PageShell>
  );
}
