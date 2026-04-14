import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, CreditCard, ScanLine, Map, User } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", sublabel: "ホーム", path: "/" },
  { icon: CreditCard, label: "My Cards", sublabel: "カード", path: "/cards" },
  { icon: ScanLine, label: "Scan", sublabel: "スキャン", path: "/scan" },
  { icon: Map, label: "Explore", sublabel: "探す", path: "/explore" },
  { icon: User, label: "Profile", sublabel: "マイページ", path: "/profile" },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed z-50" style={{ bottom: "16px", left: "16px", right: "16px" }}>
      <div className="mx-auto w-full max-w-[390px]">
        <div 
          className="rounded-[32px] flex items-center justify-around px-3 py-2"
          style={{
            background: "rgba(15,23,42,0.8)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
            margin: "0 4px 16px 4px"
          }}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-[20px] transition-all duration-200"
                style={{
                  color: isActive ? "#F59E0B" : "rgba(255,255,255,0.6)"
                }}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.8} style={{filter: isActive ? "drop-shadow(0 0 8px rgba(245,158,11,0.7))" : "none"}} />
                <span className="text-[9px] font-medium leading-none">{item.label}</span>
                <span className="text-[7px] font-noto leading-none opacity-60">{item.sublabel}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}