import { BG_IMAGE, GLOBAL_STYLES, BottomNav } from "../components/shared/index.jsx";

// Shared error shell — no bottom nav, centred content
function ErrorShell({ children, showNav = false, navActive }) {
  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 1, background: "rgba(0,0,0,0.6)" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 360, padding: "32px 28px", textAlign: "center", boxSizing: "border-box" }}>
        {children}
      </div>
      {showNav && <BottomNav active={navActive} />}
      <style>{GLOBAL_STYLES}</style>
    </div>
  );
}

function ErrorIcon({ children, color = "#f87171", bg = "rgba(248,113,113,0.12)" }) {
  return (
    <div style={{ width: 72, height: 72, borderRadius: 20, background: bg, border: `1px solid ${color}33`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", color }}>
      {children}
    </div>
  );
}

function ErrorBody({ title, sub, children }) {
  return (
    <>
      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8, letterSpacing: -0.3 }}>{title}</div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, marginBottom: 28 }}>{sub}</div>
      {children}
    </>
  );
}

function Btn({ label, onClick, secondary = false }) {
  return (
    <button onClick={onClick} style={{ width: "100%", padding: "14px", borderRadius: 14, border: secondary ? "1px solid rgba(255,255,255,0.15)" : "none", background: secondary ? "rgba(255,255,255,0.07)" : "linear-gradient(135deg, #F59E0B, #D97706)", color: secondary ? "rgba(255,255,255,0.6)" : "white", fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 10, boxShadow: secondary ? "none" : "0 6px 20px rgba(245,158,11,0.3)" }}>
      {label}
    </button>
  );
}

// ── 1. Merchant Plan Expired ──────────────────────────────────
export function MerchantPlanExpired() {
  return (
    <ErrorShell>
      <ErrorIcon color="#f87171" bg="rgba(248,113,113,0.12)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><line x1="12" y1="16" x2="12" y2="16" strokeWidth="2.5"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="Reward unavailable"
        sub="This business's merchant plan has expired. Your stamps are safe and your reward will be available again once they renew."
      >
        <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 16px", marginBottom: 24, fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>
          Your stamps and progress have been preserved. · スタンプと進捗は保存されています。
        </div>
        <Btn label="Back to My Cards · カードに戻る" onClick={() => window.location.href = "/MyCards"} />
        <Btn label="Contact business" secondary onClick={() => {}} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 2. Business Inactive ──────────────────────────────────────
export function BusinessInactive() {
  return (
    <ErrorShell showNav navActive="cards">
      <ErrorIcon color="#888" bg="rgba(255,255,255,0.06)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeDasharray="4 2"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="Business no longer active"
        sub="This business is no longer on Hush Loyalty. Your stamps are preserved for 90 days in case they return."
      >
        <Btn label="Explore other businesses" onClick={() => window.location.href = "/Explore"} />
        <Btn label="Back · 戻る" secondary onClick={() => window.history.back()} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 3. Stamps Expired ─────────────────────────────────────────
export function StampsExpired() {
  return (
    <ErrorShell showNav navActive="cards">
      <ErrorIcon color="#f87171" bg="rgba(248,113,113,0.1)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/><line x1="4.22" y1="4.22" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="Some stamps have expired"
        sub="2 stamps on your Bookworm Café card expired on 10 Apr 2026. Your remaining 1 stamp is still valid."
      >
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {[{ n: 2, lbl: "Expired", color: "#f87171" }, { n: 1, lbl: "Remaining", color: "#F59E0B" }].map(s => (
            <div key={s.lbl} style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 8px" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.n}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
        <Btn label="Back to My Cards" onClick={() => window.location.href = "/MyCards"} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 4. QR Scan Failed ─────────────────────────────────────────
export function ScanFailed() {
  return (
    <ErrorShell>
      <ErrorIcon color="#f87171" bg="rgba(248,113,113,0.1)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><line x1="14" y1="14" x2="21" y2="21"/><line x1="21" y1="14" x2="14" y2="21"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="QR code not recognised"
        sub="This code doesn't match any business on Hush Loyalty. Make sure you're scanning a valid Hush Loyalty merchant QR code."
      >
        <Btn label="Try again · もう一度" onClick={() => window.location.href = "/Scan"} />
        <Btn label="Enter code manually" secondary onClick={() => {}} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 5. Offline ────────────────────────────────────────────────
export function Offline() {
  return (
    <ErrorShell>
      <ErrorIcon color="#888" bg="rgba(255,255,255,0.06)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="2.5"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="No connection"
        sub="You're offline. Your cards and QR code are still available, but you won't be able to earn new stamps until you reconnect."
      >
        <div style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 14, padding: "12px 16px", marginBottom: 24, fontSize: 12, color: "rgba(52,211,153,0.8)" }}>
          ✓ Cards cached — viewable offline · オフラインでも閲覧可能
        </div>
        <Btn label="Retry connection · 再接続" onClick={() => window.location.reload()} />
        <Btn label="View My Cards" secondary onClick={() => window.location.href = "/MyCards"} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 6. Already Stamped Today ──────────────────────────────────
export function AlreadyStampedToday() {
  return (
    <ErrorShell>
      <ErrorIcon color="#F59E0B" bg="rgba(245,158,11,0.1)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="Already stamped today"
        sub="Hush Coffeehouse allows one stamp per visit. Your next stamp will be available on your next visit."
      >
        <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 14, padding: "12px 16px", marginBottom: 24, fontSize: 13, color: "#F59E0B" }}>
          Come back tomorrow! · また明日ね
        </div>
        <Btn label="Back to My Cards" onClick={() => window.location.href = "/MyCards"} />
      </ErrorBody>
    </ErrorShell>
  );
}

// ── 7. 404 Not Found ─────────────────────────────────────────
export function NotFound() {
  return (
    <ErrorShell>
      <div style={{ fontSize: 72, fontWeight: 900, color: "rgba(255,255,255,0.08)", letterSpacing: -4, marginBottom: 8 }}>404</div>
      <ErrorIcon color="#d4b8f0" bg="rgba(212,184,240,0.1)">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11" opacity="0.5"/></svg>
      </ErrorIcon>
      <ErrorBody
        title="Page not found"
        sub="The page you're looking for doesn't exist or may have moved. · お探しのページが見つかりませんでした。"
      >
        <Btn label="Go home · ホームへ" onClick={() => window.location.href = "/Home"} />
      </ErrorBody>
    </ErrorShell>
  );
}
