import React from "react";
import GlassCard from "./GlassCard";
import { useLanguage } from "../../lib/LanguageContext";

const activities = [
  { text: "Hush Coffeehouse +1 Stamp", time: "3h ago", isUsed: false },
  { text: "Sushi Zen +1 Stamp", time: "1d ago", isUsed: false },
  { text: "Used: 1 Free Dessert", time: "3d ago", isUsed: true },
  { text: "Hush Coffeehouse +1 Stamp", time: "5d ago", isUsed: false },
];

export default function ActivityLog() {
  const { t } = useLanguage();

  return (
    <div>
      <h3 className="text-white font-bold text-sm mb-2 px-3">{t('activityLog')}</h3>
      <div className="space-y-0">
        {activities.map((activity, i) => (
          <div key={i} className="flex items-center justify-between py-2 px-3" style={{borderBottom: "1px solid rgba(255,255,255,0.06)"}}>
            <span
              className={`text-xs font-medium ${
                activity.isUsed ? "text-white font-bold" : "text-white/80"
              }`}
            >
              {activity.text}
            </span>
            <span className="text-[11px] ml-2 whitespace-nowrap" style={{opacity: "0.45", color: "white"}}>
              ({activity.time})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}