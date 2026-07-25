import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { categories } from "../data/services.js";

export default function Footer() {
  const navigate = useNavigate();

  const handleNav = (to) => {
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      navigate(to);
    }
  };

  return (
    <footer className="bg-[#0a0d0b] border-t border-white/5 text-white/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl text-white mb-4">
            أي خدمة
          </Link>
          <p className="text-sm leading-relaxed text-white/60">
            منصة الخدمات المنزلية الأولى، نوصلك بأفضل الفنيين لكل احتياجات
            منزلك بجودة وثقة.
          </p>
          <div className="flex gap-3 mt-5">
            {[FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4 text-right">روابط سريعة</h4>
          <ul className="space-y-2 text-sm flex flex-col items-start">
            <li><button onClick={() => handleNav("/")} className="hover:text-primary-light text-right">الرئيسية</button></li>
            <li><button onClick={() => handleNav("/#about")} className="hover:text-primary-light text-right">من نحن</button></li>
            <li><button onClick={() => handleNav("/services")} className="hover:text-primary-light text-right">الخدمات</button></li>
            <li><button onClick={() => handleNav("/#contact")} className="hover:text-primary-light text-right">تواصل معنا</button></li>
            <li><button onClick={() => handleNav("/services")} className="hover:text-primary-light text-right">احجز خدمة</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4">خدماتنا</h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link to={`/services?category=${c.slug}`} className="hover:text-primary-light">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>


      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 mt-10 pt-6 border-t border-white/10 text-sm text-white/50 text-center">
        © {new Date().getFullYear()} أي خدمة. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
