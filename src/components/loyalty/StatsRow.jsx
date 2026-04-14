import React from "react";
import { WalletCards, Timer } from "lucide-react";
import GlassCard from "./GlassCard";
import { useLanguage } from "../../lib/LanguageContext";

export default function StatsRow({ activeCards = 16, expiringStamps = 2 }) {
  const { t, tSecondary } = useLanguage();
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Stamp Card Wallet */}
      <GlassCard className="px-3 py-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)"
            }}
          >
            <WalletCards className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-extrabold text-white leading-none" style={{fontSize: "28px", color: "#F59E0B"}}>{activeCards}</span>
            <span className="text-[9px] text-white/50 font-medium leading-none">{t('active')}</span>
          </div>
        </div>
        <p className="text-white font-bold text-[10px] mt-1 leading-tight">{t('stampCardWallet')}</p>
        <p className="text-[8px] font-noto leading-tight" style={{opacity: "0.45", color: "white"}}>{tSecondary('stampCardWallet')}</p>
      </GlassCard>

      {/* Stamps Expiring */}
      <GlassCard className="px-3 py-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)"
            }}
          >
            <Timer className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-extrabold text-white leading-none" style={{fontSize: "28px", color: "#F59E0B"}}>{expiringStamps}</span>
            <span className="text-[9px] text-white/50 font-medium leading-none">{t('stamps')}</span>
          </div>
        </div>
        <p className="text-white font-bold text-[10px] mt-1 leading-tight">{t('stampsExpiring')}</p>
        <p className="text-[8px] font-noto leading-tight" style={{opacity: "0.45", color: "white"}}>{tSecondary('stampsExpiring')}</p>
      </GlassCard>
    </div>
  );
}