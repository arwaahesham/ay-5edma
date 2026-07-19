import React from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchFilter({
  search,
  setSearch,
  sortBy,
  setSortBy,
  priceRange,
  setPriceRange,
  maxPrice = 800,
}) {
  return (
    <div className="bg-white dark:bg-white/5 rounded-2xl shadow-card p-5 md:p-6 grid md:grid-cols-3 gap-4 mb-10">
      <div className="relative md:col-span-1">
        <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/40" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="بحث عن خدمة..."
          className="w-full rounded-xl border border-primary/15 dark:border-white/10 bg-transparent pr-11 pl-4 py-3 outline-none focus:border-primary"
        />
      </div>

    </div>
  );
}
