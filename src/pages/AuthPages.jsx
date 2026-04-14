import { useState, useRef, useEffect } from "react";
import { BG_IMAGE, GLOBAL_STYLES } from "../components/shared/index.jsx";

// ── Shared constants ─────────────────────────────────────────
const INPUT_STYLE = {
  width: "100%",
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 12,
  padding: "13px 16px",
  color: "white",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "'Inter', sans-serif",
};

const GLASS = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 20,
  padding: "24px 20px",
};

const CTA_STYLE = {
  width: "100%",
  padding: "15px",
  borderRadius: 14,
  border: "none",
  background: "linear-gradient(135deg, #F59E0B, #D97706)",
  color: "white",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  boxShadow: "0 6px 20px rgba(245,158,11,0.3)",
  fontFamily: "'Inter', sans-serif",
};

const ERR_STYLE = { color: "#f87171", fontSize: 12, marginTop: 4, textAlign: "left" };

// ── Auth shell ───────────────────────────────────────────────
function AuthShell({ children }) {
  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 1, background: "rgba(0,0,0,0.65)" }} />
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, padding: "32px 24px", boxSizing: "border-box" }}>
        {children}
      </div>
      <style>{GLOBAL_STYLES}</style>
    </div>
  );
}

// ── Back button ──────────────────────────────────────────────
function BackBtn({ to }) {
  return (
    <div
      onClick={() => { window.location.href = to; }}
      style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.6)", fontSize: 14, cursor: "pointer", marginBottom: 20 }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      Back
    </div>
  );
}

// ── Section header ───────────────────────────────────────────
function SectionHeader({ title, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 24 }}>
      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.3 }}>{title}</div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4, fontFamily: "'Noto Sans JP', sans-serif" }}>{sub}</div>
    </div>
  );
}

// ── Icon helpers (inline SVG) ────────────────────────────────
function PersonIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
function LockIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
}
function MailIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/></svg>;
}
function EyeIcon({ open }) {
  if (open) return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
}
function CameraIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;
}
function CheckCircleIcon() {
  return <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
}

// ── Input with icon ──────────────────────────────────────────
function IconInput({ icon, type = "text", placeholder, value, onChange, rightIcon, onRightClick, error }) {
  return (
    <div style={{ marginBottom: error ? 2 : 14 }}>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}>{icon}</div>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{ ...INPUT_STYLE, paddingLeft: 42, paddingRight: rightIcon ? 42 : 16 }}
        />
        {rightIcon && (
          <div onClick={onRightClick} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", cursor: "pointer" }}>
            {rightIcon}
          </div>
        )}
      </div>
      {error && <div style={ERR_STYLE}>{error}</div>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
//  1. LOGIN
// ════════════════════════════════════════════════════════════════
export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});

  function handleLogin() {
    const e = {};
    if (!username.trim()) e.username = "Username is required";
    if (!password.trim()) e.password = "Password is required";
    setErrors(e);
    if (Object.keys(e).length) return;
    localStorage.setItem("hl_onboarded", "true");
    window.location.href = "/Home";
  }

  return (
    <AuthShell>
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: -1 }}>
          <span style={{ color: "white", textShadow: "0 0 20px rgba(255,255,255,0.3)" }}>Hush</span>
          <span style={{ color: "#F59E0B", textShadow: "0 0 20px rgba(245,158,11,0.4)" }}>Loyalty</span>
        </div>
      </div>

      <SectionHeader title="Welcome Back" sub="おかえりなさい" />

      <div style={GLASS}>
        <IconInput
          icon={<PersonIcon />}
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          error={errors.username}
        />

        <IconInput
          icon={<LockIcon />}
          type={showPw ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          rightIcon={<EyeIcon open={showPw} />}
          onRightClick={() => setShowPw(p => !p)}
          error={errors.password}
        />

        <div style={{ textAlign: "right", marginBottom: 20 }}>
          <span onClick={() => { window.location.href = "/ForgotPassword"; }} style={{ color: "#F59E0B", fontSize: 13, cursor: "pointer" }}>
            Forgotten Password?
          </span>
        </div>

        <button onClick={handleLogin} style={CTA_STYLE}>LOG IN</button>
      </div>

      <div style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
        Not Registered Yet?{" "}
        <span onClick={() => { window.location.href = "/Register"; }} style={{ color: "#F59E0B", cursor: "pointer", fontWeight: 600 }}>
          Sign Up
        </span>
      </div>
    </AuthShell>
  );
}

// ════════════════════════════════════════════════════════════════
//  2. REGISTER
// ════════════════════════════════════════════════════════════════
export function Register() {
  const [avatar, setAvatar] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [retype, setRetype] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showRe, setShowRe] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const fileRef = useRef(null);

  function pickAvatar(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  }

  function handleRegister() {
    const e = {};
    if (!username.trim()) e.username = "Username is required";
    if (!email.trim()) e.email = "Email is required";
    if (!password.trim()) e.password = "Password is required";
    if (!retype.trim()) e.retype = "Please retype your password";
    else if (password !== retype) e.retype = "Passwords do not match";
    if (!agreed) e.agreed = "You must agree to the Terms & Conditions";
    setErrors(e);
    if (Object.keys(e).length) return;
    localStorage.setItem("hl_register_email", email);
    window.location.href = "/VerifyEmail";
  }

  return (
    <AuthShell>
      <SectionHeader title="Create Account" sub="アカウント作成" />

      {/* Avatar */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
        <div
          onClick={() => fileRef.current && fileRef.current.click()}
          style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "2px dashed rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", overflow: "hidden" }}
        >
          {avatar ? (
            <img src={avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
          ) : (
            <CameraIcon />
          )}
          {avatar && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.opacity = 1; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = 0; }}
            >
              <CameraIcon />
            </div>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={pickAvatar} />
      </div>

      <div style={GLASS}>
        <IconInput
          icon={<PersonIcon />}
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          error={errors.username}
        />

        <IconInput
          icon={<MailIcon />}
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          error={errors.email}
        />

        <IconInput
          icon={<LockIcon />}
          type={showPw ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          rightIcon={<EyeIcon open={showPw} />}
          onRightClick={() => setShowPw(p => !p)}
          error={errors.password}
        />

        <IconInput
          icon={<LockIcon />}
          type={showRe ? "text" : "password"}
          placeholder="Retype Password"
          value={retype}
          onChange={e => setRetype(e.target.value)}
          rightIcon={<EyeIcon open={showRe} />}
          onRightClick={() => setShowRe(p => !p)}
          error={errors.retype}
        />

        {/* Checkbox */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: errors.agreed ? 2 : 20 }}>
          <div
            onClick={() => setAgreed(a => !a)}
            style={{ width: 20, height: 20, minWidth: 20, borderRadius: 6, border: agreed ? "none" : "1.5px solid rgba(255,255,255,0.25)", background: agreed ? "#F59E0B" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginTop: 1 }}
          >
            {agreed && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>
            I agree with Hush Loyalty app's{" "}
            <span onClick={() => window.open("/Terms", "_blank")} style={{ color: "#F59E0B", cursor: "pointer", textDecoration: "underline" }}>
              Terms & Conditions
            </span>.
          </div>
        </div>
        {errors.agreed && <div style={{ ...ERR_STYLE, marginBottom: 16 }}>{errors.agreed}</div>}

        <button onClick={handleRegister} style={CTA_STYLE}>REGISTER</button>
      </div>

      <div style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
        Already have an account?{" "}
        <span onClick={() => { window.location.href = "/Login"; }} style={{ color: "#F59E0B", cursor: "pointer", fontWeight: 600 }}>
          Log In
        </span>
      </div>
    </AuthShell>
  );
}

// ════════════════════════════════════════════════════════════════
//  3. VERIFY EMAIL
// ════════════════════════════════════════════════════════════════
export function VerifyEmail() {
  const email = (typeof localStorage !== "undefined" && localStorage.getItem("hl_register_email")) || "your email";
  const [code, setCode] = useState(["", "", "", ""]);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (inputRefs[0].current) inputRefs[0].current.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) { setCanResend(true); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  function handleDigit(index, val) {
    if (val && !/^\d$/.test(val)) return;
    const next = [...code];
    next[index] = val;
    setCode(next);
    if (val && index < 3 && inputRefs[index + 1].current) {
      inputRefs[index + 1].current.focus();
    }
    if (val && index === 3 && next.every(d => d)) {
      window.location.href = "/AppSecurity";
    }
  }

  function handleKey(index, e) {
    if (e.key === "Backspace" && !code[index] && index > 0 && inputRefs[index - 1].current) {
      inputRefs[index - 1].current.focus();
    }
  }

  function resend() {
    if (!canResend) return;
    setCanResend(false);
    setCountdown(60);
  }

  return (
    <AuthShell>
      <BackBtn to="/Register" />
      <SectionHeader title="Verify Your Email" sub="メール認証" />

      <div style={GLASS}>
        <div style={{ textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 24, lineHeight: 1.6 }}>
          We've sent a 4-digit code to<br />
          <span style={{ color: "#F59E0B", fontWeight: 600 }}>{email}</span>
        </div>

        {/* OTP boxes */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 24 }}>
          {code.map((d, i) => (
            <input
              key={i}
              ref={inputRefs[i]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={e => handleDigit(i, e.target.value)}
              onKeyDown={e => handleKey(i, e)}
              style={{
                width: 56,
                height: 60,
                borderRadius: 16,
                background: "rgba(255,255,255,0.07)",
                border: d ? "1.5px solid #F59E0B" : "1px solid rgba(255,255,255,0.12)",
                color: "white",
                fontSize: 24,
                fontWeight: 700,
                textAlign: "center",
                outline: "none",
                fontFamily: "'Inter', sans-serif",
                caretColor: "#F59E0B",
              }}
            />
          ))}
        </div>

        {/* Resend */}
        <div style={{ textAlign: "center", marginBottom: 24, fontSize: 13 }}>
          {canResend ? (
            <span onClick={resend} style={{ color: "#F59E0B", cursor: "pointer" }}>Resend Code</span>
          ) : (
            <span style={{ color: "rgba(255,255,255,0.35)" }}>Resend Code in {countdown}s</span>
          )}
        </div>

        <button onClick={() => { window.location.href = "/AppSecurity"; }} style={CTA_STYLE}>CONTINUE</button>
      </div>
    </AuthShell>
  );
}

// ════════════════════════════════════════════════════════════════
//  4. FORGOT PASSWORD
// ════════════════════════════════════════════════════════════════
export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSend() {
    if (!email.trim()) { setError("Email is required"); return; }
    setError("");
    setSent(true);
  }

  return (
    <AuthShell>
      <BackBtn to="/Login" />
      <SectionHeader title="Forgot Password" sub="パスワードをお忘れですか" />

      <div style={GLASS}>
        {!sent ? (
          <>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 20, lineHeight: 1.6, textAlign: "center" }}>
              Enter your email and we'll send you a link to reset your password.
            </div>

            <IconInput
              icon={<MailIcon />}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => { setEmail(e.target.value); setError(""); }}
              error={error}
            />

            <div style={{ marginTop: 6 }}>
              <button onClick={handleSend} style={CTA_STYLE}>SEND RESET LINK</button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 20 }}>
              <CheckCircleIcon />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Check your inbox</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 24 }}>
              We've sent a password reset link to<br />
              <span style={{ color: "#F59E0B", fontWeight: 600 }}>{email}</span>
            </div>
            <span onClick={() => { window.location.href = "/Login"; }} style={{ color: "#F59E0B", fontSize: 14, cursor: "pointer", fontWeight: 600 }}>
              Back to Login
            </span>
          </div>
        )}
      </div>
    </AuthShell>
  );
}
