import React from "react";
import BookingForm from "../components/BookingForm.jsx";

export default function Booking() {
  return (
    <div className="pt-28 pb-20 min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-mint via-white to-white dark:from-[#0d120f] dark:via-[#080a08] dark:to-[#080a08]">
      <div className="w-full max-w-4xl px-5 md:px-8">
        <div className="text-center mb-8">
          <span className="inline-block bg-primary/10 text-primary dark:text-secondary font-semibold rounded-full px-4 py-1.5 text-sm mb-3">
            حجز سهل وسريع
          </span>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-ink dark:text-white mb-3">
            احجز خدمة منزلية الآن
          </h1>
          <p className="text-ink/60 dark:text-white/60 max-w-lg mx-auto">
            أكمل خطوات الحجز الأربع البسيطة لتأكيد الخدمة وسيصلك فني متخصص في الموعد المحدد.
          </p>
        </div>
        <BookingForm />
      </div>
    </div>
  );
}
