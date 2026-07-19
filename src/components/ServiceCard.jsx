import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaClock, FaTag } from "react-icons/fa";
import Button from "./Button.jsx";

export default function ServiceCard({ service, categoryIcon: Icon, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="rounded-2xl overflow-hidden bg-white dark:bg-white/5 shadow-card flex flex-col"
    >
      <div className="h-44 relative overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {Icon && (
          <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 text-primary flex items-center justify-center">
            <Icon size={14} />
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col grow">
        <h3 className="font-bold text-ink dark:text-white mb-2">{service.title}</h3>
        <p className="text-sm text-ink/60 dark:text-white/60 mb-4 grow">
          {service.description}
        </p>
        <div className="flex items-center gap-4 text-xs text-ink/60 dark:text-white/50 mb-4">
          <span className="flex items-center gap-1">
            <FaTag className="text-primary dark:text-secondary" /> {service.price} ج.م
          </span>
          <span className="flex items-center gap-1">
            <FaClock className="text-primary dark:text-secondary" /> {service.duration}
          </span>
        </div>
        <Button as={Link} to={`/services?category=${service.categorySlug}&service=${service.id}`} className="w-full">
          احجز الآن
        </Button>
      </div>
    </motion.div>
  );
}
