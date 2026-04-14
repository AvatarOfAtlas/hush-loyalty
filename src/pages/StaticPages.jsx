import { useState } from "react";
import { PageShell, PageHeader, GlassSection } from "../components/shared/index.jsx";

// ── FAQ ───────────────────────────────────────────────────────
const FAQ_ITEMS = [
  { q: "How do I earn stamps?",            a: "Visit a participating business and ask them to scan your QR code from the My QR page. Each eligible visit earns one stamp." },
  { q: "How do I redeem a reward?",        a: "Once you have enough stamps, tap 'Claim Reward' on your card. Show the confirmation screen to the business." },
  { q: "Do stamps expire?",               a: "Stamp expiry is set by each individual business. Check your card's expiry date in My Cards. You'll receive a warning before they expire." },
  { q: "What if a business closes?",       a: "If a business leaves the platform, your card will be marked as inactive. Your stamps are preserved for 90 days in case the business returns." },
  { q: "Is my data private?",             a: "Yes. We do not sell your data to third parties. Businesses only see stamp counts — not your personal information. See our Privacy Policy for full details." },
  { q: "Can I have multiple cards?",       a: "Yes. You can hold loyalty cards for as many participating businesses as you like." },
  { q: "How do I refer a business?",       a: "Go to Profile and tap 'Refer a New Business'. We'll reach out to them on your behalf." },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", background: "none", border: "none", padding: "14px 0", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: "white", lineHeight: 1.4 }}>{item.q}</div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s ease", flexShrink: 0 }}><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      {open && <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, paddingBottom: 14, animation: "fadeIn 0.2s ease" }}>{item.a}</div>}
    </div>
  );
}

export function FAQ() {
  return (
    <PageShell navActive="profile">
      <PageHeader title="FAQ" sub="よくある質問" onBack={() => window.history.back()} />
      <GlassSection>
        {FAQ_ITEMS.map((item, i) => <FAQItem key={i} item={item} />)}
      </GlassSection>
      <div style={{ textAlign: "center", paddingTop: 8 }}>
        <button onClick={() => window.location.href = "/Feedback"} style={{ background: "none", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", borderRadius: 12, padding: "10px 20px", fontSize: 13, cursor: "pointer" }}>
          Still need help? Contact us · お問い合わせ
        </button>
      </div>
    </PageShell>
  );
}

// ── Feedback ──────────────────────────────────────────────────
export function Feedback() {
  const [form, setForm] = useState({ type: "feedback", message: "" });
  const [sent, setSent] = useState(false);
  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "13px 16px", color: "white", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" };

  if (sent) return (
    <PageShell>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", textAlign: "center", padding: "0 32px" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Message sent</div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 32 }}>We'll get back to you within 24 hours. · ご連絡ありがとうございます。</div>
        <button onClick={() => window.history.back()} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: 14, padding: "12px 24px", fontSize: 14, cursor: "pointer" }}>Go back · 戻る</button>
      </div>
    </PageShell>
  );

  return (
    <PageShell navActive="profile">
      <PageHeader title="Feedback & Contact" sub="フィードバック" onBack={() => window.history.back()} />
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["feedback", "bug", "business"].map(t => (
          <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: form.type === t ? "1px solid rgba(245,158,11,0.6)" : "1px solid rgba(255,255,255,0.1)", background: form.type === t ? "rgba(245,158,11,0.1)" : "rgba(255,255,255,0.05)", color: form.type === t ? "#F59E0B" : "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
            {t === "bug" ? "Bug Report" : t === "business" ? "Refer Biz" : "Feedback"}
          </button>
        ))}
      </div>
      <GlassSection>
        <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder={`Write your ${form.type} here... · こちらに入力してください`} rows={6} style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }} />
      </GlassSection>
      <button onClick={() => form.message.trim() && setSent(true)} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", background: form.message.trim() ? "linear-gradient(135deg, #F59E0B, #D97706)" : "rgba(255,255,255,0.08)", color: form.message.trim() ? "white" : "rgba(255,255,255,0.25)", fontSize: 16, fontWeight: 700, cursor: form.message.trim() ? "pointer" : "default", transition: "all 0.3s ease" }}>
        Send · 送信
      </button>
    </PageShell>
  );
}

// ── Terms & Conditions ────────────────────────────────────────
export function Terms() {
  return (
    <PageShell navActive="profile">
      <PageHeader title="Terms & Conditions" sub="利用規約" onBack={() => window.history.back()} />
      <GlassSection>
        {[
          ["1. Acceptance", "By using Hush Loyalty you agree to these terms. We may update them from time to time with notice."],
          ["2. Eligibility", "You must be 18 or over to use this service."],
          ["3. Stamps & Rewards", "Stamps are issued at the discretion of participating businesses. Hush Loyalty is not responsible if a business ceases to honour rewards."],
          ["4. Account", "You are responsible for keeping your account credentials secure. Do not share your QR code with others."],
          ["5. Termination", "We reserve the right to suspend accounts that violate these terms."],
          ["6. Liability", "Hush Loyalty is provided as-is. We are not liable for any indirect or consequential damages arising from use of the app."],
          ["7. Governing Law", "These terms are governed by the laws of Victoria, Australia."],
        ].map(([heading, body]) => (
          <div key={heading} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>{heading}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{body}</div>
          </div>
        ))}
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 8 }}>Last updated: April 2026</div>
      </GlassSection>
    </PageShell>
  );
}

// ── Privacy Policy ────────────────────────────────────────────
export function PrivacyPolicy() {
  return (
    <PageShell navActive="profile">
      <PageHeader title="Privacy Policy" sub="プライバシーポリシー" onBack={() => window.history.back()} />
      <GlassSection style={{ borderColor: "rgba(52,211,153,0.2)" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#34d399", lineHeight: 1.6 }}>
          We do not sell your data. We do not share your identity with businesses. Your privacy is fundamental to what Hush Loyalty is.
        </div>
      </GlassSection>
      <GlassSection>
        {[
          ["What we collect", "Your name, email, and stamp activity. We collect the minimum required to operate the service."],
          ["What businesses see", "Only your stamp count and the date stamps were earned. Businesses never see your name, email, or any personal details."],
          ["Third parties", "We do not sell or share your personal data with any third party for marketing or advertising purposes."],
          ["Data storage", "Your data is stored securely in Australia. We use industry-standard encryption."],
          ["Your rights", "You can request a copy of your data or request deletion at any time by contacting us via the Feedback page."],
          ["Cookies", "We use minimal session cookies required to keep you logged in. No tracking cookies."],
          ["Contact", "Privacy questions can be directed to privacy@hushloyalty.com.au"],
        ].map(([heading, body]) => (
          <div key={heading} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>{heading}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{body}</div>
          </div>
        ))}
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 8 }}>Last updated: April 2026</div>
      </GlassSection>
    </PageShell>
  );
}
