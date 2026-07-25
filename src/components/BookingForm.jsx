import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { categories, services, getServicesByCategory, paymentMethods } from "../data/services.js";
import PaymentMethods from "./PaymentMethods.jsx";
import Button from "./Button.jsx";
import { FaArrowRight, FaArrowLeft, FaCheck, FaCalendarAlt, FaUser, FaCreditCard, FaServicestack } from "react-icons/fa";

const inputClass =
  "w-full rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary dark:bg-transparent text-ink dark:text-white transition-colors";

const steps = [
  { id: 1, label: "الخدمة", icon: FaServicestack },
  { id: 2, label: "الموعد", icon: FaCalendarAlt },
  { id: 3, label: "البيانات", icon: FaUser },
  { id: 4, label: "التأكيد", icon: FaCreditCard },
];

export default function BookingForm() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const preselected = params.get("service");
  const preselectedService = services.find((s) => s.id === preselected);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    category: preselectedService?.categorySlug || "",
    service: preselectedService?.id || "",
    date: "",
    time: "",
    notes: "",
    payment: "cash", // default payment method
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(0); // 1 = next, -1 = back
  const [submitted, setSubmitted] = useState(false);

  // If a service is pre-selected from URL parameters, skip Step 1 and go straight to Step 2
  useEffect(() => {
    if (preselectedService && currentStep === 1) {
      setForm((f) => ({
        ...f,
        category: preselectedService.categorySlug,
        service: preselectedService.id,
      }));
      setCurrentStep(2);
    }
  }, [preselectedService]);

  const availableServices = useMemo(
    () => (form.category ? getServicesByCategory(form.category) : []),
    [form.category]
  );

  const selectedServiceDetails = useMemo(
    () => services.find((s) => s.id === form.service),
    [form.service]
  );

  const selectedCategoryDetails = useMemo(
    () => categories.find((c) => c.slug === form.category),
    [form.category]
  );

  const update = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target ? e.target.value : e,
      ...(key === "category" ? { service: "" } : {}),
    }));

  const validateStep = () => {
    if (currentStep === 1) return form.category && form.service;
    if (currentStep === 2) return form.date && form.time;
    if (currentStep === 3) return form.name && form.phone && form.address;
    if (currentStep === 4) return form.payment;
    return false;
  };

  const handleNext = (e) => {
    e?.preventDefault();
    if (validateStep()) {
      if (currentStep < 4) {
        setDirection(1);
        setCurrentStep((s) => s + 1);
      } else {
        setSubmitted(true);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      // If we are at Step 2 and they preselected via URL, going back takes them to Service Selection,
      // but let's clear the preselected query param so they stay in control.
      if (currentStep === 2 && preselected) {
        setParams({});
      }
      setCurrentStep((s) => s - 1);
    }
  };

  const activePaymentMethod = useMemo(
    () => paymentMethods.find((p) => p.id === form.payment),
    [form.payment]
  );

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.2, ease: "easeIn" },
    }),
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center bg-white dark:bg-[#111613] rounded-3xl shadow-card p-10 md:p-14 border border-primary/5 dark:border-white/5"
      >
        <div className="w-20 h-20 rounded-full bg-primary/10 text-primary dark:text-secondary flex items-center justify-center text-4xl mx-auto mb-6">
          ✓
        </div>
        <h3 className="font-display font-extrabold text-2xl md:text-3xl text-ink dark:text-white mb-3">
          تم استلام طلبك بنجاح
        </h3>
        <p className="text-ink/60 dark:text-white/60 max-w-md mx-auto mb-8">
          شكرًا لثقتك بنا! سيتواصل معك فريق الدعم لتأكيد الموعد وإرسال الفني المختص.
        </p>

        {/* Booking Summary for Success Screen */}
        <div className="bg-mint dark:bg-white/5 rounded-2xl p-6 text-right max-w-md mx-auto mb-8 border border-primary/10 dark:border-white/5">
          <h4 className="font-bold text-ink dark:text-white mb-4 border-b border-primary/10 dark:border-white/10 pb-2">
            تفاصيل الحجز:
          </h4>
          <div className="space-y-2 text-sm text-ink/80 dark:text-white/80">
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">الخدمة:</span>
              <span className="font-semibold">{selectedServiceDetails?.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">الموعد:</span>
              <span className="font-semibold">{form.date} في {form.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">العميل:</span>
              <span className="font-semibold">{form.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">الهاتف:</span>
              <span className="font-semibold">{form.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">العنوان:</span>
              <span className="font-semibold">{form.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/50 dark:text-white/50">طريقة الدفع:</span>
              <span className="font-semibold text-primary dark:text-secondary">
                {activePaymentMethod?.title}
              </span>
            </div>
            <div className="flex justify-between border-t border-primary/10 dark:border-white/10 pt-2 text-base font-bold">
              <span>الإجمالي:</span>
              <span className="text-primary dark:text-secondary">{selectedServiceDetails?.price} ج.م</span>
            </div>
          </div>
        </div>

        <Button onClick={() => navigate("/")} className="px-8">
          العودة للرئيسية
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#111613] rounded-3xl shadow-card p-6 md:p-10 border border-primary/5 dark:border-white/5 overflow-hidden">
      {/* Step Indicators */}
      <div className="flex items-center justify-between mb-10 max-w-xl mx-auto relative px-2">
        {/* Progress Line */}
        <div className="absolute top-5 left-8 right-8 h-0.5 bg-ink/10 dark:bg-white/10 -z-10" />
        <div
          className="absolute top-5 right-8 h-0.5 bg-primary dark:bg-secondary -z-10 transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 88}%` }}
        />

        {steps.map((s) => {
          const StepIcon = s.icon;
          const isActive = currentStep >= s.id;
          const isCurrent = currentStep === s.id;

          return (
            <div key={s.id} className="flex flex-col items-center gap-2 z-10">
              <button
                type="button"
                onClick={() => {
                  // Let user navigate back to previous steps, but not skip ahead without validation
                  if (s.id < currentStep) {
                    setDirection(-1);
                    setCurrentStep(s.id);
                  }
                }}
                disabled={s.id > currentStep}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 text-sm ${
                  isActive
                    ? "bg-primary text-white dark:bg-secondary dark:text-ink shadow-soft scale-110"
                    : "bg-mint text-ink/40 dark:bg-white/5 dark:text-white/40 cursor-not-allowed"
                } ${isCurrent ? "ring-4 ring-primary/20 dark:ring-secondary/20" : ""}`}
              >
                {isActive && s.id < currentStep ? <FaCheck size={12} /> : s.id}
              </button>
              <span
                className={`text-xs font-semibold ${
                  isActive ? "text-primary dark:text-secondary" : "text-ink/40 dark:text-white/40"
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Steps Content Form Wrapper */}
      <form onSubmit={(e) => e.preventDefault()} className="min-h-[280px] flex flex-col justify-between">
        <div className="grow relative overflow-hidden pb-8">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              {/* STEP 1: SERVICE & CATEGORY SELECTION */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-semibold block mb-3 text-ink dark:text-white">
                      اختر تصنيف الخدمة:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {categories.map((c) => {
                        const CatIcon = c.icon;
                        const isSelected = form.category === c.slug;
                        return (
                          <button
                            type="button"
                            key={c.slug}
                            onClick={() => {
                              update("category")(c.slug);
                            }}
                            className={`rounded-2xl p-4 flex flex-col items-center gap-2 border-2 transition-all text-center ${
                              isSelected
                                ? "border-primary bg-primary/5 dark:bg-primary/10 text-primary dark:text-secondary"
                                : "border-primary/10 dark:border-white/10 bg-transparent text-ink/75 dark:text-white/75 hover:border-primary/30"
                            }`}
                          >
                            <span className="text-2xl"><CatIcon /></span>
                            <span className="text-xs font-bold">{c.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {form.category && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3"
                    >
                      <label className="text-sm font-semibold block text-ink dark:text-white">
                        اختر الخدمة المطلوبة:
                      </label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {availableServices.map((s) => {
                          const isSelected = form.service === s.id;
                          return (
                            <button
                              type="button"
                              key={s.id}
                              onClick={() => update("service")(s.id)}
                              className={`rounded-xl p-4 text-right border-2 flex items-center justify-between transition-all ${
                                isSelected
                                  ? "border-primary bg-primary/5 dark:bg-primary/10"
                                  : "border-primary/10 dark:border-white/10 bg-transparent hover:border-primary/30"
                              }`}
                            >
                              <div>
                                <h4 className="font-bold text-ink dark:text-white text-sm">{s.title}</h4>
                                <p className="text-xs text-ink/50 dark:text-white/50 mt-1">
                                  ⏱ {s.duration}
                                </p>
                              </div>
                              <span className="font-bold text-primary dark:text-secondary text-sm">
                                {s.price} ج.م
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* STEP 2: DATE & TIME */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  {selectedServiceDetails && (
                    <div className="bg-mint dark:bg-white/5 rounded-2xl p-4 flex justify-between items-center border border-primary/10 dark:border-white/5">
                      <div>
                        <span className="text-xs text-ink/50 dark:text-white/50">الخدمة المختارة:</span>
                        <h4 className="font-bold text-ink dark:text-white">{selectedServiceDetails.title}</h4>
                      </div>
                      <span className="font-bold text-primary dark:text-secondary">
                        {selectedServiceDetails.price} ج.م
                      </span>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium block mb-2 text-ink dark:text-white">
                        التاريخ المفضل:
                      </label>
                      <input
                        required
                        type="date"
                        value={form.date}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={update("date")}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2 text-ink dark:text-white">
                        الوقت المفضل:
                      </label>
                      <input
                        required
                        type="time"
                        value={form.time}
                        onChange={update("time")}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-ink/50 dark:text-white/50 text-right leading-relaxed">
                    * ملاحظة: سيصلك الفني في غضون نطاق زمني قدره ساعة واحدة من الوقت المختار لتغطية حالات المرور.
                  </p>
                </div>
              )}

              {/* STEP 3: CONTACT DETAILS */}
              {currentStep === 3 && (
                <div className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">
                        الاسم بالكامل:
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={update("name")}
                        className={inputClass}
                        placeholder="مثال: أحمد محمد"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">
                        رقم الهاتف:
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        className={inputClass}
                        placeholder="مثال: 01012345678"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">
                        البريد الإلكتروني (اختياري):
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        className={inputClass}
                        placeholder="example@mail.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">
                        العنوان بالكامل:
                      </label>
                      <input
                        required
                        value={form.address}
                        onChange={update("address")}
                        className={inputClass}
                        placeholder="المحافظة، المنطقة، اسم الشارع، رقم العقار"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">
                      ملاحظات إضافية (اختياري):
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={update("notes")}
                      className={inputClass}
                      placeholder="أي تفاصيل أو متطلبات خاصة بالخدمة تود إضافتها..."
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: PAYMENT & CONFIRMATION */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium block mb-3 text-ink dark:text-white">
                      طريقة الدفع المفضلة:
                    </label>
                    <PaymentMethods
                      selected={form.payment}
                      onSelect={(id) => setForm((f) => ({ ...f, payment: id }))}
                    />
                  </div>

                  {/* Summary Box */}
                  <div className="bg-mint dark:bg-white/5 rounded-2xl p-5 border border-primary/10 dark:border-white/5 text-sm space-y-3">
                    <h4 className="font-bold text-ink dark:text-white text-base mb-1">مراجعة بيانات الطلب:</h4>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-ink/80 dark:text-white/80">
                      <div>
                        <span className="text-ink/50 dark:text-white/50">الخدمة:</span>{" "}
                        <span className="font-semibold text-ink dark:text-white">
                          {selectedServiceDetails?.title}
                        </span>
                      </div>
                      <div>
                        <span className="text-ink/50 dark:text-white/50">التكلفة المتوقعة:</span>{" "}
                        <span className="font-bold text-primary dark:text-secondary">
                          {selectedServiceDetails?.price} ج.م
                        </span>
                      </div>
                      <div>
                        <span className="text-ink/50 dark:text-white/50">الموعد المحدد:</span>{" "}
                        <span className="font-semibold">{form.date} في {form.time}</span>
                      </div>
                      <div>
                        <span className="text-ink/50 dark:text-white/50">الاسم:</span>{" "}
                        <span className="font-semibold">{form.name}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-ink/50 dark:text-white/50">عنوان التوصيل:</span>{" "}
                        <span className="font-semibold">{form.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Form Action Buttons */}
        <div className="flex items-center justify-between border-t border-primary/5 dark:border-white/5 pt-6">
          <button
            type="button"
            onClick={handleBack}
            className={`inline-flex items-center gap-2 font-semibold text-sm transition-all duration-300 ${
              currentStep === 1
                ? "opacity-0 pointer-events-none"
                : "text-ink/60 dark:text-white/60 hover:text-primary dark:hover:text-secondary"
            }`}
          >
            <FaArrowRight className="rtl:rotate-180" /> السابق
          </button>

          <Button
            type="button"
            onClick={handleNext}
            disabled={!validateStep()}
            className="disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
          >
            {currentStep === 4 ? "تأكيد الحجز" : "التالي"} <FaArrowLeft className="rtl:rotate-180" />
          </Button>
        </div>
      </form>
    </div>
  );
}
