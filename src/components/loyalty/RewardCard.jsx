import React from "react";
import GlassCard from "./GlassCard";

const defaultMerchants = ["Hush Coffeehouse", "Sushi Zen", "Sakura Bakery", "Noodle Bar"];

export default function RewardCard({ rewardCount = 1, rewardName = "Free Coffee", merchants = defaultMerchants }) {
  const hasMultiple = merchants.length > 1;
  const ticker = [...merchants, ...merchants].join("  ·  ") + "  ·  ";

  return (
    <GlassCard className="px-3 py-2">
      <div className="flex items-start gap-2">
        <span className="font-black text-white tracking-tight font-inter leading-none" style={{fontSize: "40px", color: "#F59E0B"}}>
          {rewardCount}
        </span>
        <div className="flex-1 pt-0.5 min-w-0">
          <span className="inline-block rounded-[20px] text-white text-[9px] font-bold mb-1" style={{background: "linear-gradient(135deg, #F59E0B, #D97706)", padding: "3px 10px"}}>
            {rewardCount} Reward{rewardCount > 1 ? "s" : ""} Available · <span className="font-noto text-[8px]">{rewardCount}件の特典あり</span>
          </span>
          <p className="text-white font-bold text-xs leading-tight">{rewardName}</p>
          <p className="text-[10px] mt-0.5 font-medium" style={{opacity: "0.45", color: "white"}}>
            Available Rewards / <span className="font-noto">特典利用可能</span>
          </p>

          {hasMultiple && (
            <div className="mt-1 overflow-hidden w-full">
              <div className="flex whitespace-nowrap animate-marquee text-amber-400/80 text-[10px] font-medium w-max">
                <span>{ticker}</span>
                <span aria-hidden>{ticker}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}