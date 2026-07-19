import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/201000000000"
        target="_blank"
        rel="noreferrer"
        aria-label="تواصل عبر واتساب"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-soft animate-floaty"
      >
        <FaWhatsapp size={26} />
      </a>

      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="العودة إلى الأعلى"
            className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-soft"
          >
            <FaArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
