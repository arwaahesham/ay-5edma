import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaRegCheckCircle, FaCreditCard, FaMoneyBillWave, FaApplePay, FaBolt, FaWallet } from "react-icons/fa";

export default function TrustSection() {
  const payMethods = [
    { name: "الفيزا", icon: FaCreditCard, val: "Visa" },
    { name: "نقداً", icon: FaMoneyBillWave, val: "Cash" },
    { name: "أبل باي", icon: FaApplePay, val: "Apple" },
    { name: "فوري", icon: FaBolt, val: "Fawry" },
    { name: "المحافظ", icon: FaWallet, val: "Wallet" },
  ];

  return (
    <section id="why-us" className="py-20 bg-mint dark:bg-[#0d120f] border-t border-b border-primary/10 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-24">
        
        {/* Part 1: Payment Methods & Gold Guarantee */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Golden Quality Guarantee Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[2.5rem] p-8 md:p-10 border border-primary/15 dark:border-primary/20 bg-white dark:bg-gradient-to-br dark:from-[#111613] dark:to-[#0d120f] shadow-soft overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-24 h-24 bg-primary/10 rounded-br-full blur-xl group-hover:bg-primary/20 transition-colors" />
            
            <div className="flex items-start gap-5 relative z-10 text-right">
              <span className="w-14 h-14 rounded-2xl bg-primary/10 text-primary-dark dark:bg-primary/15 dark:text-primary flex items-center justify-center text-3xl shrink-0 mt-1">
                <FaRegCheckCircle />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-2xl text-ink dark:text-white mb-4">
                  ضمان الجودة الذهبي
                </h3>
                <p className="text-sm md:text-base text-ink/85 dark:text-white/80 leading-relaxed">
                  إذا لم نكن راضين عن الخدمة، نقوم بإعادة العمل أو استرداد الثمن بالكامل. رضاكم هو أولويتنا القصوى.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Title and Payment Icons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-right space-y-6"
          >
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white leading-tight">
              حلول دفع ذكية <br />
              <span className="text-primary-dark dark:text-primary">وضمان جودة لا يضاهى</span>
            </h2>
            <p className="text-ink/75 dark:text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
              نحن في خدمتكم ونقدم الحل الأسهل والأسرع لكافة احتياجاتكم، كما نوفر لكم ضمانًا شاملاً على كافة الأعمال المقدمة.
            </p>
            
            {/* Horizontal list of payment methods with icons */}
            <div className="flex flex-wrap gap-4 justify-start pt-4">
              {payMethods.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.name}
                    className="flex items-center gap-2 bg-white dark:bg-[#111613] border border-ink/5 dark:border-white/5 rounded-xl px-4 py-2 text-ink dark:text-white text-sm shadow-sm"
                  >
                    <Icon className="text-primary-dark dark:text-primary text-base" />
                    <span>{m.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Part 2: Vision Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-block bg-primary/10 text-primary-dark dark:text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wider">
            من نحن
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white">
            رؤية جديدة للعناية بالمنزل
          </h2>
          
          <div className="relative rounded-[2rem] bg-white dark:bg-[#111613] border border-ink/5 dark:border-white/5 p-8 md:p-12 shadow-card overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10" />
            <p className="text-base md:text-lg text-ink dark:text-white/90 leading-relaxed font-medium">
              "منصة 'أي خدمة' لتكون الجسر الموثوق بين أفضل الفنيين وأرقى المنازل. نحن نؤمن بأن البيت هو واحة الراحة، لذا نسخر التكنولوجيا والدعم لتوفير سبل العيش المرفّه مع الحفاظ على أعلى معايير الأمان والخصوصية والاحترافية في كل زيارة."
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
