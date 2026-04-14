import React from "react";

export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-[20px] ${className}`}
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.2)"
      }}
    >
      {children}
    </div>
  );
}