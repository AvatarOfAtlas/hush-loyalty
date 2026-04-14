import { createContext, useContext, useState, useEffect } from "react";

export const LANGUAGES = {
  en: { code: "en", label: "EN", nativeName: "English",    flag: "🇬🇧", fontFamily: "'Inter', sans-serif" },
  ja: { code: "ja", label: "JA", nativeName: "日本語",      flag: "🇯🇵", fontFamily: "'Noto Sans JP', sans-serif" },
  zh: { code: "zh", label: "ZH", nativeName: "中文",        flag: "🇨🇳", fontFamily: "'Noto Sans SC', sans-serif" },
  th: { code: "th", label: "TH", nativeName: "ภาษาไทย",    flag: "🇹🇭", fontFamily: "'Noto Sans Thai', sans-serif" },
  ko: { code: "ko", label: "KO", nativeName: "한국어",      flag: "🇰🇷", fontFamily: "'Noto Sans KR', sans-serif" },
  vi: { code: "vi", label: "VI", nativeName: "Tiếng Việt", flag: "🇻🇳", fontFamily: "'Inter', sans-serif" },
};

export const STRINGS = {
  en: {
    greeting: "Hello", greetingSub: "Welcome back",
    totalStamps: "Total Stamps", totalStampsSub: "Your loyalty points",
    cardWallet: "Stamp Card Wallet", cardWalletSub: "Active cards",
    expiring: "Stamps Expiring", expiringSub: "Act before they expire",
    active: "active", stamps: "stamps",
    activityLog: "Activity Log", rewardAvail: "Reward Available",
    memberSince: "Member since 2024",
    myCards: "My Cards", scan: "Scan", myQR: "My QR", profile: "Profile", home: "Home",
  },
  ja: {
    greeting: "こんにちは", greetingSub: "おかえりなさい",
    totalStamps: "合計スタンプ", totalStampsSub: "ロイヤルティポイント",
    cardWallet: "スタンプカード入れ", cardWalletSub: "アクティブなカード",
    expiring: "期限切れのスタンプ", expiringSub: "期限が切れる前に",
    active: "アクティブ", stamps: "スタンプ",
    activityLog: "アクティビティログ", rewardAvail: "特典あり",
    memberSince: "2024年からのメンバー",
    myCards: "カード", scan: "スキャン", myQR: "QRコード", profile: "マイページ", home: "ホーム",
  },
  zh: {
    greeting: "你好", greetingSub: "欢迎回来",
    totalStamps: "总印章数", totalStampsSub: "您的积分",
    cardWallet: "印章卡钱包", cardWalletSub: "活跃卡片",
    expiring: "即将到期", expiringSub: "请及时使用",
    active: "活跃", stamps: "印章",
    activityLog: "活动记录", rewardAvail: "奖励可用",
    memberSince: "2024年会员",
    myCards: "卡片", scan: "扫描", myQR: "我的QR", profile: "我的", home: "首页",
  },
  th: {
    greeting: "สวัสดี", greetingSub: "ยินดีต้อนรับกลับ",
    totalStamps: "แสตมป์ทั้งหมด", totalStampsSub: "คะแนนสะสม",
    cardWallet: "กระเป๋าการ์ดแสตมป์", cardWalletSub: "การ์ดที่ใช้งาน",
    expiring: "แสตมป์ใกล้หมดอายุ", expiringSub: "ใช้ก่อนหมดอายุ",
    active: "ใช้งาน", stamps: "แสตมป์",
    activityLog: "บันทึกกิจกรรม", rewardAvail: "มีรางวัล",
    memberSince: "สมาชิกตั้งแต่ 2024",
    myCards: "บัตร", scan: "สแกน", myQR: "QR ของฉัน", profile: "โปรไฟล์", home: "หน้าหลัก",
  },
  ko: {
    greeting: "안녕하세요", greetingSub: "다시 오신 것을 환영합니다",
    totalStamps: "총 스탬프", totalStampsSub: "로열티 포인트",
    cardWallet: "스탬프 카드 지갑", cardWalletSub: "활성 카드",
    expiring: "만료 예정 스탬프", expiringSub: "기한 전에 사용하세요",
    active: "활성", stamps: "스탬프",
    activityLog: "활동 기록", rewardAvail: "보상 가능",
    memberSince: "2024년 회원",
    myCards: "카드", scan: "스캔", myQR: "내 QR", profile: "프로필", home: "홈",
  },
  vi: {
    greeting: "Xin chào", greetingSub: "Chào mừng trở lại",
    totalStamps: "Tổng tem", totalStampsSub: "Điểm tích lũy",
    cardWallet: "Ví thẻ tem", cardWalletSub: "Thẻ đang hoạt động",
    expiring: "Tem sắp hết hạn", expiringSub: "Dùng trước khi hết hạn",
    active: "hoạt động", stamps: "tem",
    activityLog: "Nhật ký hoạt động", rewardAvail: "Có phần thưởng",
    memberSince: "Thành viên từ 2024",
    myCards: "Thẻ", scan: "Quét", myQR: "QR của tôi", profile: "Hồ sơ", home: "Trang chủ",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [primaryLang,   setPrimaryLang]   = useState(() => localStorage.getItem("hl_primary")   || "en");
  const [secondaryLang, setSecondaryLang] = useState(() => localStorage.getItem("hl_secondary") || "ja");

  const setLanguages = (primary, secondary) => {
    setPrimaryLang(primary);
    setSecondaryLang(secondary);
    localStorage.setItem("hl_primary",   primary);
    localStorage.setItem("hl_secondary", secondary);
  };

  // t = primary string, s = secondary string (empty if same lang or missing)
  const t = (key) => STRINGS[primaryLang]?.[key]   ?? STRINGS.en[key] ?? key;
  const s = (key) => primaryLang === secondaryLang ? "" : (STRINGS[secondaryLang]?.[key] ?? "");

  return (
    <LanguageContext.Provider value={{ primaryLang, secondaryLang, setLanguages, t, s, LANGUAGES, STRINGS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
