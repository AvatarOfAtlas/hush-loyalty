import { useState } from "react";
import { PageShell, PageHeader } from "../components/shared/index.jsx";

export default function EditProfile() {
  const [form, setForm] = useState({ name: "Atlas", email: "atlas@email.com", phone: "" });
  const [saved, setSaved] = useState(false);

  const handle = (k, v) => { setForm(f => ({ ...f, [k]: v })); setSaved(false); };
  const save = () => { setSaved(true); setTimeout(() => window.history.back(), 800); };

  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "13px 16px", color: "white", fontSize: 15, outline: "none", boxSizing: "border-box", fontFamily: "'Inter', sans-serif" };
  const labelStyle = { fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8, display: "block", fontFamily: "'Noto Sans JP', sans-serif" };

  return (
    <PageShell navActive="profile">
      <PageHeader title="Edit Profile" sub="プロフィール編集" onBack={() => window.history.back()} />

      {/* Avatar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 36 }}>
        <div style={{ width: 84, height: 84, borderRadius: "50%", background: "linear-gradient(135deg, #5c2940, #3d1a2e)", border: "3px solid rgba(245,158,11,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800, color: "#f5c6d8", marginBottom: 12 }}>
          {form.name.charAt(0).toUpperCase()}
        </div>
        <button style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.5)", borderRadius: 10, padding: "5px 16px", fontSize: 12, cursor: "pointer" }}>
          Change photo · 写真を変更
        </button>
      </div>

      {/* Fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 32 }}>
        <div>
          <label style={labelStyle}>Name · お名前</label>
          <input style={inputStyle} value={form.name} onChange={e => handle("name", e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <label style={labelStyle}>Email · メールアドレス</label>
          <input style={inputStyle} type="email" value={form.email} onChange={e => handle("email", e.target.value)} placeholder="your@email.com" />
        </div>
        <div>
          <label style={labelStyle}>Phone · 電話番号</label>
          <input style={inputStyle} type="tel" value={form.phone} onChange={e => handle("phone", e.target.value)} placeholder="+61 000 000 000" />
        </div>
      </div>

      <button onClick={save} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", background: saved ? "rgba(52,211,153,0.2)" : "linear-gradient(135deg, #F59E0B, #D97706)", color: saved ? "#34d399" : "white", fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "all 0.3s ease", boxShadow: saved ? "none" : "0 6px 24px rgba(245,158,11,0.35)" }}>
        {saved ? "✓ Saved" : "Save Changes · 保存"}
      </button>
    </PageShell>
  );
}
