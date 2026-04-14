const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

// ── SVG icon set ───────────────────────────────────────────────
const Ico = {
  user:     <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  edit:     <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  faq:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  chat:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  share:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  globe:    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  doc:      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  lock:     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  signout:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  chevron:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
};

const menuItems = [
  { ico: Ico.faq,      label: "FAQ",                  sub: "よくある質問",       href: "/FAQ" },
  { ico: Ico.settings, label: "App Settings",          sub: "アプリ設定",        href: "/Settings" },
  { ico: Ico.chat,     label: "Feedback & Contact",    sub: "フィードバック",     href: "/Feedback" },
  { ico: Ico.share,    label: "Refer a New Business",  sub: "ビジネスを紹介",    href: "/ReferBusiness" },
  { ico: Ico.globe,    label: "Language",              sub: "言語",              href: "/CommonPhrase" },
  { ico: Ico.doc,      label: "Terms and Conditions",  sub: "利用規約",          href: "/Terms" },
  { ico: Ico.lock,     label: "Privacy Policy",        sub: "プライバシーポリシー", href: "/Privacy" },
  { ico: Ico.signout,  label: "Sign Out",              sub: "サインアウト",       danger: true, href: "/Login" },
];

export default function Account() {
  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: "0 24px 100px", overflowY: "auto", height: "100vh", boxSizing: "border-box" }} className="no-scrollbar">

        <div style={{ paddingTop: "max(56px, env(safe-area-inset-top))" }}>

          {/* Profile */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32, textAlign: "center" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg, #2563EB, #1E3A5F)", border: "3px solid rgba(245,158,11,0.5)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, boxShadow: "0 0 20px rgba(245,158,11,0.2)" }}>
              {Ico.user}
            </div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Atlas</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>Since Mar 2026 / <span style={{ fontSize: 11 }}>2026年3月から</span></div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>ID: C00026021545</div>
            <button onClick={() => window.location.href = "/EditProfile"} style={{ marginTop: 10, background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)", borderRadius: 20, padding: "5px 14px", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              {Ico.edit} Edit / 編集
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
            {[
              { label: "Stamp Cards", sub: "スタンプカード", value: "8" },
              { label: "Active Stamps", sub: "アクティブ", value: "31" },
              { label: "Redemptions", sub: "引き換え", value: "3" },
            ].map((stat, i) => (
              <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "12px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#F59E0B" }}>{stat.value}</div>
                <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>{stat.label}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Menu */}
          <div style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, overflow: "hidden" }}>
            {menuItems.map((item, i) => (
              <div key={i}>
                <div onClick={() => { if (item.danger) { localStorage.clear(); window.location.href = "/Login"; } else { window.location.href = item.href; } }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", cursor: "pointer" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>{item.ico}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: item.danger ? "#EF4444" : "white" }}>{item.label}</div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 1, fontFamily: "'Noto Sans JP', sans-serif" }}>{item.sub}</div>
                    </div>
                  </div>
                  {!item.danger && Ico.chevron}
                </div>
                {i < menuItems.length - 1 && <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginLeft: 58 }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="profile" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&display=swap');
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
                <span style={{ fontSize: 7, opacity: 0.5 }}>{tab.sub}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
