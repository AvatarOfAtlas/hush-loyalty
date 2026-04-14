export const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

export const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&display=swap');
  * { box-sizing: border-box; } body { margin: 0; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes fadeIn  { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
  @keyframes slideUp { from { transform:translateY(100%); } to { transform:translateY(0); } }
  @keyframes pulse   { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
`;

const NAV_TABS = [
  { id: "home",    href: "/Home",    label: "Home",     sub: "ホーム" },
  { id: "cards",   href: "/MyCards", label: "My Cards", sub: "カード" },
  { id: "scan",    href: "/Scan",    label: "Scan",     sub: "スキャン" },
  { id: "myqr",    href: "/MyHL",    label: "My QR",    sub: "QRコード" },
  { id: "profile", href: "/Profile", label: "Profile",  sub: "マイページ" },
];

const NAV_ICONS = {
  home:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  cards:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>,
  scan:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/></svg>,
  myqr:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="16" y="3" width="5" height="5" rx="0.5"/><rect x="3" y="16" width="5" height="5" rx="0.5"/><rect x="16" y="16" width="2" height="2"/><rect x="19" y="19" width="2" height="2"/><rect x="16" y="19" width="2" height="2"/><rect x="19" y="16" width="2" height="2"/></svg>,
  profile: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
};

export function BottomNav({ active }) {
  return (
    <nav style={{ position: "fixed", bottom: 16, left: 16, right: 16, zIndex: 50 }}>
      <div style={{ maxWidth: 390, margin: "0 auto" }}>
        <div style={{ position: "relative", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(48px) saturate(200%)", WebkitBackdropFilter: "blur(48px) saturate(200%)", borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "10px 6px", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 8px 40px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.3) inset" }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 30%, rgba(200,220,255,0.4) 55%, rgba(255,255,255,0.55) 70%, transparent)", borderRadius: 1, pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(120,160,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          {NAV_TABS.map(tab => {
            const isActive = active === tab.id;
            return (
              <a key={tab.id} href={tab.href} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 10px", borderRadius: 24, textDecoration: "none", color: isActive ? "#F59E0B" : "rgba(255,255,255,0.5)", background: isActive ? "rgba(245,158,11,0.12)" : "transparent", transition: "all 0.25s ease" }}>
                {isActive && <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)", borderRadius: 1 }} />}
                <span style={{ filter: isActive ? "drop-shadow(0 0 7px rgba(245,158,11,0.9))" : "none", transition: "filter 0.25s ease" }}>{NAV_ICONS[tab.id]}</span>
                <span style={{ fontSize: 9, fontWeight: isActive ? 700 : 500 }}>{tab.label}</span>
                <span style={{ fontSize: 7, opacity: 0.5 }}>{tab.sub}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

// Standard full-screen dark page shell
export function PageShell({ children, navActive, noPadding = false }) {
  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: noPadding ? 0 : "0 24px 120px", overflowY: "auto", height: "100vh", boxSizing: "border-box" }} className="no-scrollbar">
        {children}
      </div>
      {navActive && <BottomNav active={navActive} />}
      <style>{GLOBAL_STYLES}</style>
    </div>
  );
}

// Standard page header with title + Japanese subtitle
export function PageHeader({ title, sub, right, onBack }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "max(24px, env(safe-area-inset-top))", marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {onBack && (
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: "50%", width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
        )}
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>{title}</div>
          {sub && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 2 }}>{sub}</div>}
        </div>
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}

// Glass card container — used for sections
export function GlassSection({ children, style = {} }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "18px 20px", marginBottom: 12, ...style }}>
      {children}
    </div>
  );
}

// Row item used in settings/menu lists
export function MenuRow({ icon, label, sub, right, danger = false, onClick }) {
  return (
    <button onClick={onClick} style={{ width: "100%", background: "none", border: "none", cursor: onClick ? "pointer" : "default", padding: "13px 0", display: "flex", alignItems: "center", gap: 14, borderBottom: "1px solid rgba(255,255,255,0.07)", textAlign: "left" }}>
      {icon && <div style={{ width: 32, height: 32, borderRadius: 10, background: danger ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: danger ? "#f87171" : "white" }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 1 }}>{sub}</div>}
      </div>
      {right !== undefined ? right : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      )}
    </button>
  );
}

// Empty state
export function EmptyState({ icon, title, sub, cta, onCta }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 32px", textAlign: "center", animation: "fadeIn 0.3s ease" }}>
      <div style={{ marginBottom: 20, opacity: 0.4 }}>{icon}</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, maxWidth: 240, marginBottom: cta ? 24 : 0 }}>{sub}</div>
      {cta && (
        <button onClick={onCta} style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", color: "#F59E0B", borderRadius: 12, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          {cta}
        </button>
      )}
    </div>
  );
}
