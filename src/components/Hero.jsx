import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import { services } from "../data/services.js";
import Button from "./Button.jsx";

export default function Hero() {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const filteredServices = useMemo(() => {
    if (!search.trim()) return [];
    return services.filter(s => 
      s.title.includes(search) || 
      s.description.includes(search)
    ).slice(0, 5);
  }, [search]);

  return (
    <section className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32 bg-gradient-to-b from-mint via-white to-white dark:from-[#0d120f] dark:via-[#080a08] dark:to-[#080a08]">
      {/* background glow shapes */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-secondary/5 blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-tight text-ink dark:text-white mb-6">
            ارتقِ بتجربة <span className="text-secondary">العناية بمنزلك</span> <br /> إلى مستويات الرفاهية
          </h1>
          
          <p className="text-lg md:text-xl text-ink/75 dark:text-white/70 max-w-2xl mb-8 leading-relaxed">
            نقدم لك خدمات منزلية متكاملة تجمع بين الكفاءة العالية والرفاهية المطلقة، مع نخبة من المتخصصين لضمان راحة وسلامة منزلك.
          </p>

          {/* Quick Search */}
          <div className="relative w-full max-w-lg mb-10 z-20">
            <div className="flex items-center bg-white dark:bg-[#111613] border border-primary/25 dark:border-white/10 rounded-2xl shadow-card overflow-hidden px-4 py-2 focus-within:border-primary transition-all">
              <FaSearch className="text-primary dark:text-secondary ml-3 shrink-0" />
              <input
                type="text"
                placeholder="ما الخدمة التي تحتاجها اليوم؟ (تنظيف، سباكة...)"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                className="w-full bg-transparent outline-none text-ink dark:text-white text-sm py-2 text-right placeholder:text-ink/40 dark:placeholder:text-white/40 font-medium"
              />
            </div>
            
            <AnimatePresence>
              {isOpen && filteredServices.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 left-0 mt-2 bg-white dark:bg-[#111613] border border-primary/15 dark:border-white/10 rounded-2xl shadow-xl z-30 max-h-64 overflow-y-auto p-2"
                >
                  {filteredServices.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        navigate(`/services?category=${s.categorySlug}&service=${s.id}`);
                        setIsOpen(false);
                        setSearch("");
                      }}
                      className="w-full text-right px-4 py-3 hover:bg-primary/5 dark:hover:bg-white/5 rounded-xl flex items-center justify-between transition-colors"
                    >
                      <div>
                        <div className="font-semibold text-ink dark:text-white text-sm">{s.title}</div>
                        <div className="text-xs text-ink/50 dark:text-white/50">{s.description.slice(0, 45)}...</div>
                      </div>
                      <span className="text-xs font-bold text-primary dark:text-secondary bg-primary/10 dark:bg-secondary/10 px-2.5 py-1 rounded-lg shrink-0">
                        {s.price} ج.م
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap gap-5 justify-center">
            <Button as={Link} to="/booking" className="!px-8 !py-3.5 flex items-center gap-2 group">
              احجز خدماتك الآن
              <FaArrowLeft className="group-hover:-translate-x-1.5 transition-transform duration-300" size={14} />
            </Button>
            <Button as={Link} to="/services" variant="outline" className="!px-8 !py-3.5">
              استكشف خدماتنا
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
