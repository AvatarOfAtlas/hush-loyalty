import { useState } from "react";
import { PageShell, PageHeader, BG_IMAGE, GLOBAL_STYLES } from "../components/shared/index.jsx";

// ── Toggle Switch ────────────────────────────────────────────
function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{ width: 44, height: 26, borderRadius: 13, background: on ? "#F59E0B" : "rgba(255,255,255,0.15)", position: "relative", cursor: "pointer", transition: "background 0.25s ease", flexShrink: 0 }}>
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: on ? 21 : 3, transition: "left 0.25s ease", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
    </div>
  );
}

// ── Glass Card Row ───────────────────────────────────────────
const glassRow = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 16,
  padding: "16px 20px",
  marginBottom: 10,
};

// ── AppSecurity ──────────────────────────────────────────────
export function AppSecurity() {
  const [mode, setMode] = useState("none"); // "none" | "pin" | "biometric"
  const [pin, setPin] = useState("");
  const [pin2, setPin2] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [showPin2, setShowPin2] = useState(false);
  const [error, setError] = useState("");

  const selectMode = (m) => {
    setMode(m);
    setError("");
  };

  const handleContinue = () => {
    if (mode === "none") {
      localStorage.removeItem("hl_pin_enabled");
      localStorage.removeItem("hl_pin");
      localStorage.removeItem("hl_biometric");
      window.location.href = "/Home";
    } else if (mode === "pin") {
      if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
        setError("PIN must be 4 digits");
        return;
      }
      if (pin !== pin2) {
        setError("PINs do not match");
        return;
      }
      localStorage.setItem("hl_pin", pin);
      localStorage.setItem("hl_pin_enabled", "true");
      window.location.href = "/Home";
    } else if (mode === "biometric") {
      localStorage.setItem("hl_biometric", "true");
      window.location.href = "/Home";
    }
  };

  const pinInputStyle = {
    flex: 1,
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 12,
    padding: "12px 14px",
    color: "white",
    fontSize: 16,
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    letterSpacing: 6,
    boxSizing: "border-box",
  };

  const eyeBtn = {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  };

  return (
    <PageShell>
      <PageHeader title="App Security" sub="アプリのセキュリティ" onBack={() => window.history.back()} />

      {/* No Lock */}
      <div style={glassRow}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>No Lock</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>ロックなし</div>
          </div>
          <Toggle on={mode === "none"} onChange={() => selectMode("none")} />
        </div>
      </div>

      {/* Set 4 Digit PIN */}
      <div style={glassRow}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>Set 4 Digit PIN</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>4桁PINを設定</div>
          </div>
          <Toggle on={mode === "pin"} onChange={() => selectMode("pin")} />
        </div>
        {mode === "pin" && (
          <div style={{ marginTop: 16, animation: "fadeIn 0.25s ease" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>PIN</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <input
                type={showPin ? "text" : "password"}
                maxLength={4}
                value={pin}
                onChange={(e) => { setPin(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }}
                placeholder="----"
                style={pinInputStyle}
              />
              <button style={eyeBtn} onClick={() => setShowPin(!showPin)}>
                {showPin ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Retype PIN</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type={showPin2 ? "text" : "password"}
                maxLength={4}
                value={pin2}
                onChange={(e) => { setPin2(e.target.value.replace(/\D/g, "").slice(0, 4)); setError(""); }}
                placeholder="----"
                style={pinInputStyle}
              />
              <button style={eyeBtn} onClick={() => setShowPin2(!showPin2)}>
                {showPin2 ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Enable Face ID */}
      <div style={glassRow}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "white" }}>Biometric / Face ID</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'Noto Sans JP', sans-serif" }}>生体認証 / Face ID</div>
          </div>
          <Toggle on={mode === "biometric"} onChange={() => selectMode("biometric")} />
        </div>
      </div>

      {error && (
        <div style={{ color: "#f87171", fontSize: 13, textAlign: "center", marginTop: 8, animation: "fadeIn 0.2s ease" }}>{error}</div>
      )}

      {/* CTA */}
      <button onClick={handleContinue} style={{ width: "100%", padding: "16px 0", borderRadius: 16, border: "none", background: "#F59E0B", color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 20, letterSpacing: 0.5 }}>
        CONTINUE
      </button>
      <div style={{ textAlign: "center", marginTop: 8 }}>
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "'Noto Sans JP', sans-serif" }}>続ける</span>
      </div>
    </PageShell>
  );
}

// ── PinLogin ─────────────────────────────────────────────────
const KEYPAD_LETTERS = { 2: "ABC", 3: "DEF", 4: "GHI", 5: "JKL", 6: "MNO", 7: "PQRS", 8: "TUV", 9: "WXYZ" };

export function PinLogin() {
  const [pin, setPin] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const handleKey = (digit) => {
    if (attempts >= 3) return;
    setError("");
    const next = pin + digit;
    if (next.length <= 4) {
      setPin(next);
      if (next.length === 4) {
        const stored = localStorage.getItem("hl_pin");
        if (next === stored) {
          window.location.href = "/Home";
        } else {
          const newAttempts = attempts + 1;
          setAttempts(newAttempts);
          setShake(true);
          setTimeout(() => { setShake(false); setPin(""); }, 500);
          if (newAttempts >= 3) {
            setError("Too many attempts");
          } else {
            setError("Incorrect PIN");
          }
        }
      }
    }
  };

  const handleBackspace = () => {
    setPin((p) => p.slice(0, -1));
    setError("");
  };

  const keyStyle = {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 16,
    width: 72,
    height: 72,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    userSelect: "none",
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", boxSizing: "border-box" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Hello!</div>
          <div style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", marginBottom: 4 }}>Enter your PIN Login</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "'Noto Sans JP', sans-serif" }}>PINを入力してください</div>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", gap: 16, marginBottom: 12, transform: shake ? "translateX(8px)" : "translateX(0)", transition: "transform 0.1s ease" }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              border: pin.length > i ? "none" : "2px solid rgba(255,255,255,0.3)",
              background: pin.length > i ? "#F59E0B" : "transparent",
              transition: "all 0.15s ease",
              boxShadow: pin.length > i ? "0 0 8px rgba(245,158,11,0.4)" : "none",
            }} />
          ))}
        </div>

        {/* Error */}
        <div style={{ minHeight: 28, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          {error && <div style={{ color: "#f87171", fontSize: 13, animation: "fadeIn 0.2s ease" }}>{error}</div>}
        </div>

        {/* Keypad */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 72px)", gap: 12, justifyContent: "center" }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button key={n} onClick={() => handleKey(String(n))} style={keyStyle}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "white", lineHeight: 1 }}>{n}</div>
              {KEYPAD_LETTERS[n] && <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginTop: 2, letterSpacing: 1.5 }}>{KEYPAD_LETTERS[n]}</div>}
            </button>
          ))}
          {/* empty cell */}
          <div style={{ width: 72, height: 72 }} />
          {/* 0 */}
          <button onClick={() => handleKey("0")} style={keyStyle}>
            <div style={{ fontSize: 24, fontWeight: 700, color: "white", lineHeight: 1 }}>0</div>
          </button>
          {/* backspace */}
          <button onClick={handleBackspace} style={{ ...keyStyle, background: "rgba(255,255,255,0.04)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
              <line x1="18" y1="9" x2="12" y2="15" />
              <line x1="12" y1="9" x2="18" y2="15" />
            </svg>
          </button>
        </div>

        {/* Too many attempts — Use Password */}
        {attempts >= 3 && (
          <div style={{ marginTop: 32, textAlign: "center", animation: "fadeIn 0.3s ease" }}>
            <button onClick={() => { window.location.href = "/Login"; }} style={{ background: "none", border: "1px solid rgba(255,255,255,0.15)", color: "#F59E0B", borderRadius: 12, padding: "12px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              Use Password Instead
            </button>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 8, fontFamily: "'Noto Sans JP', sans-serif" }}>パスワードでログイン</div>
          </div>
        )}
      </div>
      <style>{GLOBAL_STYLES}</style>
    </div>
  );
}
