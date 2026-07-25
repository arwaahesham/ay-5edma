import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaTimes, FaCalendarAlt, FaSearch } from "react-icons/fa";
import { categories, getCategory, getServicesByCategory } from "../data/services.js";
import CategoryCard from "../components/CategoryCard.jsx";
import { GridSkeleton } from "../components/Loader.jsx";
import BookingForm from "../components/BookingForm.jsx";
import Button from "../components/Button.jsx";

const filterPills = {
  cleaning: ["الكل", "تعقيم وتطهير", "تنظيف واجهات", "غسيل سجاد", "تنظيف بعد البناء", "تنظيف منازل"],
  finishing: ["الكل", "دهانات", "سيراميك", "رخام", "جبس بورد", "حدادة"],
  maintenance: ["الكل", "سباكة", "كهربائي", "نجارة", "تكييف", "أجهزة منزلية"],
  moving: ["الكل", "نقل عفش", "تغليف", "فك وتركيب", "ونش"],
  security: ["الكل", "كاميرات", "إنتركم", "إنذار"],
  daily: ["الكل", "رعاية كبار السن", "رعاية الأطفال"],
  outdoor: ["الكل", "حدائق", "ري", "تنظيف"]
};

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = searchParams.get("category");
  const bookingServiceId = searchParams.get("service");

  const category = categorySlug ? getCategory(categorySlug) : null;
  const [loading, setLoading] = useState(false);
  
  const [selectedPill, setSelectedPill] = useState("الكل");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState(2000);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categorySlug]);

  useEffect(() => {
    if (categorySlug) {
      setLoading(true);
      setSelectedPill("الكل");
      setSearch("");
      setSortBy("name");
      setPriceRange(2000);
      const timeout = setTimeout(() => setLoading(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [categorySlug]);

  const allServices = useMemo(
    () => (category ? getServicesByCategory(category.slug) : []),
    [category]
  );

  const finalFilteredServices = useMemo(() => {
    let list = allServices.filter((s) => {
      // 1. Pill filter
      const matchesPill =
        selectedPill === "الكل" ||
        selectedPill.split(" ").some((term) => s.title.includes(term) || s.description.includes(term));

      // 2. Text search
      const matchesSearch =
        !search.trim() ||
        s.title.includes(search) ||
        s.description.includes(search);

      // 3. Price Range filter
      const matchesPrice = s.price <= priceRange;

      return matchesPill && matchesSearch && matchesPrice;
    });

    // 4. Sort logic
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "ar"));

    return list;
  }, [allServices, selectedPill, search, priceRange, sortBy]);

  const closeBookingModal = () => {
    if (categorySlug) {
      setSearchParams({ category: categorySlug });
    } else {
      setSearchParams({});
    }
  };

  const Icon = category?.icon;

  return (
    <div className="pt-24 min-h-screen flex flex-col bg-white dark:bg-[#080a08]">
      {!category ? (
        <section className="py-16 bg-gradient-to-b from-mint to-white dark:from-white/5 dark:to-transparent text-center">
          <div className="max-w-3xl mx-auto px-5">
            <span className="text-primary-dark dark:text-primary font-semibold">خدماتنا</span>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
              كل الخدمات المنزلية التي تحتاجها
            </h1>
            <p className="text-ink/60 dark:text-white/60 mt-3">
              اختر التصنيف المناسب لتستعرض كل الخدمات الفرعية المتاحة تحته
            </p>
          </div>
        </section>
      ) : (
        <section className="relative py-12 bg-mint dark:bg-[#080a08] border-b border-primary/10 dark:border-primary/5">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <button
                onClick={() => setSearchParams({})}
                className="inline-flex items-center gap-2 text-primary-dark dark:text-primary text-sm font-semibold mb-4 hover:opacity-80 transition-opacity"
              >
                <FaArrowRight /> كل الخدمات
              </button>
              <h1 className="font-display font-extrabold text-3xl md:text-4xl text-primary-dark dark:text-primary mb-3">
                خدمات {category.title} الاحترافية
              </h1>
              <p className="text-ink/75 dark:text-white/60 max-w-2xl text-sm leading-relaxed">
                استمتع بـ {category.description.toLowerCase()} نستخدم أحدث التقنيات لضمان أعلى مستويات الجودة.
              </p>
            </div>
            
            <div className="bg-white border border-primary/20 dark:bg-[#111613] dark:border-white/5 px-4 py-2.5 rounded-2xl flex items-center gap-2 text-sm text-ink dark:text-white/90 shrink-0 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary-dark dark:text-primary flex items-center justify-center text-xs font-bold">✓</span>
              <span>مزود خدمة موثوق</span>
            </div>
          </div>
        </section>
      )}

      <div className="flex-grow">
        {!category ? (
          <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <CategoryCard key={cat.slug} category={cat} index={i} />
              ))}
            </div>
          </section>
        ) : (
          <section className="py-6">
            <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-5 py-4">
              <div className="overflow-x-auto flex gap-2 scrollbar-none pb-3 border-b border-primary/5 dark:border-white/5">
                {filterPills[category.slug]?.map((pill) => {
                  const isActive = selectedPill === pill;
                  return (
                    <button
                      key={pill}
                      onClick={() => setSelectedPill(pill)}
                      className={`rounded-full px-5 py-2 text-sm font-semibold border-2 transition-all shrink-0 ${
                        isActive
                          ? "bg-primary border-primary text-black"
                          : "bg-transparent border-primary/20 dark:border-white/10 text-ink/65 dark:text-white/60 hover:text-primary hover:border-primary"
                      }`}
                    >
                      {pill}
                    </button>
                  );
                })}
              </div>

              <div className="grid sm:grid-cols-3 gap-4 pt-1">
                <div className="relative">
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/35 dark:text-white/30"><FaSearch size={14} /></span>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ابحث عن خدمة محددة..."
                    className="w-full rounded-xl border border-primary/15 dark:border-white/10 bg-white dark:bg-[#111613] pr-10 pl-4 py-2.5 outline-none focus:border-primary text-ink dark:text-white text-sm transition-colors"
                  />
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full rounded-xl border border-primary/15 dark:border-white/10 bg-white dark:bg-[#111613] px-4 py-2.5 outline-none focus:border-primary text-ink dark:text-white text-sm appearance-none cursor-pointer"
                  >
                    <option value="name">ترتيب حسب الاسم (أ-ي)</option>
                    <option value="price-asc">السعر: من الأقل للأعلى</option>
                    <option value="price-desc">السعر: من الأعلى للأقل</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 bg-white dark:bg-[#111613] border border-primary/15 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-ink dark:text-white">
                  <span className="text-ink/50 dark:text-white/50 shrink-0 text-xs font-semibold">أقصى سعر:</span>
                  <input
                    type="range"
                    min="100"
                    max="2000"
                    step="50"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-primary h-1 bg-primary/20 dark:bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="font-bold text-primary-dark dark:text-primary shrink-0 text-xs">{priceRange} ج.م</span>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
                <GridSkeleton count={6} />
              </div>
            ) : finalFilteredServices.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-ink/50 dark:text-white/50"
              >
                لا توجد خدمات مطابقة لبحثك.
              </motion.div>
            ) : (
              <div className="max-w-7xl mx-auto px-5 md:px-8 py-4">
                <div className="grid md:grid-cols-3 gap-6">
                  {finalFilteredServices.map((s, i) => {
                    const isSpecialFeatured = s.id === "cl-7" || s.id === "mt-5" || s.id === "fn-5";
                    const isPopular = s.id === "cl-1" || s.id === "mt-1";
                    
                    if (isSpecialFeatured) {
                      return (
                        <motion.div
                          key={s.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                          className="md:col-span-2 rounded-3xl overflow-hidden bg-white dark:bg-[#111613] border border-primary/10 dark:border-white/5 shadow-card flex flex-col md:flex-row h-full group"
                        >
                          <div className="p-8 flex flex-col justify-between md:w-1/2 text-right">
                            <div>
                              <h3 className="font-display font-extrabold text-2xl text-primary-dark dark:text-primary mb-3">
                                {s.title}
                              </h3>
                              <p className="text-sm text-ink/70 dark:text-white/60 leading-relaxed mb-6">
                                {s.description}
                              </p>
                            </div>
                            
                            <div className="space-y-4">
                              <div className="text-sm text-ink dark:text-white/70">
                                بناءً على المعاينة: <span className="font-bold text-secondary text-lg">سعر تنافسي</span>
                              </div>
                              <Button
                                as={Link}
                                to={`/services?category=${category.slug}&service=${s.id}`}
                                className="flex items-center gap-2 w-fit !px-5 !py-2.5 text-sm font-bold"
                              >
                                <FaCalendarAlt className="ml-1 shrink-0" />
                                <span>طلب معاينة</span>
                              </Button>
                            </div>
                          </div>
                          
                          {/* Image Column */}
                          <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative">
                            <img
                              src={s.image}
                              alt={s.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        </motion.div>
                      );
                    }
                    
                    return (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        whileHover={{ y: -6 }}
                        className="rounded-3xl overflow-hidden bg-white dark:bg-[#111613] border border-primary/10 dark:border-white/5 shadow-card flex flex-col h-full group"
                      >
                        <div className="h-48 overflow-hidden relative">
                          <img
                            src={s.image}
                            alt={s.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {isPopular && (
                            <span className="absolute top-3 right-3 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full shadow-soft">
                              الأكثر طلباً
                            </span>
                          )}
                        </div>
                        
                        <div className="p-6 flex flex-col justify-between grow text-right">
                          <div>
                            <h3 className="font-bold text-lg text-ink dark:text-white mb-2 group-hover:text-primary-dark dark:group-hover:text-primary transition-colors">
                              {s.title}
                            </h3>
                            <p className="text-sm text-ink/65 dark:text-white/60 mb-6 leading-relaxed line-clamp-2">
                              {s.description}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between border-t border-primary/5 dark:border-white/5 pt-4 mt-auto">
                            <div className="text-right">
                              <span className="text-xs text-ink/40 dark:text-white/40 block">تبدأ من</span>
                              <span className="font-bold text-ink dark:text-white text-base">{s.price} ج.م</span>
                            </div>
                            
                            <Button
                              as={Link}
                              to={`/services?category=${category.slug}&service=${s.id}`}
                              className="flex items-center gap-1.5 !px-4 !py-2 text-sm font-bold"
                            >
                              <FaCalendarAlt className="ml-1 shrink-0" />
                              <span>احجز الآن</span>
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Packages Banner */}
                <div className="py-10">
                  <div className="rounded-3xl border border-primary/15 dark:border-white/5 bg-mint dark:bg-[#111613] p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft text-right">
                    <div>
                      <h3 className="font-display font-extrabold text-xl text-primary-dark dark:text-primary mb-2">
                        وفر %25 على باقتك الأولى
                      </h3>
                      <p className="text-sm text-ink/75 dark:text-white/65">
                        اشترك في باقات {category.title} الأسبوعية واحصل على خصم فوري وخدمة مميزة.
                      </p>
                    </div>
                    
                    <div className="flex gap-4 shrink-0">
                      <Button as={Link} to="/booking" className="!px-6">اكتشف الباقات</Button>
                      <Button as={Link} to="/#contact" variant="outline" className="!px-6">تحدث مع خبير</Button>
                    </div>
                  </div>
                </div>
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
              className="relative w-full max-w-3xl bg-white dark:bg-[#111613] rounded-3xl shadow-2xl border border-primary/5 dark:border-white/5 max-h-[90vh] overflow-y-auto p-4 md:p-6"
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
