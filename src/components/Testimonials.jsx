import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaStar, FaQuoteRight } from "react-icons/fa";
import { testimonials } from "../data/services.js";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white dark:bg-[#080a08]">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-primary dark:text-secondary font-semibold">آراء العملاء</span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mt-2">
            ماذا يقول عملاؤنا عنا؟
          </h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white dark:bg-[#111613] rounded-2xl p-7 shadow-card h-full flex flex-col">
                <FaQuoteRight className="text-primary/20 text-3xl mb-4" />
                <p className="text-ink/70 dark:text-white/70 mb-6 leading-relaxed grow">
                  {t.text}
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-bold text-ink dark:text-white">{t.name}</div>
                    <div className="text-xs text-ink/50 dark:text-white/50">{t.role}</div>
                  </div>
                  <div className="flex gap-0.5 ms-auto text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <FaStar key={i} size={12} />
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
