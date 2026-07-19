import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { categories, services, getServicesByCategory } from "../data/services.js";
import PaymentMethods from "./PaymentMethods.jsx";
import Button from "./Button.jsx";

const inputClass =
  "w-full rounded-xl border border-primary/15 dark:border-white/10 bg-transparent px-4 py-3 outline-none focus:border-primary dark:bg-transparent";

export default function BookingForm() {
  const [params] = useSearchParams();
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
    payment: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const availableServices = useMemo(
    () => (form.category ? getServicesByCategory(form.category) : []),
    [form.category]
  );

  const update = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.value,
      ...(key === "category" ? { service: "" } : {}),
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center bg-white dark:bg-white/5 rounded-3xl shadow-card p-12"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary dark:text-secondary flex items-center justify-center text-3xl mx-auto mb-5">
          ✓
        </div>
        <h3 className="font-display font-extrabold text-2xl text-ink dark:text-white mb-2">
          تم استلام طلبك بنجاح
        </h3>
        <p className="text-ink/60 dark:text-white/60">
          سيتواصل معك فريقنا لتأكيد الموعد في أقرب وقت ممكن.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-white/5 rounded-3xl shadow-card p-6 md:p-10 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">الاسم بالكامل</label>
          <input required value={form.name} onChange={update("name")} className={inputClass} placeholder="مثال: أحمد محمد" />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">رقم الهاتف</label>
          <input required type="tel" value={form.phone} onChange={update("phone")} className={inputClass} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">البريد الإلكتروني</label>
          <input required type="email" value={form.email} onChange={update("email")} className={inputClass}/>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">العنوان</label>
          <input required value={form.address} onChange={update("address")} className={inputClass} placeholder="المحافظة، المنطقة، الشارع" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">التصنيف</label>
          <select required value={form.category} onChange={update("category")} className={`${inputClass} dark:bg-[#0f1712]`}>
            <option value="">اختر التصنيف</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">الخدمة</label>
          <select
            required
            value={form.service}
            onChange={update("service")}
            disabled={!form.category}
            className={`${inputClass} dark:bg-[#0f1712] disabled:opacity-50`}
          >
            <option value="">اختر الخدمة</option>
            {availableServices.map((s) => (
              <option key={s.id} value={s.id}>{s.title} — {s.price} ج.م</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">التاريخ المفضل</label>
          <input required type="date" value={form.date} onChange={update("date")} className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">الوقت المفضل</label>
          <input required type="time" value={form.time} onChange={update("time")} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium block mb-1.5 text-ink dark:text-white">ملاحظات إضافية</label>
        <textarea rows={3} value={form.notes} onChange={update("notes")} className={inputClass} placeholder="أي تفاصيل تريد إضافتها..." />
      </div>

      <div>
        <label className="text-sm font-medium block mb-3 text-ink dark:text-white">طريقة الدفع</label>
        <PaymentMethods selected={form.payment} onSelect={(id) => setForm((f) => ({ ...f, payment: id }))} />
      </div>

      <Button type="submit" className="w-full">تأكيد الحجز</Button>
    </form>
  );
}
