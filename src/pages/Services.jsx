import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaTimes } from "react-icons/fa";
import { categories, getCategory, getServicesByCategory } from "../data/services.js";
import CategoryCard from "../components/CategoryCard.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import SearchFilter from "../components/SearchFilter.jsx";
import { GridSkeleton } from "../components/Loader.jsx";
import BookingForm from "../components/BookingForm.jsx";

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get("category");
  const bookingServiceId = searchParams.get("service");

  const category = categorySlug ? getCategory(categorySlug) : null;
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState(800);

  useEffect(() => {
    if (categorySlug) {
      setLoading(true);
      const timeout = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [categorySlug]);

  const allServices = useMemo(
    () => (category ? getServicesByCategory(category.slug) : []),
    [category]
  );

  const filtered = useMemo(() => {
    let list = allServices.filter(
      (s) =>
        s.title.includes(search) &&
        s.price <= priceRange
    );
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "ar"));
    return list;
  }, [allServices, search, sortBy, priceRange]);

  const closeBookingModal = () => {
    if (categorySlug) {
      setSearchParams({ category: categorySlug });
    } else {
      setSearchParams({});
    }
  };

  const Icon = category?.icon;

  return (
    <div className="pt-24 min-h-screen flex flex-col bg-white dark:bg-[#0f1712]">
      {/* Category Header */}
      {!category ? (
        <section className="py-16 bg-gradient-to-b from-mint to-white dark:from-white/5 dark:to-transparent text-center">
          <div className="max-w-3xl mx-auto px-5">
            <span className="text-primary dark:text-secondary font-semibold">خدماتنا</span>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
              كل الخدمات المنزلية التي تحتاجها
            </h1>
            <p className="text-ink/60 dark:text-white/60 mt-3">
              اختر التصنيف المناسب لتستعرض كل الخدمات الفرعية المتاحة تحته
            </p>
          </div>
        </section>
      ) : (
        <section className="relative py-16 bg-gradient-to-b from-mint to-white dark:from-white/5 dark:to-transparent">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <button
              onClick={() => setSearchParams({})}
              className="inline-flex items-center gap-2 text-primary dark:text-secondary text-sm font-semibold mb-5 hover:opacity-80 transition-opacity"
            >
              <FaArrowRight /> كل الخدمات
            </button>
            <div className="flex items-center gap-4">
              {Icon && (
                <span className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center text-2xl">
                  <Icon />
                </span>
              )}
              <div>
                <h1 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white">
                  {category.title}
                </h1>
                <p className="text-ink/60 dark:text-white/60 mt-1">{category.description}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <div className="flex-grow">
        {!category ? (
          // Category Grid View
          <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <CategoryCard key={cat.slug} category={cat} index={i} />
              ))}
            </div>
          </section>
        ) : (
          // Services List View for Selected Category
          <section className="max-w-7xl mx-auto px-5 md:px-8 py-12">
            <SearchFilter
              search={search}
              setSearch={setSearch}
              sortBy={sortBy}
              setSortBy={setSortBy}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />

            {loading ? (
              <GridSkeleton count={6} />
            ) : filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-ink/50 dark:text-white/50"
              >
                لا توجد خدمات مطابقة لبحثك.
              </motion.div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((s, i) => (
                  <ServiceCard key={s.id} service={s} categoryIcon={Icon} index={i} />
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingServiceId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBookingModal}
              className="absolute inset-0"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl bg-white dark:bg-[#0f1712] rounded-3xl shadow-2xl border border-primary/5 dark:border-white/5 max-h-[90vh] overflow-y-auto p-4 md:p-6"
            >
              <button
                onClick={closeBookingModal}
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-mint text-primary dark:bg-white/10 dark:text-mint flex items-center justify-center hover:bg-primary hover:text-white transition-colors z-10"
                aria-label="إغلاق"
              >
                <FaTimes size={14} />
              </button>
              
              <div className="pt-6">
                <BookingForm />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
