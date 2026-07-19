import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

export default function CategoryCard({ category, index = 0 }) {
  const { slug, title, description, image, icon: Icon } = category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-3xl overflow-hidden bg-white dark:bg-white/5 shadow-card"
    >
      <Link to={`/services?category=${slug}`} className="block">
        <div className="h-52 overflow-hidden relative">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute top-4 right-4 w-11 h-11 rounded-xl bg-white/90 text-primary flex items-center justify-center text-lg">
            <Icon />
          </span>
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg text-ink dark:text-white mb-2">{title}</h3>
          <p className="text-sm text-ink/60 dark:text-white/60 mb-5 line-clamp-2">
            {description}
          </p>
          <span className="inline-flex items-center gap-2 text-primary dark:text-secondary font-semibold text-sm">
            استعرض الخدمات
            <FaArrowLeft className="transition-transform group-hover:-translate-x-1" size={12} />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
