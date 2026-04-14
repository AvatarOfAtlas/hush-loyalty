import { useState } from "react";
import { useLanguage, LANGUAGES, STRINGS } from "../lib/LanguageContext.jsx";

const BG_IMAGE = "https://media.base44.com/images/public/69d44bbd5c0c162f0bcd0624/d6280eead_5064c36f8_generated_image.png";

const ACTIVITIES = {
  en: [
    { text: "Hush Coffeehouse +1 Stamp", time: "3h ago",  isUsed: false },
    { text: "Sushi Zen +1 Stamp",        time: "1d ago",  isUsed: false },
    { text: "Used: 1 Free Dessert",      time: "3d ago",  isUsed: true  },
    { text: "Hush Coffeehouse +1 Stamp", time: "5d ago",  isUsed: false },
  ],
  ja: [
    { text: "Hush コーヒーハウス スタンプ+1", time: "3時間前", isUsed: false },
    { text: "寿司禅 スタンプ+1",              time: "1日前",   isUsed: false },
    { text: "使用済み: 無料デザート1個",       time: "3日前",   isUsed: true  },
    { text: "Hush コーヒーハウス スタンプ+1", time: "5日前",   isUsed: false },
  ],
  ko: [
    { text: "Hush 커피하우스 스탬프 +1", time: "3시간 전", isUsed: false },
    { text: "스시 젠 스탬프 +1",         time: "1일 전",   isUsed: false },
    { text: "사용: 무료 디저트 1개",      time: "3일 전",   isUsed: true  },
    { text: "Hush 커피하우스 스탬프 +1", time: "5일 전",   isUsed: false },
  ],
  zh: [
    { text: "Hush 咖啡屋 +1 印章", time: "3小时前", isUsed: false },
    { text: "寿司禅 +1 印章",      time: "1天前",   isUsed: false },
    { text: "已使用: 1份免费甜品", time: "3天前",   isUsed: true  },
    { text: "Hush 咖啡屋 +1 印章", time: "5天前",   isUsed: false },
  ],
  th: [
    { text: "Hush Coffeehouse +1 แสตมป์", time: "3 ชม. ที่แล้ว", isUsed: false },
    { text: "Sushi Zen +1 แสตมป์",        time: "1 วันที่แล้ว",  isUsed: false },
    { text: "ใช้แล้ว: ของหวานฟรี 1 ชิ้น", time: "3 วันที่แล้ว",  isUsed: true  },
    { text: "Hush Coffeehouse +1 แสตมป์", time: "5 วันที่แล้ว",  isUsed: false },
  ],
  vi: [
    { text: "Hush Coffeehouse +1 Tem", time: "3 giờ trước", isUsed: false },
    { text: "Sushi Zen +1 Tem",        time: "1 ngày trước", isUsed: false },
    { text: "Đã dùng: 1 món tráng miệng miễn phí", time: "3 ngày trước", isUsed: true },
    { text: "Hush Coffeehouse +1 Tem", time: "5 ngày trước", isUsed: false },
  ],
};

const IconStar    = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="white"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconCards   = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>;
const IconClock   = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14.5"/></svg>;
const IconUser    = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
const IconBell    = ({ s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IconChevron = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;
const IconGift    = ({ s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5" rx="1"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>;

function GlassCard({ children, style = {}, glow, onClick }) {
  return (
    <div onClick={onClick} style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(28px)", WebkitBackdropFilter: "blur(28px)", border: "1px solid rgba(255,255,255,0.14)", boxShadow: glow ? `0 4px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 0 1px ${glow}` : "0 4px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.12)", borderRadius: 22, position: "relative", overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 40, background: "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, transparent 100%)", pointerEvents: "none", borderRadius: "22px 22px 0 0" }} />
      {children}
    </div>
  );
}

function IconPill({ children, color = "rgba(255,255,255,0.08)" }) {
  return (
    <div style={{ width: 38, height: 38, borderRadius: 12, flexShrink: 0, background: color, border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {children}
    </div>
  );
}

function BottomNav({ active, primaryLang, secondaryLang }) {
  const pStr = STRINGS[primaryLang]   || STRINGS.en;
  const sStr = STRINGS[secondaryLang] || {};

  const tabs = [
    { id: "home",    href: "/Home",    label: "Home",     pSub: pStr.home,    sSub: sStr.home },
    { id: "cards",   href: "/MyCards", label: "My Cards", pSub: pStr.myCards, sSub: sStr.myCards },
    { id: "scan",    href: "/Scan",    label: "Scan",     pSub: pStr.scan,    sSub: sStr.scan },
    { id: "myqr",    href: "/MyHL",    label: "My QR",    pSub: pStr.myQR,    sSub: sStr.myQR },
    { id: "profile", href: "/Profile", label: "Profile",  pSub: pStr.profile, sSub: sStr.profile },
  ];
  const navIcons = {
    home:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    cards:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>,
    scan:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/></svg>,
    myqr:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="16" y="3" width="5" height="5" rx="0.5"/><rect x="3" y="16" width="5" height="5" rx="0.5"/><rect x="16" y="16" width="2" height="2"/><rect x="19" y="19" width="2" height="2"/><rect x="16" y="19" width="2" height="2"/><rect x="19" y="16" width="2" height="2"/></svg>,
    profile: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  };
  const showSecondary = primaryLang !== secondaryLang;

  return (
    <nav style={{ position: "fixed", bottom: 16, left: 16, right: 16, zIndex: 50 }}>
      <div style={{ maxWidth: 390, margin: "0 auto" }}>
        <div style={{ position: "relative", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(48px) saturate(200%)", WebkitBackdropFilter: "blur(48px) saturate(200%)", borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "10px 6px", border: "1px solid rgba(255,255,255,0.22)", boxShadow: "0 8px 40px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.3) inset" }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 30%, rgba(200,220,255,0.4) 55%, rgba(255,255,255,0.55) 70%, transparent)", borderRadius: 1, pointerEvents: "none" }} />
          {tabs.map(tab => {
            const isActive = active === tab.id;
            return (
              <a key={tab.id} href={tab.href} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "6px 10px", borderRadius: 24, textDecoration: "none", color: isActive ? "#F59E0B" : "rgba(255,255,255,0.5)", background: isActive ? "rgba(245,158,11,0.12)" : "transparent", transition: "all 0.25s ease" }}>
                {isActive && <div style={{ position: "absolute", top: 0, left: "15%", right: "15%", height: 1, background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)", borderRadius: 1 }} />}
                <span style={{ filter: isActive ? "drop-shadow(0 0 7px rgba(245,158,11,0.9))" : "none" }}>{navIcons[tab.id]}</span>
                <span style={{ fontSize: 9, fontWeight: isActive ? 700 : 500 }}>{tab.pSub || tab.label}</span>
                {showSecondary && tab.sSub && tab.sSub !== tab.pSub && (
                  <span style={{ fontSize: 7, opacity: 0.4, fontFamily: LANGUAGES[secondaryLang]?.fontFamily }}>{tab.sSub}</span>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  const { primaryLang, secondaryLang, t, s } = useLanguage();
  const [showLangPicker, setShowLangPicker] = useState(false);

  const pLang = LANGUAGES[primaryLang]   || LANGUAGES.en;
  const sLang = LANGUAGES[secondaryLang];
  const showSecondary = primaryLang !== secondaryLang;
  const activities = ACTIVITIES[primaryLang] ?? ACTIVITIES.en;

  return (
    <div style={{ minHeight: "100vh", position: "relative", fontFamily: pLang.fontFamily, color: "white", display: "flex", justifyContent: "center" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, display: "flex", flexDirection: "column", height: "100vh", padding: "0 16px 100px", overflowY: "auto", boxSizing: "border-box" }} className="no-scrollbar">

        {/* ── Header ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "max(16px, env(safe-area-inset-top))", marginBottom: 8 }}>
          <h2 style={{ fontSize: 20, margin: 0, fontFamily: "'Inter', sans-serif" }}>
            <span style={{ fontWeight: 900, color: "white", textShadow: "0 0 8px #fff, 0 0 20px rgba(147,197,253,1)" }}>Hush</span>
            <span style={{ fontWeight: 900, color: "#F59E0B", textShadow: "0 0 8px rgba(245,158,11,0.8)" }}>Loyalty</span>
          </h2>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {/* Language indicator — tapping opens settings */}
            <button
              onClick={() => window.location.href = "/Settings"}
              style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 20, padding: "5px 10px 5px 8px", cursor: "pointer" }}
            >
              <span style={{ fontSize: 14 }}>{pLang.flag}</span>
              {showSecondary && sLang && <><span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>·</span><span style={{ fontSize: 14 }}>{sLang.flag}</span></>}
              <span style={{ fontSize: 11, fontWeight: 700, color: "white", fontFamily: "'Inter', sans-serif" }}>{pLang.label}</span>
            </button>
            <div onClick={() => window.location.href = "/Profile"} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <IconUser s={17} />
            </div>
            <div onClick={() => window.location.href = "/Notifications"} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <IconBell s={17} />
            </div>
          </div>
        </div>

        {/* ── Greeting ── */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1, lineHeight: 1.05, color: "white" }}>{t("greeting")}, Atlas</div>
          {showSecondary && s("greeting") && (
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: sLang?.fontFamily, marginTop: 3 }}>{s("greeting")}、Atlas</div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>

          {/* ── Total Stamps ── */}
          <GlassCard style={{ padding: "14px 16px" }} glow="rgba(245,158,11,0.12)">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 16, background: "linear-gradient(135deg, #fbbf24, #f59e0b)", boxShadow: "0 0 16px rgba(251,191,36,0.6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <IconStar s={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>{t("totalStamps")}</div>
                {showSecondary && s("totalStamps") && <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: sLang?.fontFamily }}>{s("totalStamps")}</div>}
              </div>
              <span style={{ fontSize: 48, fontWeight: 900, color: "#F59E0B", lineHeight: 1, letterSpacing: -2, fontFamily: "'Inter', sans-serif" }}>31</span>
              <a href="/MyCards" style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", flexShrink: 0 }}>
                <IconChevron s={15} />
              </a>
            </div>
          </GlassCard>

          {/* ── Stats Row ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <GlassCard style={{ padding: "14px 14px", cursor: "pointer" }} onClick={() => window.location.href = "/StampWallet"}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <IconPill color="rgba(99,130,255,0.15)"><IconCards s={18} /></IconPill>
                <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                  <span style={{ fontSize: 30, fontWeight: 900, color: "#F59E0B", lineHeight: 1, fontFamily: "'Inter', sans-serif" }}>16</span>
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.45)" }}>{t("active")}</span>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "white" }}>{t("cardWallet")}</div>
              {showSecondary && s("cardWallet") && <div style={{ fontSize: 8, color: "rgba(255,255,255,0.4)", fontFamily: sLang?.fontFamily, marginTop: 1 }}>{s("cardWallet")}</div>}
            </GlassCard>

            <GlassCard style={{ padding: "14px 14px", cursor: "pointer" }} glow="rgba(248,113,113,0.1)" onClick={() => window.location.href = "/ExpiringStamps"}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <IconPill color="rgba(248,113,113,0.15)"><IconClock s={18} /></IconPill>
                <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                  <span style={{ fontSize: 30, fontWeight: 900, color: "#f87171", lineHeight: 1, fontFamily: "'Inter', sans-serif" }}>2</span>
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.45)" }}>{t("stamps")}</span>
                </div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "white" }}>{t("expiring")}</div>
              {showSecondary && s("expiring") && <div style={{ fontSize: 8, color: "rgba(255,255,255,0.4)", fontFamily: sLang?.fontFamily, marginTop: 1 }}>{s("expiring")}</div>}
            </GlassCard>
          </div>

          {/* ── Rewards Card ── */}
          <GlassCard style={{ padding: "14px 16px", cursor: "pointer" }} glow="rgba(245,158,11,0.1)" onClick={() => window.location.href = "/RewardsAvailable"}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg, #F59E0B, #D97706)", boxShadow: "0 0 14px rgba(245,158,11,0.45)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <IconGift s={20} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(245,158,11,0.18)", border: "1px solid rgba(245,158,11,0.45)", borderRadius: 14, padding: "5px 10px", marginBottom: 10 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#F59E0B", boxShadow: "0 0 5px #F59E0B", flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#F59E0B", whiteSpace: "nowrap" }}>
                    1 {t("rewardAvail")}
                    {showSecondary && s("rewardAvail") && (
                      <span style={{ fontWeight: 400, color: "rgba(245,158,11,0.55)", fontFamily: sLang?.fontFamily }}> — 1 {s("rewardAvail")}</span>
                    )}
                  </span>
                </div>
                <div style={{ overflow: "hidden", width: "100%" }}>
                  <div style={{ fontSize: 10, color: "rgba(245,158,11,0.65)", whiteSpace: "nowrap", display: "inline-block", animation: "marquee 14s linear infinite" }}>
                    ★ Hush Coffeehouse &nbsp;·&nbsp; ⚡ Ramen Ichiban &nbsp;·&nbsp; ★ Udon Station &nbsp;·&nbsp; ⚡ Tokyo Tacos &nbsp;·&nbsp; ★ Hush Coffeehouse &nbsp;·&nbsp; ⚡ Ramen Ichiban &nbsp;·&nbsp; ★ Udon Station &nbsp;·&nbsp; ⚡ Tokyo Tacos &nbsp;&nbsp;
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* ── Activity Log ── */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, paddingLeft: 2 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "white" }}>
                {t("activityLog")}
                {showSecondary && s("activityLog") && <span style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: sLang?.fontFamily, marginLeft: 6 }}>{s("activityLog")}</span>}
              </div>
              <button onClick={() => window.location.href = "/StampActivity"} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, color: "#F59E0B", fontSize: 11, fontWeight: 600, padding: "4px 0" }}>
                See all
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
            <GlassCard style={{ padding: "4px 0" }}>
              {activities.map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderBottom: i < activities.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", flexShrink: 0, background: a.isUsed ? "#F59E0B" : "rgba(255,255,255,0.25)", boxShadow: a.isUsed ? "0 0 6px #F59E0B" : "none" }} />
                    <span style={{ fontSize: 12, fontWeight: a.isUsed ? 700 : 400, color: a.isUsed ? "white" : "rgba(255,255,255,0.75)" }}>{a.text}</span>
                  </div>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginLeft: 10, whiteSpace: "nowrap" }}>{a.time}</span>
                </div>
              ))}
            </GlassCard>
          </div>
        </div>
      </div>

      <BottomNav active="home" primaryLang={primaryLang} secondaryLang={secondaryLang} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+Thai:wght@400;700&family=Noto+Sans+KR:wght@400;700&display=swap');
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        * { box-sizing: border-box; } body { margin: 0; }
      `}</style>
    </div>
  );
}
