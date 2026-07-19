import React from "react";
import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaAward } from "react-icons/fa";

const points = [
  {
    icon: FaBullseye,
    title: "مهمتنا",
    text: "تسهيل الوصول لخدمات منزلية موثوقة بجودة عالية وسعر عادل لكل بيت.",
  },
  {
    icon: FaEye,
    title: "رؤيتنا",
    text: "أن نكون الخيار الأول لكل الخدمات المنزلية في المنطقة العربية.",
  },
  
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-[#0f1712]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://cdn.armut.com/images/services/16347-home-cleaning.jpg"
            alt="فريق أي خدمة في العمل"
            className="rounded-3xl shadow-soft w-full h-96 object-cover"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary dark:text-secondary font-semibold">من نحن</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2 mb-5">
            شريكك الموثوق في كل احتياجات منزلك
          </h2>
          <p className="text-ink/70 dark:text-white/70 mb-8 leading-relaxed">
            "أي خدمة" منصة تجمع أفضل الفنيين المحترفين في مكان واحد، لتوفر لك
            تجربة حجز سهلة وسريعة لكل خدمات منزلك، من التنظيف والصيانة إلى
            التشطيبات ونقل العفش، بجودة نضمنها وأسعار نتحكم في شفافيتها.
          </p>

          <div className="space-y-5">
            {points.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className="w-12 h-12 shrink-0 rounded-xl bg-mint dark:bg-white/10 text-primary dark:text-secondary flex items-center justify-center text-lg">
                  <Icon />
                </span>
                <div>
                  <h3 className="font-bold text-ink dark:text-white mb-1">{title}</h3>
                  <p className="text-sm text-ink/60 dark:text-white/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
