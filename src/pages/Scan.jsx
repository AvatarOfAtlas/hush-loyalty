import { useState, useRef, useCallback } from "react";

const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

const MOCK_RESULT = {
  business: "Hush Coffeehouse",
  type: "Massage & Wellness",
  initials: "HC",
  color: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
  glow: "59,130,246",
  currentStamps: 8,
  totalStamps: 10,
};

// How far from TOP of screen the sheet sits (smaller = sheet taller)
// RAISED: card fully visible with check-in button above nav
const SNAP_RAISED = 220;   // top of sheet = 220px from top → sheet height ≈ 580px on 800px screen
const SNAP_FULL   = 80;    // nearly full screen
const SNAP_CLOSED = 9999;  // off screen

export default function Scan() {
  const [scanned, setScanned] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);

  // sheetTop = px from top of viewport where sheet starts (lower = taller sheet)
  const [sheetTop, setSheetTop] = useState(9999);

  const topRef = useRef(9999);
  const velRef = useRef(0);
  const rafRef = useRef(null);
  const dragRef = useRef({ active: false, startTouchY: 0, startTop: 9999, lastY: 0, lastTime: 0 });

  const setTop = useCallback((v) => {
    topRef.current = v;
    setSheetTop(v);
  }, []);

  const springTo = useCallback((target) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const STIFFNESS = 300, DAMPING = 28;
    function tick() {
      const cur = topRef.current;
      const vel = velRef.current;
      const force = STIFFNESS * (target - cur);
      const newVel = (vel + force * 0.016) * (1 - DAMPING * 0.016);
      const newTop = cur + newVel * 0.016;
      velRef.current = newVel;
      topRef.current = newTop;
      setSheetTop(newTop);
      if (Math.abs(newTop - target) < 0.5 && Math.abs(newVel) < 0.5) {
        topRef.current = target;
        velRef.current = 0;
        setSheetTop(target);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  function handleScan() {
    setScanned(true);
    topRef.current = 9999;
    velRef.current = 0;
    setSheetTop(9999);
    setTimeout(() => springTo(SNAP_RAISED), 30);
  }

  function dismiss() {
    velRef.current = 0;
    springTo(SNAP_CLOSED);
    setTimeout(() => { setScanned(false); setCheckedIn(false); setTop(9999); }, 400);
  }

  function onTouchStart(e) {
    e.stopPropagation();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    velRef.current = 0;
    const y = e.touches[0].clientY;
    dragRef.current = { active: true, startTouchY: y, startTop: topRef.current, lastY: y, lastTime: Date.now() };
  }

  function onTouchMove(e) {
    e.stopPropagation();
    if (!dragRef.current.active) return;
    const y = e.touches[0].clientY;
    const dy = y - dragRef.current.startTouchY; // positive = dragging down (sheet shrinks)
    const now = Date.now();
    const dt = Math.max(now - dragRef.current.lastTime, 1);
    velRef.current = ((y - dragRef.current.lastY) / dt) * 1000;
    dragRef.current.lastY = y;
    dragRef.current.lastTime = now;

    let next = dragRef.current.startTop + dy;
    // Rubber band past full
    if (next < SNAP_FULL) next = SNAP_FULL + (next - SNAP_FULL) * 0.15;
    // Rubber band below raised
    if (next > SNAP_RAISED + 100) next = SNAP_RAISED + 100 + (next - SNAP_RAISED - 100) * 0.2;

    topRef.current = next;
    setSheetTop(next);
  }

  function onTouchEnd(e) {
    e.stopPropagation();
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    const vel = velRef.current; // positive = moving down

    if (vel < -300) { springTo(SNAP_FULL); return; }      // fast flick up → full
    if (vel > 300) {                                        // fast flick down
      if (topRef.current > SNAP_RAISED + 60) { dismiss(); return; }
      springTo(SNAP_RAISED); return;
    }
    // Snap to nearest
    const cur = topRef.current;
    const snaps = [SNAP_FULL, SNAP_RAISED, SNAP_RAISED + 160];
    const nearest = snaps.reduce((a, b) => Math.abs(cur - a) < Math.abs(cur - b) ? a : b);
    if (nearest > SNAP_RAISED + 100) { dismiss(); return; }
    springTo(nearest);
  }

  const clampedTop = Math.min(Math.max(sheetTop, SNAP_FULL), 9999);

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", overflow: "hidden" }}>

      {/* Camera BG */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center", filter: scanned ? "blur(4px) brightness(0.45)" : "none", transition: "filter 0.4s ease" }} />

      {/* Vignette */}
      {!scanned && <div style={{ position: "fixed", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 70% 55% at 50% 42%, transparent 0%, rgba(0,0,0,0.65) 100%)", pointerEvents: "none" }} />}

      {/* Scan frame */}
      {!scanned && (
        <div style={{ position: "fixed", zIndex: 2, top: "50%", left: "50%", transform: "translate(-50%, -58%)", width: 240, height: 240 }}>
          {[
            { top: 0, left: 0, borderTop: "3px solid rgba(255,255,255,0.9)", borderLeft: "3px solid rgba(255,255,255,0.9)", borderRadius: "10px 0 0 0" },
            { top: 0, right: 0, borderTop: "3px solid rgba(255,255,255,0.9)", borderRight: "3px solid rgba(255,255,255,0.9)", borderRadius: "0 10px 0 0" },
            { bottom: 0, left: 0, borderBottom: "3px solid rgba(255,255,255,0.9)", borderLeft: "3px solid rgba(255,255,255,0.9)", borderRadius: "0 0 0 10px" },
            { bottom: 0, right: 0, borderBottom: "3px solid rgba(255,255,255,0.9)", borderRight: "3px solid rgba(255,255,255,0.9)", borderRadius: "0 0 10px 0" },
          ].map((s, i) => <div key={i} style={{ position: "absolute", width: 32, height: 32, ...s }} />)}
          <div style={{ position: "absolute", left: 8, right: 8, height: 2, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.9), transparent)", boxShadow: "0 0 10px rgba(245,158,11,0.6)", animation: "scanLine 2s ease-in-out infinite" }} />
        </div>
      )}

      {/* Hint */}
      {!scanned && (
        <div style={{ position: "fixed", zIndex: 2, top: "calc(50% + 70px)", left: "50%", transform: "translateX(-50%)", textAlign: "center", whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>Point camera at a QR code</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 3 }}>QRコードにカメラを向けてください</div>
        </div>
      )}

      {/* Scan button */}
      {!scanned && (
        <div style={{ position: "fixed", bottom: 110, left: 0, right: 0, zIndex: 10, display: "flex", justifyContent: "center" }}>
          <button onClick={handleScan} style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: "3px solid rgba(255,255,255,0.5)", boxShadow: "0 0 0 6px rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.4)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/>
            </svg>
          </button>
        </div>
      )}

      {/* ── SHEET ── positioned by top value, extends to bottom of screen */}
      {scanned && (
        <>
          {/* Dismiss backdrop - behind sheet only */}
          <div style={{ position: "fixed", inset: 0, zIndex: 18 }} onClick={dismiss} />

          <div
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            style={{
              position: "fixed",
              top: clampedTop,
              left: 0, right: 0, bottom: 0,
              zIndex: 20,
              background: "rgba(8,14,36,0.92)",
              backdropFilter: "blur(48px) saturate(180%)",
              WebkitBackdropFilter: "blur(48px) saturate(180%)",
              borderRadius: "28px 28px 0 0",
              border: "1px solid rgba(255,255,255,0.14)",
              borderBottom: "none",
              boxShadow: "0 -12px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.18)",
              display: "flex",
              flexDirection: "column",
              touchAction: "none",
            }}
          >
            {/* ── Draggable handle area ── at the very top of the sheet */}
            <div
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              style={{ padding: "14px 0 10px", display: "flex", justifyContent: "center", alignItems: "center", cursor: "grab", flexShrink: 0 }}
            >
              <div style={{ width: 40, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.3)" }} />
            </div>

            {/* ── Scrollable content ── */}
            <div style={{ flex: 1, overflowY: "auto", padding: "4px 24px 120px" }} className="no-scrollbar">

              {/* Business row */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                <div style={{ width: 54, height: 54, borderRadius: 16, flexShrink: 0, background: MOCK_RESULT.color, boxShadow: `0 0 20px rgba(${MOCK_RESULT.glow},0.45)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, border: "1px solid rgba(255,255,255,0.2)" }}>{MOCK_RESULT.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 19, fontWeight: 800 }}>{MOCK_RESULT.business}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{MOCK_RESULT.type}</div>
                </div>
                <div style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(52,211,153,0.15)", border: "1.5px solid rgba(52,211,153,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              </div>

              {/* Stamp progress */}
              <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: "16px", marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>Stamp progress</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#F59E0B" }}>{MOCK_RESULT.currentStamps} / {MOCK_RESULT.totalStamps}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {Array.from({ length: MOCK_RESULT.totalStamps }).map((_, i) => (
                    <div key={i} style={{ flex: 1, height: 7, borderRadius: 4, background: i < MOCK_RESULT.currentStamps ? "linear-gradient(90deg,#F59E0B,#FBBF24)" : "rgba(255,255,255,0.1)", boxShadow: i < MOCK_RESULT.currentStamps ? "0 0 6px rgba(245,158,11,0.5)" : "none" }} />
                  ))}
                </div>
              </div>

              {/* Check in */}
              <button
                onClick={(e) => { e.stopPropagation(); setCheckedIn(true); }}
                style={{ width: "100%", padding: "17px", borderRadius: 18, border: "none", cursor: "pointer", background: checkedIn ? "rgba(52,211,153,0.18)" : "linear-gradient(135deg,#F59E0B,#D97706)", boxShadow: checkedIn ? "0 0 0 1.5px rgba(52,211,153,0.5)" : "0 6px 24px rgba(245,158,11,0.45)", color: checkedIn ? "#34d399" : "white", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.3s ease" }}
              >
                {checkedIn
                  ? <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Checked In</>
                  : "Check In"
                }
              </button>

            </div>
          </div>
        </>
      )}

      <BottomNav active="scan" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&display=swap');
        * { box-sizing: border-box; } body { margin: 0; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes scanLine {
          0%   { top: 8px; opacity: 1; }
          48%  { top: calc(100% - 8px); opacity: 1; }
          50%  { opacity: 0; } 52% { top: 8px; opacity: 0; }
          55%  { opacity: 1; } 100% { top: 8px; opacity: 1; }
        }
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
        <div style={{ position: "relative", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(48px) saturate(200%)", WebkitBackdropFilter: "blur(48px) saturate(200%)", borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "10px 6px", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 8px 40px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.3) inset" }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 30%, rgba(200,220,255,0.4) 55%, rgba(255,255,255,0.55) 70%, transparent)", borderRadius: 1, pointerEvents: "none" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 36, background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(120,160,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          {tabs.map(tab => {
            const isActive = active === tab.id;
            return (
              <a key={tab.id} href={tab.href} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "6px 10px", borderRadius: 24, textDecoration: "none", color: isActive ? "#F59E0B" : "rgba(255,255,255,0.5)", background: isActive ? "rgba(245,158,11,0.12)" : "transparent", transition: "all 0.25s ease" }}>
                {isActive && <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)", borderRadius: 1 }} />}
                <span style={{ filter: isActive ? "drop-shadow(0 0 7px rgba(245,158,11,0.9))" : "none", transition: "filter 0.25s ease" }}>{navIcons[tab.id]}</span>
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
