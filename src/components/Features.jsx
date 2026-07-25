import React from "react";
import { motion } from "framer-motion";
import { FaTags, FaBolt, FaUserCheck, FaClock, FaShieldAlt, FaMapMarkerAlt } from "react-icons/fa";

const features = [
  { icon: FaTags, title: "أسعار مناسبة", text: "أسعار شفافة وتنافسية تناسب كل الميزانيات." },
  { icon: FaBolt, title: "سرعة الاستجابة", text: "تأكيد الحجز والرد على استفساراتك في دقائق." },
  { icon: FaUserCheck, title: "فنيون معتمدون", text: "كل الفنيين تم اختيارهم واختبار مهاراتهم." },
  { icon: FaClock, title: "خدمة ٢٤/٧", text: "متاحون في أي وقت لخدمتك على مدار الأسبوع." },
  { icon: FaShieldAlt, title: "ضمان على الخدمة", text: "نضمن جودة كل خدمة نقدمها لعملائنا." },
  { icon: FaMapMarkerAlt, title: "وصول سريع", text: "شبكة فنيين منتشرة تصل إليك في أقرب وقت." },
];

export default function Features() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-mint/60 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary dark:text-secondary font-semibold">لماذا نحن</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
            لماذا يثق بنا آلاف العملاء؟
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-[#111613] rounded-2xl p-7 shadow-card"
            >
              <span className="w-14 h-14 rounded-2xl bg-primary/10 text-primary dark:text-secondary flex items-center justify-center text-2xl mb-5">
                <Icon />
              </span>
              <h3 className="font-bold text-lg text-ink dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-ink/60 dark:text-white/60">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
