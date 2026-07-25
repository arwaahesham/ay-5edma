import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "../data/services.js";
import { FaArrowLeft } from "react-icons/fa";

export default function ServicesGrid() {
  // Set default active category to cleaning
  const [activeSlug, setActiveSlug] = useState("cleaning");

  const activeCategory = categories.find((c) => c.slug === activeSlug) || categories[0];
  const ActiveIcon = activeCategory.icon;

  return (
    <section id="services" className="py-20 md:py-28 bg-white dark:bg-[#080a08]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-16 border-b border-primary/5 dark:border-white/5 pb-8">
          <div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white relative inline-block">
              خدماتنا المتميزة
              <span className="absolute bottom-0 right-0 w-16 h-1 bg-primary rounded-full -mb-3" />
            </h2>
          </div>
          <p className="text-ink/60 dark:text-white/60 max-w-md md:text-left text-right">
            نطاق واسع من الحلول الذكية والآمنة لتلبية كافة احتياجات منزلك اليومية.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Left Side: Category Cards Grid (2 cols) */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {categories.map((cat, index) => {
              const CatIcon = cat.icon;
              const isActive = cat.slug === activeSlug;
              const isFinishing = cat.slug === "finishing";
              
              let cardStyle = "";
              let iconStyle = "";
              let titleStyle = "";
              let linkStyle = "";
              
              if (isActive) {
                if (isFinishing) {
                  cardStyle = "border-secondary bg-secondary/5 dark:bg-secondary/5 text-secondary";
                  iconStyle = "bg-secondary/20 text-secondary";
                  titleStyle = "text-secondary font-bold";
                  linkStyle = "text-secondary";
                } else {
                  cardStyle = "border-primary bg-primary/5 dark:bg-primary/5 text-primary-dark dark:text-primary";
                  iconStyle = "bg-primary/15 text-primary-dark dark:text-primary";
                  titleStyle = "text-primary-dark dark:text-primary font-bold";
                  linkStyle = "text-primary-dark dark:text-primary";
                }
              } else {
                // Inactive state
                cardStyle = "border-ink/5 dark:border-white/5 bg-white dark:bg-[#111613] text-ink dark:text-white";
                iconStyle = "bg-ink/5 text-ink/40 dark:bg-white/5 dark:text-white/40";
                titleStyle = "text-ink dark:text-white";
                linkStyle = "text-ink/40 dark:text-white/40";
                
                // Hover states
                if (isFinishing) {
                  cardStyle += " hover:border-secondary/40";
                  iconStyle += " group-hover:bg-secondary/10 group-hover:text-secondary";
                  titleStyle += " group-hover:text-secondary";
                  linkStyle += " group-hover:text-secondary";
                } else {
                  cardStyle += " hover:border-primary/40";
                  iconStyle += " group-hover:bg-primary/10 group-hover:text-primary-dark dark:group-hover:text-primary";
                  titleStyle += " group-hover:text-primary-dark dark:group-hover:text-primary";
                  linkStyle += " group-hover:text-primary-dark dark:group-hover:text-primary";
                }
              }

              const isLastOdd = categories.length % 2 !== 0 && index === categories.length - 1;

              return (
                <Link
                  key={cat.slug}
                  to={`/services?category=${cat.slug}`}
                  onMouseEnter={() => setActiveSlug(cat.slug)}
                  className={`rounded-2xl p-5 text-right border-2 flex flex-col justify-between h-[160px] transition-all duration-300 relative group overflow-hidden ${
                    isLastOdd ? "col-span-2" : ""
                  } ${cardStyle}`}
                >
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110 ${iconStyle}`}>
                    <CatIcon />
                  </span>
                  
                  <div className="mt-4">
                    <h3 className={`text-base transition-colors ${titleStyle}`}>
                      {cat.title}
                    </h3>
                    <span className={`text-xs inline-flex items-center gap-1.5 mt-2 transition-colors ${linkStyle}`}>
                      التفاصيل <FaArrowLeft size={10} className="transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right Side: Featured Category Details Card */}
          <div className="lg:col-span-3 h-[340px] lg:h-auto min-h-[340px] relative rounded-[2.5rem] overflow-hidden shadow-soft flex flex-col justify-end p-8 border border-primary/5 dark:border-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 z-0"
              >
                <img
                  src={activeCategory.image}
                  alt={activeCategory.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
              </motion.div>
            </AnimatePresence>

            {/* Dynamic Content */}
            <div className="relative z-10 text-right text-white max-w-xl">
              <span className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${
                activeCategory.slug === "finishing" ? "bg-secondary" : "bg-primary"
              } text-black mb-4 text-xl`}>
                <ActiveIcon />
              </span>
              
              <h3 className="font-display font-extrabold text-2xl md:text-3xl mb-3 text-white">
                {activeCategory.title}
              </h3>
              
              <p className="text-sm md:text-base text-white/80 leading-relaxed mb-6">
                {activeCategory.description}
              </p>

              <Link
                to={`/services?category=${activeCategory.slug}`}
                className={`inline-flex items-center gap-2 font-semibold ${
                  activeCategory.slug === "finishing" ? "text-secondary" : "text-primary"
                } hover:opacity-80 transition-opacity`}
              >
                عرض كافة الخدمات والأسعار
                <FaArrowLeft size={12} className="rtl:rotate-0 rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
