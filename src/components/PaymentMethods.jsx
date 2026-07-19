import React from "react";
import { motion } from "framer-motion";
import { paymentMethods } from "../data/services.js";

export default function PaymentMethods({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {paymentMethods.map((p, i) => (
        <motion.button
          type="button"
          key={p.id}
          onClick={() => onSelect?.(p.id)}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className={`rounded-2xl p-4 flex flex-col items-center gap-2 border-2 transition-colors ${
            selected === p.id
              ? "border-primary bg-primary/10"
              : "border-primary/10 dark:border-white/10 bg-white dark:bg-white/5"
          }`}
        >
          <span className="text-2xl">{p.emoji}</span>
          <span className="text-sm font-medium text-ink dark:text-white text-center">
            {p.title}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
