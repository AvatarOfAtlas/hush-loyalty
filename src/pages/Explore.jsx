import { useState } from "react";
import { PageShell, PageHeader, EmptyState } from "../components/shared/index.jsx";

const CATEGORIES = ["All", "Massage", "Spa", "Wellness", "Relaxation", "Beauty"];

const BUSINESSES = [
  { id: 1, name: "Serenity Massage",   category: "Massage",    initials: "SM", color: "#0f1c2e", accent: "#e8d5a3", stamps: 10, rating: 4.9, distance: "0.3km", featured: true,  reward: "Free 60min Massage" },
  { id: 2, name: "Lotus Therapy",      category: "Wellness",   initials: "LT", color: "#1a0a2e", accent: "#d4b8f0", stamps: 15, rating: 4.8, distance: "0.7km", featured: true,  reward: "Free Aromatherapy" },
  { id: 3, name: "Zen Garden Spa",     category: "Spa",        initials: "ZG", color: "#0d2e1e", accent: "#a8e6cc", stamps: 20, rating: 4.7, distance: "1.1km", featured: false, reward: "Free Hot Stone Treatment" },
  { id: 4, name: "Harmony Wellness",   category: "Wellness",   initials: "HW", color: "#5c2940", accent: "#f5c6d8", stamps: 20, rating: 4.6, distance: "1.4km", featured: false, reward: "Free Deep Tissue Massage" },
  { id: 5, name: "Cloud Nine Massage", category: "Massage",    initials: "CN", color: "#0a0a0a", accent: "#d4a843", stamps: 10, rating: 4.8, distance: "1.8km", featured: false, reward: "Free Express Massage" },
  { id: 6, name: "The Still Point",    category: "Relaxation", initials: "SP", color: "#1c1c1e", accent: "#e8e8ea", stamps: 15, rating: 4.5, distance: "2.1km", featured: false, reward: "Free Relaxation Package" },
  { id: 7, name: "Pure Bliss Studio",  category: "Beauty",     initials: "PB", color: "#0f1c2e", accent: "#e8d5a3", stamps: 12, rating: 4.7, distance: "2.3km", featured: false, reward: "Free Bliss Session" },
];

function BusinessCard({ biz, onTap }) {
  return (
    <button onClick={() => onTap(biz)} style={{ width: "100%", background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}>
      <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: "16px", marginBottom: 10, display: "flex", gap: 14, alignItems: "center" }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: biz.color, border: `1px solid ${biz.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: biz.accent, flexShrink: 0 }}>
          {biz.initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{biz.name}</div>
            <div style={{ fontSize: 12, color: "#F59E0B", fontWeight: 600, flexShrink: 0 }}>★ {biz.rating}</div>
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{biz.category} · {biz.distance}</div>
          <div style={{ fontSize: 11, color: biz.accent, marginTop: 4, opacity: 0.8 }}>🎁 {biz.reward}</div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </button>
  );
}

function FeaturedCard({ biz, onTap }) {
  return (
    <button onClick={() => onTap(biz)} style={{ flexShrink: 0, width: 200, background: "none", border: "none", padding: 0, cursor: "pointer", scrollSnapAlign: "start" }}>
      <div style={{ height: 130, borderRadius: 16, background: biz.color, border: `1px solid ${biz.accent}33`, position: "relative", overflow: "hidden", marginBottom: 8 }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "14px 16px" }}>
          <div style={{ fontSize: 10, color: biz.accent, fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", opacity: 0.8 }}>Featured</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: biz.accent }}>{biz.name}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{biz.stamps} stamp card · {biz.distance}</div>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function Explore() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = BUSINESSES.filter(b => (category === "All" || b.category === category) && (search === "" || b.name.toLowerCase().includes(search.toLowerCase())));
  const featured = BUSINESSES.filter(b => b.featured);
  const handleTap = (biz) => { window.location.href = `/Business/${biz.id}`; };

  return (
    <PageShell navActive="explore">
      <PageHeader title="Explore" sub="探す" />
      <div style={{ position: "relative", marginBottom: 16 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search businesses · 店舗を検索" style={{ width: "100%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "12px 14px 12px 40px", color: "white", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 24, paddingBottom: 4 }} className="no-scrollbar">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)} style={{ flexShrink: 0, padding: "7px 16px", borderRadius: 20, border: category === cat ? "1px solid #F59E0B" : "1px solid rgba(255,255,255,0.12)", background: category === cat ? "#F59E0B" : "rgba(255,255,255,0.05)", color: category === cat ? "#000" : "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s ease" }}>
            {cat}
          </button>
        ))}
      </div>
      {category === "All" && search === "" && (
        <>
          <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Featured · <span style={{ fontFamily: "'Noto Sans JP', sans-serif", textTransform: "none" }}>おすすめ</span></div>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", marginBottom: 24, scrollSnapType: "x mandatory" }} className="no-scrollbar">
            {featured.map(biz => <FeaturedCard key={biz.id} biz={biz} onTap={handleTap} />)}
          </div>
        </>
      )}
      <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.45)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>
        {category === "All" ? "Nearby" : category} · <span style={{ fontFamily: "'Noto Sans JP', sans-serif", textTransform: "none" }}>近く</span>
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>} title="No businesses found" sub="Try a different category or search term." />
      ) : (
        filtered.map(biz => <BusinessCard key={biz.id} biz={biz} onTap={handleTap} />)
      )}
    </PageShell>
  );
}
