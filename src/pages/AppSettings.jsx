import { useState } from "react";
import { PageShell, PageHeader, GlassSection } from "../components/shared/index.jsx";

function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{ width: 44, height: 26, borderRadius: 13, background: on ? "#F59E0B" : "rgba(255,255,255,0.15)", position: "relative", cursor: "pointer", transition: "background 0.25s ease", flexShrink: 0 }}>
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: on ? 21 : 3, transition: "left 0.25s ease", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
    </div>
  );
}

function SettingRow({ label, sub, value, onChange }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, marginBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>{sub}</div>}
      </div>
      <Toggle on={value} onChange={onChange} />
    </div>
  );
}

export default function AppSettings() {
  const [s, setS] = useState({ pushNotifs: true, stampAlerts: true, expiryWarnings: true, promos: false, biometric: false, privateMode: true, analytics: false });
  const set = (k) => (v) => setS(prev => ({ ...prev, [k]: v }));

  return (
    <PageShell navActive="profile">
      <PageHeader title="App Settings" sub="アプリ設定" onBack={() => window.history.back()} />

      <GlassSection>
        <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 }}>Notifications · <span style={{ fontFamily: "'Noto Sans JP', sans-serif", textTransform: "none" }}>通知</span></div>
        <SettingRow label="Push Notifications" sub="プッシュ通知" value={s.pushNotifs} onChange={set("pushNotifs")} />
        <SettingRow label="Stamp Alerts" sub="スタンプアラート" value={s.stampAlerts} onChange={set("stampAlerts")} />
        <SettingRow label="Expiry Warnings" sub="期限切れ警告" value={s.expiryWarnings} onChange={set("expiryWarnings")} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>Promotions</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>プロモーション</div>
          </div>
          <Toggle on={s.promos} onChange={set("promos")} />
        </div>
      </GlassSection>

      <GlassSection>
        <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 16 }}>Privacy · <span style={{ fontFamily: "'Noto Sans JP', sans-serif", textTransform: "none" }}>プライバシー</span></div>
        <SettingRow label="Biometric Lock" sub="生体認証ロック" value={s.biometric} onChange={set("biometric")} />
        <SettingRow label="Private Mode" sub="プライベートモード — hides balance on Home" value={s.privateMode} onChange={set("privateMode")} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>Share Analytics</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>匿名の使用データを共有</div>
          </div>
          <Toggle on={s.analytics} onChange={set("analytics")} />
        </div>
      </GlassSection>

      <GlassSection>
        <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>App Info · <span style={{ fontFamily: "'Noto Sans JP', sans-serif", textTransform: "none" }}>アプリ情報</span></div>
        {[["Version", "1.0.0"], ["Build", "2026.04.12"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>{k}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>{v}</div>
          </div>
        ))}
        <button style={{ background: "none", border: "none", color: "rgba(239,68,68,0.7)", fontSize: 13, cursor: "pointer", padding: 0, marginTop: 4 }}>Clear all data · データを消去</button>
      </GlassSection>
    </PageShell>
  );
}
