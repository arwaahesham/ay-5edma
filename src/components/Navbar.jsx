import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext.jsx";
import Button from "./Button.jsx";

const links = [
  { to: "/", label: "الرئيسية" },
  { to: "/#about", label: "من نحن" },
  { to: "/services", label: "الخدمات" },
  { to: "/#why-us", label: "لماذا نحن" },
  { to: "/#testimonials", label: "آراء العملاء" },
  { to: "/#contact", label: "تواصل معنا" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (to) => {
    setOpen(false);
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#0f1712]/80 glass shadow-card"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl md:text-2xl text-primary dark:text-mint">
           أي خدمة
        </Link>

        <ul className="hidden lg:flex items-center gap-7 font-medium text-ink dark:text-mint/90">
          {links.map((l) =>
            l.to.startsWith("/#") ? (
              <li key={l.label}>
                <button
                  onClick={() => handleNav(l.to)}
                  className="hover:text-primary dark:hover:text-secondary transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ) : (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `hover:text-primary dark:hover:text-secondary transition-colors ${
                      isActive ? "text-primary dark:text-secondary" : ""
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            )
          )}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-mint text-primary dark:bg-white/10 dark:text-mint transition-colors"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <Button variant="ghost" className="!px-4">تسجيل الدخول</Button>
          <Button as={Link} to="/services">احجز خدمة</Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="تبديل الوضع الليلي"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-mint text-primary dark:bg-white/10 dark:text-mint"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button
            onClick={() => setOpen(true)}
            aria-label="فتح القائمة"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-white"
          >
            <HiMenu size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute top-0 right-0 h-full w-72 bg-white dark:bg-[#0f1712] p-6 flex flex-col gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-primary dark:text-mint text-lg">أي خدمة</span>
                <button onClick={() => setOpen(false)} aria-label="إغلاق القائمة">
                  <HiX size={22} />
                </button>
              </div>
              <ul className="flex flex-col gap-4 font-medium text-ink dark:text-mint/90">
                {links.map((l) =>
                  l.to.startsWith("/#") ? (
                    <li key={l.label}>
                      <button onClick={() => handleNav(l.to)}>{l.label}</button>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link to={l.to} onClick={() => setOpen(false)}>
                        {l.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
              <div className="flex flex-col gap-3 mt-auto">
                <Button variant="secondary">تسجيل الدخول</Button>
                <Button as={Link} to="/services" onClick={() => setOpen(false)}>
                  احجز خدمة
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
