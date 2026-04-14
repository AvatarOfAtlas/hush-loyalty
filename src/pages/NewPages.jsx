import { useState } from "react";
import { PageShell, PageHeader, GlassSection, BG_IMAGE, GLOBAL_STYLES, BottomNav } from "../components/shared/index.jsx";

// ── Hush Pass ─────────────────────────────────────────────────
const PASS_TIERS = [
  {
    name: "Pass Monthly",
    price: "$9.99/mo",
    color: "#0f1c2e", accent: "#e8d5a3",
    perks: ["Double stamps at all businesses", "Priority reward redemption", "Exclusive Pass-only offers", "Early access to new businesses"],
  },
  {
    name: "Pass Annual",
    price: "$79.99/yr",
    color: "#0a0a0a", accent: "#d4a843",
    badge: "Save 33%",
    perks: ["Everything in Monthly", "Free reward on signup", "Dedicated support", "Annual member gift"],
  },
];

export function HushPass() {
  const [selected, setSelected] = useState(1);

  return (
    <PageShell navActive="profile">
      <PageHeader title="Hush Pass" sub="プレミアム会員" onBack={() => window.history.back()} />

      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, maxWidth: 280, margin: "0 auto" }}>
          Unlock premium benefits across every business on Hush Loyalty.
        </div>
      </div>

      {PASS_TIERS.map((tier, i) => (
        <button key={i} onClick={() => setSelected(i)} style={{ width: "100%", background: "none", border: "none", padding: 0, cursor: "pointer", marginBottom: 12, textAlign: "left" }}>
          <div style={{ borderRadius: 18, background: tier.color, border: selected === i ? `2px solid ${tier.accent}` : "1px solid rgba(255,255,255,0.1)", padding: "20px", position: "relative", overflow: "hidden", boxShadow: selected === i ? `0 0 24px ${tier.accent}33` : "none", transition: "all 0.2s ease" }}>
            {tier.badge && <div style={{ position: "absolute", top: 16, right: 16, background: tier.accent, color: "#000", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20, letterSpacing: 0.5 }}>{tier.badge}</div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: tier.accent }}>{tier.name}</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: "white", marginTop: 4 }}>{tier.price}</div>
              </div>
              <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${tier.accent}`, background: selected === i ? tier.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 4 }}>
                {selected === i && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
              </div>
            </div>
            {tier.perks.map((p, j) => (
              <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: tier.accent, flexShrink: 0 }} />
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p}</div>
              </div>
            ))}
          </div>
        </button>
      ))}

      <button style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", background: "linear-gradient(135deg, #F59E0B, #D97706)", color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 8, boxShadow: "0 6px 24px rgba(245,158,11,0.35)" }}>
        Subscribe · サブスクリプション
      </button>
      <div style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 12 }}>Cancel anytime · いつでもキャンセル可能</div>
    </PageShell>
  );
}

// ── Gifting ───────────────────────────────────────────────────
export function Gifting() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ business: "", to: "", note: "", anonymous: true });

  const businesses = [
    { id: 1, name: "Serenity Massage", reward: "Free 60min Massage", initials: "SM", color: "#0f1c2e", accent: "#e8d5a3" },
    { id: 2, name: "Lotus Therapy",    reward: "Free Aromatherapy",  initials: "LT", color: "#1a0a2e", accent: "#d4b8f0" },
    { id: 3, name: "Zen Garden Spa",   reward: "Free Hot Stone",     initials: "ZG", color: "#0d2e1e", accent: "#a8e6cc" },
  ];

  if (step === 2) return (
    <PageShell>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", textAlign: "center", padding: "0 32px" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎁</div>
        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Gift sent!</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 32, lineHeight: 1.6 }}>
          Your gift has been sent {form.anonymous ? "anonymously" : `from you`}. They'll receive a notification to claim it.
        </div>
        <button onClick={() => window.location.href = "/Home"} style={{ background: "linear-gradient(135deg, #F59E0B, #D97706)", border: "none", color: "white", borderRadius: 14, padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Back to Home</button>
      </div>
    </PageShell>
  );

  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "13px 16px", color: "white", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" };

  return (
    <PageShell navActive="profile">
      <PageHeader title="Send a Gift" sub="ギフトを贈る" onBack={() => step > 0 ? setStep(s => s - 1) : window.history.back()} />

      {step === 0 && (
        <>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 20 }}>Choose a reward to gift · ギフトを選ぶ</div>
          {businesses.map(b => (
            <button key={b.id} onClick={() => { setForm(f => ({ ...f, business: b.name })); setStep(1); }} style={{ width: "100%", background: "none", border: "none", padding: 0, cursor: "pointer", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "16px" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: b.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: b.accent, flexShrink: 0 }}>{b.initials}</div>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{b.name}</div>
                  <div style={{ fontSize: 12, color: b.accent, marginTop: 2, opacity: 0.8 }}>🎁 {b.reward}</div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
            </button>
          ))}
        </>
      )}

      {step === 1 && (
        <>
          <GlassSection>
            <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: 16 }}>Gifting: {form.business}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>Recipient email or phone · 受取人</div>
                <input style={inputStyle} value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))} placeholder="their@email.com or +61..." />
              </div>
              <div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>Personal note (optional) · メッセージ</div>
                <input style={inputStyle} value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} placeholder="Enjoy your treatment..." />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>Send anonymously</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>匿名で送る</div>
                </div>
                <div onClick={() => setForm(f => ({ ...f, anonymous: !f.anonymous }))} style={{ width: 44, height: 26, borderRadius: 13, background: form.anonymous ? "#F59E0B" : "rgba(255,255,255,0.15)", position: "relative", cursor: "pointer", transition: "background 0.25s ease" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: form.anonymous ? 21 : 3, transition: "left 0.25s ease" }} />
                </div>
              </div>
            </div>
          </GlassSection>
          <button onClick={() => form.to.trim() && setStep(2)} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", background: form.to.trim() ? "linear-gradient(135deg, #F59E0B, #D97706)" : "rgba(255,255,255,0.08)", color: form.to.trim() ? "white" : "rgba(255,255,255,0.25)", fontSize: 16, fontWeight: 700, cursor: form.to.trim() ? "pointer" : "default", transition: "all 0.3s" }}>
            Send Gift · ギフトを送る
          </button>
        </>
      )}
    </PageShell>
  );
}

// ── Stamp Moment ──────────────────────────────────────────────
export function StampMoment() {
  const business = { name: "Hush Coffeehouse", initials: "HC", color: "#5c2940", accent: "#f5c6d8", stamps: 8, total: 10, reward: "Free Coffee" };

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: business.color }}>
      {/* Decorative circles */}
      <div style={{ position: "fixed", top: "10%", right: "-10%", width: 300, height: 300, borderRadius: "50%", background: `${business.accent}15`, pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "5%", left: "-15%", width: 250, height: 250, borderRadius: "50%", background: `${business.accent}10`, pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 40px", maxWidth: 390, width: "100%", animation: "fadeIn 0.5s ease" }}>
        {/* Stamp earned badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: `${business.accent}20`, border: `1px solid ${business.accent}44`, borderRadius: 20, padding: "6px 16px", marginBottom: 32, fontSize: 11, fontWeight: 700, color: business.accent, letterSpacing: 1, textTransform: "uppercase" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          Stamp earned · スタンプ獲得
        </div>

        {/* Big number */}
        <div style={{ fontSize: 96, fontWeight: 900, color: business.accent, lineHeight: 1, marginBottom: 4, letterSpacing: -4 }}>{business.stamps}</div>
        <div style={{ fontSize: 18, color: `${business.accent}66`, marginBottom: 32 }}>/ {business.total} stamps</div>

        {/* Business */}
        <div style={{ fontSize: 22, fontWeight: 800, color: business.accent, marginBottom: 6 }}>{business.name}</div>
        <div style={{ fontSize: 13, color: `${business.accent}66`, marginBottom: 48 }}>🎁 {business.reward} at {business.total} stamps</div>

        {/* Progress dots */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 48 }}>
          {Array.from({ length: business.total }).map((_, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: i < business.stamps ? business.accent : `${business.accent}25`, transition: "background 0.3s ease" }} />
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => window.history.back()} style={{ flex: 1, padding: "14px", borderRadius: 14, border: `1px solid ${business.accent}33`, background: `${business.accent}10`, color: business.accent, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
            Done · 完了
          </button>
          <button style={{ flex: 1, padding: "14px", borderRadius: 14, border: "none", background: business.accent, color: business.color, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            Share · シェア
          </button>
        </div>
      </div>
      <style>{GLOBAL_STYLES}</style>
    </div>
  );
}
