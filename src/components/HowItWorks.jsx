import React from "react";
import { motion } from "framer-motion";
import { FaSearch, FaCalendarCheck, FaHardHat, FaCreditCard } from "react-icons/fa";

const steps = [
  { icon: FaSearch, title: "اختر الخدمة", text: "تصفح الفئات واختر الخدمة التي تحتاجها." },
  { icon: FaCalendarCheck, title: "احجز أونلاين", text: "حدد الموعد والوقت المناسب لك بسهولة." },
  { icon: FaHardHat, title: "وصول الفني", text: "يصل الفني المعتمد في الموعد المحدد." },
  { icon: FaCreditCard, title: "إتمام الدفع", text: "ادفع بالطريقة التي تناسبك بعد إنجاز الخدمة." },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-white dark:bg-[#080a08]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary dark:text-secondary font-semibold">خطوات بسيطة</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
            كيف تحصل على خدمتك؟
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-mint dark:bg-white/10 flex items-center justify-center text-primary dark:text-secondary text-2xl mb-5 relative">
                <Icon />
                <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-ink dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-ink/60 dark:text-white/60">{text}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -left-5 w-10 h-px bg-primary/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
