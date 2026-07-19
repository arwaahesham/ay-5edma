import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target, isInView, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!isInView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration]);
  return value;
}

function StatItem({ target, suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const value = useCountUp(target, isInView);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display font-extrabold text-4xl md:text-5xl text-white">
        {value}
        {suffix}
      </div>
      <div className="text-white/80 mt-2">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-l from-primary to-primary-dark">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatItem target={5000} suffix="+" label="عميل سعيد" />
        <StatItem target={150} suffix="+" label="فني محترف" />
        <StatItem target={100} suffix="%" label="رضا العملاء" />
        <div className="text-center">
          <div className="font-display font-extrabold text-4xl md:text-5xl text-white">
            ٢٤/٧
          </div>
          <div className="text-white/80 mt-2">دعم متواصل</div>
        </div>
      </div>
    </section>
  );
}
