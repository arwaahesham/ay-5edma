import React from "react";
import { categories } from "../data/services.js";
import CategoryCard from "./CategoryCard.jsx";

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white dark:bg-[#0f1712]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary dark:text-secondary font-semibold">خدماتنا</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
            استكشف كل فئات الخدمات
          </h2>
          <p className="text-ink/60 dark:text-white/60 mt-3">
            اختر التصنيف المناسب لاحتياجك واستعرض الخدمات المتوفرة داخله
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.slug} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
