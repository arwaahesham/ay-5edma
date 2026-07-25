import React from "react";
import { motion } from "framer-motion";
import { paymentMethods } from "../data/services.js";
import { FaCreditCard, FaMoneyBillWave, FaApple, FaBolt, FaWallet } from "react-icons/fa";

const paymentIcons = {
  cash: FaMoneyBillWave,
  visa: FaCreditCard,
  apple: FaApple,
  fawry: FaBolt,
  wallet: FaWallet,
};

export default function PaymentMethods({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {paymentMethods.map((p, i) => {
        const Icon = paymentIcons[p.id] || FaCreditCard;
        return (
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
                ? "border-primary bg-primary/10 text-primary"
                : "border-primary/10 dark:border-white/10 bg-white dark:bg-[#111613] text-ink dark:text-white"
            }`}
          >
            <span className="text-2xl">
              <Icon />
            </span>
            <span className="text-sm font-semibold text-center">
              {p.title}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
