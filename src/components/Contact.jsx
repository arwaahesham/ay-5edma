import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import Button from "./Button.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.target.reset();
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-mint/60 dark:bg-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary dark:text-secondary font-semibold">تواصل معنا</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
            نحن هنا لمساعدتك في أي وقت
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden h-56 bg-primary/10 flex items-center justify-center text-primary/50 dark:text-white/30">
              خريطة الموقع
            </div>

            {[
              [FaPhoneAlt, "اتصل بنا", "19555"],
              [FaEnvelope, "البريد الإلكتروني", "support@aikhedma.com"],
              [FaMapMarkerAlt, "العنوان", "القاهرة، مصر"],
              [FaClock, "ساعات العمل", "يوميًا من ٨ صباحًا حتى ١٢ منتصف الليل"],
            ].map(([Icon, label, val]) => (
              <div key={label} className="flex items-center gap-4 bg-white dark:bg-[#0f1712] rounded-2xl p-4 shadow-card">
                <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary dark:text-secondary flex items-center justify-center">
                  <Icon />
                </span>
                <div>
                  <div className="text-xs text-ink/50 dark:text-white/50">{label}</div>
                  <div className="font-semibold text-ink dark:text-white">{val}</div>
                </div>
              </div>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-white dark:bg-[#0f1712] rounded-3xl p-7 md:p-9 shadow-card space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="الاسم" className="rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary" />
              <input required type="tel" placeholder="رقم الهاتف" className="rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary" />
            </div>
            <input required type="email" placeholder="البريد الإلكتروني" className="w-full rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary" />
            <textarea required rows={4} placeholder="رسالتك" className="w-full rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary" />
            <Button type="submit" className="w-full">إرسال الرسالة</Button>
            {sent && (
              <p className="text-primary dark:text-secondary text-sm font-medium text-center">
                تم إرسال رسالتك بنجاح، سنتواصل معك قريبًا.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
