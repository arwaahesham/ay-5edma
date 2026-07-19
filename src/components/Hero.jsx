import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBroom, FaBolt, FaFaucet, FaPaintRoller, FaHammer, FaTools } from "react-icons/fa";
import Button from "./Button.jsx";

const badges = [
  { icon: FaBroom, label: "تنظيف", top: "6%", left: "4%", delay: 0 },
  { icon: FaBolt, label: "كهربائي", top: "2%", left: "62%", delay: 0.4 },
  { icon: FaFaucet, label: "سباكة", top: "58%", left: "2%", delay: 0.8 },
  { icon: FaPaintRoller, label: "نقاشة", top: "68%", left: "70%", delay: 1.2 },
  { icon: FaHammer, label: "نجارة", top: "30%", left: "80%", delay: 0.6 },
  { icon: FaTools, label: "صيانة", top: "38%", left: "-2%", delay: 1 },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-mint via-white to-white dark:from-[#12241a] dark:via-[#0f1712] dark:to-[#0f1712]">
      {/* background shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-primary/10 text-primary dark:text-secondary font-semibold rounded-full px-4 py-1.5 text-sm mb-5">
            منصة الخدمات المنزلية الأولى في مصر
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-[3.2rem] leading-tight text-ink dark:text-white mb-6">
            كل خدمات منزلك <span className="text-primary">في مكان واحد</span>
          </h1>
          <p className="text-lg text-ink/70 dark:text-white/70 max-w-lg mb-8">
            نوفر جميع الخدمات المنزلية باحترافية وجودة عالية مع أفضل الفنيين
            وبأفضل الأسعار، حجز سريع وضمان على كل خدمة.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button as={Link} to="/booking">احجز الآن</Button>
            <Button as={Link} to="/services" variant="outline">استكشف الخدمات</Button>
          </div>


        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative h-[420px] md:h-[480px] hidden sm:block"
        >
          <div className="absolute inset-0 rounded-[3rem] bg-black/50 shadow-soft overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=900&auto=format&fit=crop"
              alt="فني منزلي يقدم خدمة تنظيف"
              className="w-full h-full object-cover mix-blend-overlay opacity-70"
              loading="lazy"
            />
          </div>

          {badges.map(({ icon: Icon, label, top, left, delay }) => (
            <motion.div
              key={label}
              className="absolute bg-white dark:bg-white/10 backdrop-blur rounded-2xl shadow-card px-3 py-2.5 flex items-center gap-2 animate-floaty"
              style={{ top, left, animationDelay: `${delay}s` }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + delay, duration: 0.5 }}
            >
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary dark:text-secondary flex items-center justify-center">
                <Icon size={14} />
              </span>
              <span className="text-sm font-semibold text-ink dark:text-white">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
