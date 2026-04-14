import { useState } from "react";
import { BG_IMAGE, GLOBAL_STYLES } from "../components/shared/index.jsx";
import { useLanguage, LANGUAGES } from "../lib/LanguageContext.jsx";

const LANG_LIST = Object.values(LANGUAGES);

export default function Onboarding() {
  const { setLanguages } = useLanguage();
  const [step, setStep]           = useState(0);
  const [primaryLang,   setPrimary]   = useState("en");
  const [secondaryLang, setSecondary] = useState("ja");

  const handleLangTap = (code) => {
    if (code === primaryLang) {
      // Tapping primary again — deselect secondary, make it just primary
      return;
    }
    if (code === secondaryLang) {
      // Tapping secondary again — deselect it
      setSecondary(null);
      return;
    }
    if (!secondaryLang) {
      // Nothing selected as secondary yet — set it
      setSecondary(code);
      return;
    }
    // Tapping a third language — it becomes the new primary, old primary becomes secondary
    setSecondary(primaryLang);
    setPrimary(code);
  };

  const finish = (dest) => {
    setLanguages(primaryLang, secondaryLang || primaryLang);
    localStorage.setItem("hl_onboarded", "1");
    window.location.href = dest;
  };

  const getSelectionState = (code) => {
    if (code === primaryLang)   return "primary";
    if (code === secondaryLang) return "secondary";
    return "none";
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 1, background: "rgba(0,0,0,0.55)" }} />

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", padding: "0 28px", flex: 1, display: "flex", flexDirection: "column", boxSizing: "border-box" }}>

        {/* Step dots */}
        <div style={{ display: "flex", gap: 6, justifyContent: "center", paddingTop: "max(48px, env(safe-area-inset-top))", marginBottom: 40 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: i === step ? 22 : 7, height: 7, borderRadius: 4, background: i === step ? "#F59E0B" : "rgba(255,255,255,0.25)", transition: "all 0.3s ease" }} />
          ))}
        </div>

        {/* ── Step 0: Welcome ── */}
        {step === 0 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", animation: "fadeIn 0.4s ease" }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 32 }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -1, lineHeight: 1.1, marginBottom: 16 }}>Welcome to<br />Hush Loyalty</div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 48 }}>
              Collect stamps at your favourite wellness businesses and unlock exclusive rewards — all in one private, discreet place.
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'Noto Sans JP', sans-serif", marginBottom: 40 }}>プライベートなロイヤルティ体験へようこそ</div>
          </div>
        )}

        {/* ── Step 1: Language Picker ── */}
        {step === 1 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", animation: "fadeIn 0.4s ease" }}>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: -0.5, marginBottom: 6 }}>Choose your languages</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "'Noto Sans JP', sans-serif", marginBottom: 6 }}>言語を選択してください</div>

            {/* Legend */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 20, borderRadius: 6, background: "rgba(245,158,11,0.2)", border: "1.5px solid #F59E0B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#F59E0B" }}>1</div>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Primary</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 20, height: 20, borderRadius: 6, background: "rgba(52,211,153,0.2)", border: "1.5px solid #34d399", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#34d399" }}>2</div>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Secondary</span>
              </div>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              {LANG_LIST.map(lang => {
                const state = getSelectionState(lang.code);
                const isPrimary   = state === "primary";
                const isSecondary = state === "secondary";
                const isSelected  = isPrimary || isSecondary;

                const borderColor = isPrimary ? "rgba(245,158,11,0.8)" : isSecondary ? "rgba(52,211,153,0.7)" : "rgba(255,255,255,0.1)";
                const bgColor     = isPrimary ? "rgba(245,158,11,0.1)" : isSecondary ? "rgba(52,211,153,0.08)" : "rgba(255,255,255,0.05)";
                const badgeColor  = isPrimary ? "#F59E0B" : "#34d399";
                const badgeBg     = isPrimary ? "rgba(245,158,11,0.2)" : "rgba(52,211,153,0.2)";

                return (
                  <button
                    key={lang.code}
                    onClick={() => handleLangTap(lang.code)}
                    style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1.5px solid ${borderColor}`, background: bgColor, cursor: "pointer", transition: "all 0.2s ease", textAlign: "left" }}
                  >
                    <span style={{ fontSize: 24 }}>{lang.flag}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600, color: isSelected ? "white" : "rgba(255,255,255,0.8)", fontFamily: lang.fontFamily }}>{lang.nativeName}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{lang.label} · {["English","Japanese","Chinese","Thai","Korean","Vietnamese"][["en","ja","zh","th","ko","vi"].indexOf(lang.code)]}</div>
                    </div>
                    {isSelected && (
                      <div style={{ width: 24, height: 24, borderRadius: 7, background: badgeBg, border: `1.5px solid ${badgeColor}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: badgeColor, flexShrink: 0 }}>
                        {isPrimary ? "1" : "2"}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Helper hint */}
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", textAlign: "center", marginTop: 14, marginBottom: 8 }}>
              Tap once for primary · tap another for secondary
            </div>
          </div>
        )}

        {/* ── Step 2: All set ── */}
        {step === 2 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", animation: "fadeIn 0.4s ease" }}>
            <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: -0.5, marginBottom: 6 }}>You're all set</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "'Noto Sans JP', sans-serif", marginBottom: 28 }}>準備完了</div>

            {/* Selected language preview */}
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {[
                { code: primaryLang,   label: "Primary",   color: "#F59E0B", badgeBg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.4)", num: "1" },
                ...(secondaryLang && secondaryLang !== primaryLang ? [{ code: secondaryLang, label: "Secondary", color: "#34d399", badgeBg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.35)", num: "2" }] : []),
              ].map(item => {
                const lang = LANGUAGES[item.code];
                return (
                  <div key={item.code} style={{ flex: 1, background: item.badgeBg, border: `1px solid ${item.border}`, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>{lang.flag}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: item.color }}>{item.num} {item.label}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: lang.fontFamily }}>{lang.nativeName}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 36 }}>How would you like to get started?</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              <button onClick={() => finish("/Scan")} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", borderRadius: 16, border: "1px solid rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.08)", cursor: "pointer", textAlign: "left" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/></svg>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#F59E0B" }}>Scan my first card</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>スキャンして始める</div>
                </div>
              </button>

              <button onClick={() => finish("/Explore")} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", borderRadius: 16, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", cursor: "pointer", textAlign: "left" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>Explore businesses</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>近くのお店を探す</div>
                </div>
              </button>
            </div>

            <button onClick={() => finish("/Home")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.35)", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
              Skip for now · あとで
            </button>
          </div>
        )}

        {/* CTA */}
        <div style={{ paddingBottom: "max(40px, env(safe-area-inset-bottom))" }}>
          {step < 2 && (
            <button
              onClick={() => setStep(s => s + 1)}
              style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", background: "linear-gradient(135deg, #F59E0B, #D97706)", color: "white", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 24px rgba(245,158,11,0.35)" }}
            >
              {step === 0 ? "Get Started · はじめる" : "Continue · 続ける"}
            </button>
          )}
        </div>
      </div>

      <style>{`
        ${GLOBAL_STYLES}
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+Thai:wght@400;700&family=Noto+Sans+KR:wght@400;700&display=swap');
      `}</style>
    </div>
  );
}
