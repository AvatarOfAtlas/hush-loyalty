import { useState, useRef } from "react";
import { PageShell, PageHeader, GlassSection } from "../components/shared/index.jsx";

const AMBER = "#F59E0B";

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

const LABEL_STYLE = {
  fontSize: 13,
  fontWeight: 600,
  color: "rgba(255,255,255,0.8)",
  marginBottom: 6,
  display: "block",
};

const ERROR_STYLE = {
  fontSize: 11,
  color: "#ef4444",
  marginTop: 4,
};

const BUSINESS_TYPES = ["Massage", "Spa", "Wellness", "Relaxation", "Beauty", "Other"];

/* ───────────────────────── ReferBusiness ───────────────────────── */

export function ReferBusiness() {
  const [form, setForm] = useState({
    businessName: "",
    businessType: "",
    telephone: "",
    address: "",
    comments: "",
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const fileRef = useRef(null);

  const set = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target ? e.target.value : e }));
    setErrors((p) => ({ ...p, [field]: undefined }));
    setSubmitted(false);
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.businessName.trim()) errs.businessName = "Business name is required";
    if (!form.businessType) errs.businessType = "Business type is required";
    if (!form.telephone.trim()) errs.telephone = "Telephone number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    setForm({ businessName: "", businessType: "", telephone: "", address: "", comments: "" });
    setPhoto(null);
    setPhotoPreview(null);
    setErrors({});
  };

  const RequiredMark = () => (
    <span style={{ color: AMBER, marginLeft: 3 }}>*</span>
  );

  return (
    <PageShell navActive="profile">
      <PageHeader
        title="Refer a Business"
        sub="\u30D3\u30B8\u30CD\u30B9\u3092\u7D39\u4ECB\u3059\u308B"
        onBack={() => window.history.back()}
      />

      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 20 }}>
        Thank you for your Loyalty. We will do our best to add this business to Hush Loyalty and seek a reward for you if successful.
      </p>

      {submitted && (
        <div style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 14, padding: "16px 18px", marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: AMBER }}>Thank you! We'll review your referral.</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 4 }}>
            ありがとうございます！ご紹介を確認します。
          </div>
        </div>
      )}

      <GlassSection>
        {/* Business Name */}
        <div style={{ marginBottom: 16 }}>
          <label style={LABEL_STYLE}>Business Name <RequiredMark /></label>
          <input
            style={{ ...INPUT_STYLE, ...(errors.businessName ? { borderColor: "#ef4444" } : {}) }}
            placeholder="Enter business name"
            value={form.businessName}
            onChange={set("businessName")}
          />
          {errors.businessName && <div style={ERROR_STYLE}>{errors.businessName}</div>}
        </div>

        {/* Business Type — custom dropdown */}
        <div style={{ marginBottom: 16, position: "relative" }}>
          <label style={LABEL_STYLE}>Business Type <RequiredMark /></label>
          <div
            onClick={() => setDropdownOpen((o) => !o)}
            style={{
              ...INPUT_STYLE,
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              ...(errors.businessType ? { borderColor: "#ef4444" } : {}),
            }}
          >
            <span style={{ color: form.businessType ? "white" : "rgba(255,255,255,0.35)" }}>
              {form.businessType || "Select business type"}
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points={dropdownOpen ? "18 15 12 9 6 15" : "6 9 12 15 18 9"} />
            </svg>
          </div>
          {dropdownOpen && (
            <div style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              zIndex: 50,
              marginTop: 4,
              background: "rgba(30,30,40,0.97)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 12,
              overflow: "hidden",
            }}>
              {BUSINESS_TYPES.map((type) => (
                <div
                  key={type}
                  onClick={() => { set("businessType")(type); setDropdownOpen(false); }}
                  style={{
                    padding: "12px 16px",
                    fontSize: 14,
                    color: form.businessType === type ? AMBER : "white",
                    cursor: "pointer",
                    borderBottom: "1px solid rgba(255,255,255,0.07)",
                    background: form.businessType === type ? "rgba(245,158,11,0.08)" : "transparent",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = form.businessType === type ? "rgba(245,158,11,0.08)" : "transparent"; }}
                >
                  {type}
                </div>
              ))}
            </div>
          )}
          {errors.businessType && <div style={ERROR_STYLE}>{errors.businessType}</div>}
        </div>

        {/* Telephone */}
        <div style={{ marginBottom: 16 }}>
          <label style={LABEL_STYLE}>Telephone Number <RequiredMark /></label>
          <input
            style={{ ...INPUT_STYLE, ...(errors.telephone ? { borderColor: "#ef4444" } : {}) }}
            placeholder="Enter telephone number"
            value={form.telephone}
            onChange={set("telephone")}
          />
          {errors.telephone && <div style={ERROR_STYLE}>{errors.telephone}</div>}
        </div>

        {/* Address */}
        <div style={{ marginBottom: 16 }}>
          <label style={LABEL_STYLE}>Address <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>(optional)</span></label>
          <input
            style={INPUT_STYLE}
            placeholder="Enter address"
            value={form.address}
            onChange={set("address")}
          />
        </div>

        {/* Photo Upload */}
        <div style={{ marginBottom: 16 }}>
          <label style={LABEL_STYLE}>Photo Upload <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>(optional)</span></label>
          <input type="file" accept="image/*" ref={fileRef} onChange={handlePhoto} style={{ display: "none" }} />
          <button
            onClick={() => fileRef.current?.click()}
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              padding: "12px 18px",
              color: "rgba(255,255,255,0.7)",
              fontSize: 13,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            {photo ? photo.name : "Choose a photo"}
          </button>
          {photoPreview && (
            <div style={{ marginTop: 10 }}>
              <img src={photoPreview} alt="Preview" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)" }} />
            </div>
          )}
        </div>

        {/* Comments */}
        <div style={{ marginBottom: 8 }}>
          <label style={LABEL_STYLE}>Comments / Other info</label>
          <textarea
            style={{ ...INPUT_STYLE, minHeight: 80, resize: "vertical" }}
            placeholder="Any additional information"
            value={form.comments}
            onChange={set("comments")}
          />
        </div>
      </GlassSection>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        style={{
          width: "100%",
          padding: "16px 0",
          background: AMBER,
          color: "#000",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 1,
          border: "none",
          borderRadius: 14,
          cursor: "pointer",
          marginTop: 8,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        SUBMIT
      </button>
    </PageShell>
  );
}

/* ───────────────────────── CommonPhrase ───────────────────────── */

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ja", label: "Japanese" },
  { code: "zh", label: "Chinese Simplified" },
  { code: "th", label: "Thai" },
  { code: "ko", label: "Korean" },
  { code: "vi", label: "Vietnamese" },
];

const PHRASES = {
  en: [
    "I would like to get a digital stamp card, can I please have your business QR code?",
    "I would like to get my digital stamp card stamped.",
    "I have collected enough stamps for a reward and would like to redeem now.",
    "Does your business have a digital loyalty card system with Hush Loyalty?",
    "How many stamps do I need to collect for a reward?",
    "When do my stamps expire?",
    "Can I use the Hush Loyalty app here?",
  ],
  ja: [
    "\u30C7\u30B8\u30BF\u30EB\u30B9\u30BF\u30F3\u30D7\u30AB\u30FC\u30C9\u3092\u53D6\u5F97\u3057\u305F\u3044\u306E\u3067\u3059\u304C\u3001\u30D3\u30B8\u30CD\u30B9QR\u30B3\u30FC\u30C9\u3092\u3044\u305F\u3060\u3051\u307E\u3059\u304B\uFF1F",
    "\u30C7\u30B8\u30BF\u30EB\u30B9\u30BF\u30F3\u30D7\u30AB\u30FC\u30C9\u306B\u30B9\u30BF\u30F3\u30D7\u3092\u62BC\u3057\u3066\u3082\u3089\u3044\u305F\u3044\u306E\u3067\u3059\u304C\u3002",
    "\u5831\u916C\u306B\u5FC5\u8981\u306A\u30B9\u30BF\u30F3\u30D7\u304C\u96C6\u307E\u308A\u307E\u3057\u305F\u306E\u3067\u3001\u4ECA\u3059\u3050\u5F15\u304D\u63DB\u3048\u305F\u3044\u3067\u3059\u3002",
    "\u3053\u3061\u3089\u306E\u304A\u5E97\u306B\u306FHush Loyalty\u306E\u30C7\u30B8\u30BF\u30EB\u30ED\u30A4\u30E4\u30EB\u30C6\u30A3\u30AB\u30FC\u30C9\u30B7\u30B9\u30C6\u30E0\u306F\u3042\u308A\u307E\u3059\u304B\uFF1F",
    "\u5831\u916C\u3092\u5F97\u308B\u305F\u3081\u306B\u3044\u304F\u3064\u306E\u30B9\u30BF\u30F3\u30D7\u3092\u96C6\u3081\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u304B\uFF1F",
    "\u30B9\u30BF\u30F3\u30D7\u306E\u6709\u52B9\u671F\u9650\u306F\u3044\u3064\u3067\u3059\u304B\uFF1F",
    "\u3053\u3053\u3067Hush Loyalty\u30A2\u30D7\u30EA\u3092\u4F7F\u3048\u307E\u3059\u304B\uFF1F",
  ],
  zh: [
    "\u6211\u60F3\u83B7\u53D6\u4E00\u5F20\u6570\u5B57\u96C6\u7AE0\u5361\uFF0C\u53EF\u4EE5\u7ED9\u6211\u60A8\u7684\u5546\u5BB6\u4E8C\u7EF4\u7801\u5417\uFF1F",
    "\u6211\u60F3\u5728\u6211\u7684\u6570\u5B57\u96C6\u7AE0\u5361\u4E0A\u76D6\u7AE0\u3002",
    "\u6211\u5DF2\u7ECF\u96C6\u591F\u4E86\u5151\u6362\u5956\u52B1\u7684\u5370\u7AE0\uFF0C\u60F3\u73B0\u5728\u5151\u6362\u3002",
    "\u8D35\u5E97\u6709Hush Loyalty\u7684\u6570\u5B57\u4F1A\u5458\u5361\u7CFB\u7EDF\u5417\uFF1F",
    "\u6211\u9700\u8981\u96C6\u591A\u5C11\u4E2A\u5370\u7AE0\u624D\u80FD\u83B7\u5F97\u5956\u52B1\uFF1F",
    "\u6211\u7684\u5370\u7AE0\u4EC0\u4E48\u65F6\u5019\u8FC7\u671F\uFF1F",
    "\u8FD9\u91CC\u53EF\u4EE5\u4F7F\u7528Hush Loyalty\u5E94\u7528\u5417\uFF1F",
  ],
  th: [
    "\u0E09\u0E31\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E1A\u0E31\u0E15\u0E23\u0E2A\u0E30\u0E2A\u0E21\u0E41\u0E2A\u0E15\u0E21\u0E1B\u0E4C\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25 \u0E02\u0E2D QR Code \u0E02\u0E2D\u0E07\u0E23\u0E49\u0E32\u0E19\u0E44\u0E14\u0E49\u0E44\u0E2B\u0E21\u0E04\u0E30?",
    "\u0E09\u0E31\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E2A\u0E30\u0E2A\u0E21\u0E41\u0E2A\u0E15\u0E21\u0E1B\u0E4C\u0E1A\u0E19\u0E1A\u0E31\u0E15\u0E23\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19",
    "\u0E09\u0E31\u0E19\u0E2A\u0E30\u0E2A\u0E21\u0E41\u0E2A\u0E15\u0E21\u0E1B\u0E4C\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27 \u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E41\u0E25\u0E01\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49\u0E04\u0E48\u0E30",
    "\u0E23\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13\u0E21\u0E35\u0E23\u0E30\u0E1A\u0E1A\u0E1A\u0E31\u0E15\u0E23\u0E2A\u0E21\u0E32\u0E0A\u0E34\u0E01\u0E14\u0E34\u0E08\u0E34\u0E17\u0E31\u0E25\u0E01\u0E31\u0E1A Hush Loyalty \u0E44\u0E2B\u0E21\u0E04\u0E30?",
    "\u0E09\u0E31\u0E19\u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E30\u0E2A\u0E21\u0E01\u0E35\u0E48\u0E41\u0E2A\u0E15\u0E21\u0E1B\u0E4C\u0E16\u0E36\u0E07\u0E08\u0E30\u0E44\u0E14\u0E49\u0E23\u0E32\u0E07\u0E27\u0E31\u0E25?",
    "\u0E41\u0E2A\u0E15\u0E21\u0E1B\u0E4C\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19\u0E2B\u0E21\u0E14\u0E2D\u0E32\u0E22\u0E38\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E44\u0E2B\u0E23\u0E48?",
    "\u0E17\u0E35\u0E48\u0E19\u0E35\u0E48\u0E43\u0E0A\u0E49\u0E41\u0E2D\u0E1B Hush Loyalty \u0E44\u0E14\u0E49\u0E44\u0E2B\u0E21\u0E04\u0E30?",
  ],
  ko: [
    "\uB514\uC9C0\uD138 \uC2A4\uD0EC\uD504 \uCE74\uB4DC\uB97C \uBC1B\uACE0 \uC2F6\uC740\uB370, \uBE44\uC988\uB2C8\uC2A4 QR \uCF54\uB4DC\uB97C \uC8FC\uC2E4 \uC218 \uC788\uB098\uC694?",
    "\uB514\uC9C0\uD138 \uC2A4\uD0EC\uD504 \uCE74\uB4DC\uC5D0 \uC2A4\uD0EC\uD504\uB97C \uCC0D\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4.",
    "\uBCF4\uC0C1\uC744 \uBC1B\uC744 \uB9CC\uD07C \uC2A4\uD0EC\uD504\uB97C \uBAA8\uC558\uC73C\uB2C8 \uC9C0\uAE08 \uAD50\uD658\uD558\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4.",
    "\uC774 \uB9E4\uC7A5\uC5D0 Hush Loyalty \uB514\uC9C0\uD138 \uBA64\uBC84\uC2ED \uCE74\uB4DC \uC2DC\uC2A4\uD15C\uC774 \uC788\uB098\uC694?",
    "\uBCF4\uC0C1\uC744 \uBC1B\uC73C\uB824\uBA74 \uC2A4\uD0EC\uD504\uB97C \uBA87 \uAC1C \uBAA8\uC544\uC57C \uD558\uB098\uC694?",
    "\uC2A4\uD0EC\uD504 \uC720\uD6A8\uAE30\uAC04\uC740 \uC5B8\uC81C\uAE4C\uC9C0\uC778\uAC00\uC694?",
    "\uC5EC\uAE30\uC11C Hush Loyalty \uC571\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC788\uB098\uC694?",
  ],
  vi: [
    "T\u00F4i mu\u1ED1n nh\u1EADn th\u1EBB t\u00EDch \u0111i\u1EC3m k\u1EF9 thu\u1EADt s\u1ED1, cho t\u00F4i xin m\u00E3 QR c\u1EE7a c\u1EEDa h\u00E0ng \u0111\u01B0\u1EE3c kh\u00F4ng?",
    "T\u00F4i mu\u1ED1n \u0111\u00F3ng d\u1EA5u v\u00E0o th\u1EBB t\u00EDch \u0111i\u1EC3m k\u1EF9 thu\u1EADt s\u1ED1 c\u1EE7a t\u00F4i.",
    "T\u00F4i \u0111\u00E3 t\u00EDch \u0111\u1EE7 tem \u0111\u1EC3 nh\u1EADn th\u01B0\u1EDFng v\u00E0 mu\u1ED1n \u0111\u1ED5i ngay b\u00E2y gi\u1EDD.",
    "C\u1EEDa h\u00E0ng c\u00F3 h\u1EC7 th\u1ED1ng th\u1EBB kh\u00E1ch h\u00E0ng th\u00E2n thi\u1EBFt k\u1EF9 thu\u1EADt s\u1ED1 v\u1EDBi Hush Loyalty kh\u00F4ng?",
    "T\u00F4i c\u1EA7n t\u00EDch bao nhi\u00EAu tem \u0111\u1EC3 nh\u1EADn th\u01B0\u1EDFng?",
    "Tem c\u1EE7a t\u00F4i khi n\u00E0o h\u1EBFt h\u1EA1n?",
    "T\u00F4i c\u00F3 th\u1EC3 s\u1EED d\u1EE5ng \u1EE9ng d\u1EE5ng Hush Loyalty \u1EDF \u0111\u00E2y kh\u00F4ng?",
  ],
};

const LANG_PILL_STYLE = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 20,
  padding: "10px 14px",
  color: "white",
  fontSize: 13,
  outline: "none",
  fontFamily: "'Inter', sans-serif",
  cursor: "pointer",
  flex: 1,
  textAlign: "center",
  appearance: "none",
  WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='rgba(255,255,255,0.5)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  paddingRight: 32,
};

export function CommonPhrase() {
  const [lang1, setLang1] = useState("en");
  const [lang2, setLang2] = useState("ja");

  const getLangLabel = (code) => LANGUAGES.find((l) => l.code === code)?.label || code;

  return (
    <PageShell navActive="profile">
      <PageHeader
        title="Common Phrase"
        sub="\u30B3\u30E2\u30F3\u30D5\u30EC\u30FC\u30BA"
        onBack={() => window.history.back()}
      />

      <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: 20 }}>
        Common phrases associated with the HushLoyalty app, provided to assist customers and businesses communicating.
      </p>

      {/* Language selectors */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <select
          value={lang1}
          onChange={(e) => setLang1(e.target.value)}
          style={LANG_PILL_STYLE}
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code} style={{ background: "#1a1a2e", color: "white" }}>
              {l.label}
            </option>
          ))}
        </select>
        <select
          value={lang2}
          onChange={(e) => setLang2(e.target.value)}
          style={LANG_PILL_STYLE}
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code} style={{ background: "#1a1a2e", color: "white" }}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      {/* Phrase list */}
      {PHRASES.en.map((_, i) => (
        <GlassSection key={i} style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              background: "rgba(245,158,11,0.15)",
              color: AMBER,
              fontSize: 12,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: 1,
            }}>
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              {/* Language 1 */}
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", lineHeight: 1.5, marginBottom: 8 }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 3 }}>
                  {getLangLabel(lang1)}
                </span>
                {PHRASES[lang1][i]}
              </div>
              {/* Divider */}
              <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 8 }} />
              {/* Language 2 */}
              <div style={{ fontSize: 14, color: "rgba(245,158,11,0.7)", lineHeight: 1.5 }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 3 }}>
                  {getLangLabel(lang2)}
                </span>
                {PHRASES[lang2][i]}
              </div>
            </div>
          </div>
        </GlassSection>
      ))}
    </PageShell>
  );
}
