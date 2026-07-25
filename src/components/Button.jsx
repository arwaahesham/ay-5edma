import React from "react";
import { motion } from "framer-motion";

export default function Button({
  children,
  variant = "primary",
  className = "",
  as = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-sm md:text-base transition-all duration-300 focus-visible:outline-2";

  const variants = {
    primary:
      "bg-primary text-[#080a08] shadow-soft hover:opacity-95 hover:shadow-lg",
    secondary:
      "bg-mint text-primary-dark border border-primary/20 hover:bg-primary/10 dark:bg-white/5 dark:text-mint dark:border-white/10",
    outline:
      "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-[#080a08] dark:text-primary dark:border-primary/45 dark:hover:bg-primary dark:hover:text-[#080a08]",
    ghost: "bg-transparent text-primary hover:bg-primary/10 dark:text-mint",
  };

  const Comp = typeof as === "string" ? (motion[as] || motion.button) : motion.create(as);

  return (
    <Comp
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}
