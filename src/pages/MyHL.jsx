import { useState } from "react";

const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

const IcoShare = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>;
const IcoGrid  = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
const IcoStar  = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="white" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

// Simple inline QR
function QRCode({ size = 180 }) {
  const cells = [
    "111111101001011111110","100000101100010000010","101110101011010111010","101110100110010111010",
    "101110101001010111010","100000100110010000010","111111101010111111110","000000001101000000000",
    "011011110110101101110","100101001011010010010","010110110100101101100","001001001001010100110",
    "110100110010101001010","000000001010110001100","111111101110010110010","100000101001001010100",
    "101110100110110110010","101110101011001001100","101110101100110100010","100000100101001101010",
    "111111101001011011110",
  ];
  const cs = size / 21;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="white" rx="8"/>
      {cells.map((row, r) => row.split("").map((c, i) => c === "1" ? <rect key={`${r}-${i}`} x={i*cs+1} y={r*cs+1} width={cs-0.5} height={cs-0.5} fill="#0f172a" rx="0.5"/> : null))}
    </svg>
  );
}

export default function MyHL() {
  const [brightness, setBrightness] = useState(false);
  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: "0 24px 100px", overflowY: "auto", height: "100vh", boxSizing: "border-box" }} className="no-scrollbar">

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "max(24px, env(safe-area-inset-top))", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800 }}>My QR</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", fontFamily: "'Noto Sans JP', sans-serif" }}>QRコード</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[IcoGrid, IcoShare].map((Icon, i) => (
              <div key={i} style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.18)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon />
              </div>
            ))}
          </div>
        </div>

        {/* Membership Card */}
        <div style={{ background: "linear-gradient(135deg, #1E3A5F 0%, #2563EB 40%, #1E3A5F 100%)", borderRadius: 24, padding: "28px 24px", marginBottom: 28, position: "relative", overflow: "hidden", boxShadow: "0 16px 48px rgba(37,99,235,0.3)", border: "1px solid rgba(255,255,255,0.15)" }}>
          <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)" }} />
          <div style={{ position: "absolute", bottom: -40, left: -40, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)" }} />
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)", borderRadius: "24px 24px 0 0" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IcoStar />
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 1.5, textTransform: "uppercase" }}>Member Since / メンバー登録日</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>Mar 2026</div>
            </div>
          </div>

          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Membership ID</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: "#F59E0B" }}>C00026021545</div>

          <div style={{ position: "absolute", bottom: 20, right: 20, width: 40, height: 30, borderRadius: 6, background: "linear-gradient(135deg, rgba(245,158,11,0.4), rgba(245,158,11,0.1))", border: "1px solid rgba(245,158,11,0.3)" }} />
        </div>

        {/* Instruction */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>Let merchant scan your QR code</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 4, fontFamily: "'Noto Sans JP', sans-serif" }}>QRコードをスキャンしてもらう</div>
        </div>

        {/* QR Code */}
        <div style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 24, padding: 28, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ background: "white", borderRadius: 16, padding: 16 }}>
            <QRCode size={180} />
          </div>
        </div>

      {/* Brightness booster */}
        <button
          onClick={() => setBrightness(b => !b)}
          style={{ marginTop: 20, width: "100%", background: brightness ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.06)", border: `1px solid ${brightness ? "rgba(245,158,11,0.4)" : "rgba(255,255,255,0.12)"}`, borderRadius: 16, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", color: "white", backdropFilter: "blur(16px)", transition: "all 0.2s ease" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={brightness ? "#F59E0B" : "rgba(255,255,255,0.5)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: brightness ? "#F59E0B" : "rgba(255,255,255,0.8)" }}>
              {brightness ? "Brightness boosted" : "Boost brightness for scanning"}
            </div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 2 }}>明るさを上げてスキャンしやすくする</div>
          </div>
        </button>

      </div>

      <BottomNav active="myqr" />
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
