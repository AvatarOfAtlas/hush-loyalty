import React from "react";
import { Bell, Globe } from "lucide-react";
import { useLanguage } from "../../lib/LanguageContext";

export default function Header({ userName = "Atlas" }) {
  const { mainLang, secondaryLang, toggleLanguage, t, tSecondary } = useLanguage();

  return (
    <div>
      {/* Top bar with safe area for iOS notch */}
      <div className="flex items-center justify-between mb-2 safe-area-inset-top" style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top))' }}>
        <h2 className="text-xl tracking-tight">
          <span
            className="font-black text-white"
            style={{ textShadow: "0 0 8px #fff, 0 0 20px rgba(147,197,253,1), 0 0 50px rgba(99,160,255,0.9), 0 0 80px rgba(59,130,246,0.6)" }}
          >Hush</span>
          <span
            className="font-light text-blue-100"
            style={{ textShadow: "0 0 8px rgba(147,197,253,0.9), 0 0 25px rgba(99,160,255,0.7), 0 0 50px rgba(59,130,246,0.5)" }}
          >Loyalty</span>
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white text-xs font-bold"
            title={`${mainLang === 'en' ? 'EN' : '日'}/${mainLang === 'en' ? '日' : 'EN'}`}
          >
            {mainLang === 'en' ? 'EN' : '日'}
          </button>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
            alt="avatar"
            className="w-9 h-9 rounded-full border-2 border-white/20 object-cover"
          />
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
            <Bell className="w-4 h-4 text-white/70" />
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div className="mb-2">
       <h1 className="text-white font-black leading-tight tracking-tight" style={{fontSize: "40px"}}>
         {t('hello')}, {userName}
       </h1>
       <p className="font-noto mt-0.5" style={{fontSize: "10px", opacity: "0.45", color: "white"}}>
         {tSecondary('hello')}、{userName}
       </p>
      </div>
    </div>
  );
}