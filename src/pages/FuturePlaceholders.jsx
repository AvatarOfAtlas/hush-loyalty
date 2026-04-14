import { useState } from "react";
import { PageShell, PageHeader, GlassSection } from "../components/shared/index.jsx";

/* ─── Tier definitions ─── */
const TIERS = [
  {
    name: "Bronze",
    namejp: "ブロンズ",
    min: 0,
    max: 49,
    color: "#CD7F32",
    perks: [
      "Standard stamp earning rate",
      "Access to all business cards",
      "Basic reward redemption",
    ],
  },
  {
    name: "Silver",
    namejp: "シルバー",
    min: 50,
    max: 99,
    color: "#C0C0C0",
    perks: [
      "1.5x stamp earning rate",
      "Priority reward claims",
      "Exclusive silver offers",
    ],
  },
  {
    name: "Gold",
    namejp: "ゴールド",
    min: 100,
    max: 199,
    color: "#FFD700",
    perks: [
      "2x stamp earning rate",
      "Free monthly reward",
      "VIP business access",
    ],
  },
  {
    name: "Platinum",
    namejp: "プラチナ",
    min: 200,
    max: Infinity,
    color: "#E5E4E2",
    perks: [
      "3x stamp earning rate",
      "Unlimited rewards",
      "Personal concierge",
    ],
  },
];

function getTierIndex(stamps) {
  return TIERS.findIndex((t) => stamps >= t.min && stamps <= t.max);
}

/* ─── Star SVG used in tier badge ─── */
function StarIcon({ color, size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      stroke="none"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
    </svg>
  );
}

/* ================================================================
   TierStatus
   ================================================================ */
export function TierStatus() {
  const totalStamps = 31;
  const currentIdx = getTierIndex(totalStamps);
  const currentTier = TIERS[currentIdx];
  const nextTier = TIERS[currentIdx + 1] || null;
  const progressMax = nextTier ? nextTier.min : currentTier.max;
  const progressPct = nextTier
    ? Math.min((totalStamps / progressMax) * 100, 100)
    : 100;

  return (
    <PageShell navActive="profile">
      <PageHeader
        title="Tier Status"
        sub="ティアステータス"
        onBack={() => window.history.back()}
      />

      {/* ── Current tier badge ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 28,
          animation: "fadeIn 0.4s ease",
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: `3px solid ${currentTier.color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.06)",
            marginBottom: 10,
            boxShadow: `0 0 24px ${currentTier.color}33`,
          }}
        >
          <StarIcon color={currentTier.color} size={36} />
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: currentTier.color,
            letterSpacing: -0.3,
          }}
        >
          {currentTier.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Noto Sans JP', sans-serif",
            marginTop: 2,
          }}
        >
          {currentTier.namejp}
        </div>
      </div>

      {/* ── Progress bar to next tier ── */}
      {nextTier && (
        <GlassSection style={{ marginBottom: 20 }}>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.6)",
              marginBottom: 10,
              textAlign: "center",
            }}
          >
            {totalStamps} / {nextTier.min} stamps to{" "}
            <span style={{ color: nextTier.color, fontWeight: 700 }}>
              {nextTier.name}
            </span>
          </div>
          <div
            style={{
              height: 10,
              borderRadius: 6,
              background: "rgba(255,255,255,0.08)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressPct}%`,
                height: "100%",
                borderRadius: 6,
                background: `linear-gradient(90deg, ${currentTier.color}, ${currentTier.color}cc)`,
                transition: "width 0.6s ease",
              }}
            />
          </div>
        </GlassSection>
      )}

      {/* ── Current tier perks ── */}
      <GlassSection style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 12,
            color: currentTier.color,
          }}
        >
          {currentTier.name} Perks / {currentTier.namejp}特典
        </div>
        {currentTier.perks.map((perk, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 0",
              borderBottom:
                i < currentTier.perks.length - 1
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "none",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke={currentTier.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
              {perk}
            </span>
          </div>
        ))}
      </GlassSection>

      {/* ── All tiers list ── */}
      <div
        style={{
          fontSize: 14,
          fontWeight: 700,
          marginBottom: 12,
        }}
      >
        All Tiers / 全ティア
      </div>
      {TIERS.map((tier, i) => {
        const isCurrent = i === currentIdx;
        const isFuture = i > currentIdx;
        return (
          <div
            key={tier.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 16px",
              marginBottom: 8,
              borderRadius: 16,
              background: isCurrent
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.03)",
              border: isCurrent
                ? `1.5px solid ${tier.color}`
                : "1px solid rgba(255,255,255,0.06)",
              opacity: isFuture ? 0.45 : 1,
              animation: `fadeIn 0.3s ease ${i * 0.07}s both`,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `2px solid ${tier.color}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255,255,255,0.04)",
                flexShrink: 0,
              }}
            >
              <StarIcon color={tier.color} size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: isCurrent ? tier.color : "rgba(255,255,255,0.75)",
                }}
              >
                {tier.name}
                {isCurrent && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      marginLeft: 8,
                      padding: "2px 8px",
                      borderRadius: 8,
                      background: `${tier.color}22`,
                      color: tier.color,
                    }}
                  >
                    Current
                  </span>
                )}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.4)",
                  marginTop: 2,
                }}
              >
                {tier.max === Infinity
                  ? `${tier.min}+ stamps`
                  : `${tier.min} \u2013 ${tier.max} stamps`}
              </div>
            </div>
          </div>
        );
      })}
    </PageShell>
  );
}

/* ================================================================
   ReferFriend
   ================================================================ */
const REFERRAL_CODE = "HL-X7K9M2";

export function ReferFriend() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(REFERRAL_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.share({
        title: "Join Hush Loyalty",
        text: `Use my referral code ${REFERRAL_CODE} to sign up!`,
        url: "https://hushloyalty.com.au",
      });
    } catch {
      copyCode();
    }
  };

  const steps = [
    { num: 1, en: "Share your unique code", jp: "ユニークコードをシェア" },
    {
      num: 2,
      en: "Friend downloads & signs up",
      jp: "友達がダウンロード&登録",
    },
    {
      num: 3,
      en: "You both earn 5 bonus stamps",
      jp: "二人とも5ボーナススタンプ獲得",
    },
  ];

  return (
    <PageShell navActive="profile">
      <PageHeader
        title="Refer a Friend"
        sub="友達を紹介"
        onBack={() => window.history.back()}
      />

      {/* ── Share icon ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 20,
          animation: "fadeIn 0.4s ease",
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "rgba(245,158,11,0.12)",
            border: "1px solid rgba(245,158,11,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </div>
      </div>

      {/* ── Headings ── */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>
          Share Hush Loyalty with your friends
        </div>
        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
        >
          友達にHush Loyaltyをシェアしよう
        </div>
      </div>

      {/* ── Referral code card ── */}
      <GlassSection
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.4)",
              marginBottom: 4,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Your Referral Code
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#F59E0B",
            }}
          >
            {REFERRAL_CODE}
          </div>
        </div>
        <button
          onClick={copyCode}
          style={{
            background: copied
              ? "rgba(34,197,94,0.15)"
              : "rgba(245,158,11,0.12)",
            border: copied
              ? "1px solid rgba(34,197,94,0.4)"
              : "1px solid rgba(245,158,11,0.3)",
            color: copied ? "#22c55e" : "#F59E0B",
            borderRadius: 12,
            padding: "8px 16px",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s ease",
            whiteSpace: "nowrap",
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </GlassSection>

      {/* ── Share CTA button ── */}
      <button
        onClick={handleShare}
        style={{
          width: "100%",
          padding: "14px 0",
          borderRadius: 14,
          border: "none",
          background: "linear-gradient(135deg, #F59E0B, #D97706)",
          color: "#000",
          fontSize: 15,
          fontWeight: 700,
          cursor: "pointer",
          marginBottom: 20,
          boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
        }}
      >
        Share &middot; シェア
      </button>

      {/* ── Incentive message ── */}
      <GlassSection
        style={{
          background: "rgba(245,158,11,0.08)",
          border: "1px solid rgba(245,158,11,0.2)",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="#F59E0B"
            stroke="none"
            style={{ flexShrink: 0, marginTop: 2 }}
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "rgba(255,255,255,0.9)",
                lineHeight: 1.5,
              }}
            >
              You earn 5 bonus stamps when your friend signs up!
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.45)",
                fontFamily: "'Noto Sans JP', sans-serif",
                marginTop: 4,
              }}
            >
              友達が登録すると5ボーナススタンプ獲得！
            </div>
          </div>
        </div>
      </GlassSection>

      {/* ── How it works ── */}
      <GlassSection>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
          How it Works / 仕組み
        </div>
        {steps.map((step, i) => (
          <div
            key={step.num}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              paddingBottom: i < steps.length - 1 ? 16 : 0,
              marginBottom: i < steps.length - 1 ? 16 : 0,
              borderBottom:
                i < steps.length - 1
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "none",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "rgba(245,158,11,0.15)",
                border: "1px solid rgba(245,158,11,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 800,
                color: "#F59E0B",
                flexShrink: 0,
              }}
            >
              {step.num}
            </div>
            <div style={{ paddingTop: 3 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {step.en}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "'Noto Sans JP', sans-serif",
                  marginTop: 2,
                }}
              >
                {step.jp}
              </div>
            </div>
          </div>
        ))}
      </GlassSection>
    </PageShell>
  );
}
