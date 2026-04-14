import React from "react";
import { Star, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import GlassCard from "./GlassCard";
import { useLanguage } from "../../lib/LanguageContext";

export default function TotalStampsCard({ count = 31 }) {
  const { t, tSecondary } = useLanguage();
  return (
    <GlassCard className="px-3 py-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-black text-white tracking-tight font-inter leading-none" style={{fontSize: "44px", color: "#F59E0B"}}>
            {count}
          </span>
          <div
            className="w-8 h-8 rounded-[16px] flex items-center justify-center shrink-0"
            style={{
              background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
              boxShadow: "0 0 12px rgba(251,191,36,0.7), 0 0 28px rgba(251,191,36,0.4)",
            }}
          >
            <Star className="w-4 h-4 text-white fill-white" />
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-white font-bold text-xs leading-snug">
            {t('totalStamps')}
          </p>
          <p className="font-noto leading-snug" style={{fontSize: "10px", opacity: "0.45", color: "white"}}>
            {tSecondary('totalStamps')}
          </p>
        </div>
        <Link to="/cards" className="w-8 h-8 rounded-[16px] transition-all flex items-center justify-center flex-shrink-0" style={{background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)"}}>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </GlassCard>
  );
}