import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function CardFilter({ onFilterChange }) {
  const [filter, setFilter] = useState("all");

  const handleFilterChange = (e) => {
    const newFilter = e.target.value;
    setFilter(newFilter);
    onFilterChange(newFilter);
  };

  const filterLabels = {
    all: "All",
    country: "Country",
    active: "Active",
    alphabetical: "Alphabetical",
    stamps: "Most Stamps",
    favorites: "Favorites"
  };

  const calculateWidth = () => {
    const text = filterLabels[filter] || "All";
    return Math.max(90, text.length * 9 + 45);
  };

  return (
    <div className="flex flex-col items-end mb-4">
      <div className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
        <span className="font-medium">Filter</span>
        <span className="font-noto ml-1" style={{ fontSize: "10px" }}>絞り込み</span>
      </div>
      <div className="relative" style={{ width: `${calculateWidth()}px` }}>
        <select
          value={filter}
          onChange={handleFilterChange}
          className="w-full px-3 py-2 text-sm rounded-lg appearance-none cursor-pointer font-medium pr-8"
          style={{
            background: "rgba(255,255,255,0.08)",
            color: "#F59E0B",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <option value="all" style={{ background: "#1e293b", color: "white" }}>All</option>
          <option value="country" style={{ background: "#1e293b", color: "white" }}>Country</option>
          <option value="active" style={{ background: "#1e293b", color: "white" }}>Active</option>
          <option value="alphabetical" style={{ background: "#1e293b", color: "white" }}>Alphabetical</option>
          <option value="stamps" style={{ background: "#1e293b", color: "white" }}>Most Stamps</option>
          <option value="favorites" style={{ background: "#1e293b", color: "white" }}>Favorites</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
      </div>
    </div>
  );
}