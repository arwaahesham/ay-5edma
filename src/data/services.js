import {
  FaBroom,
  FaHardHat,
  FaTools,
  FaTruck,
  FaShieldAlt,
  FaHeart,
  FaTree,
} from "react-icons/fa";

export const categories = [
  {
    slug: "cleaning",
    title: "التنظيف",
    icon: FaBroom,
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    description: "تنظيف منازل، شقق، سجاد وكنب بأحدث الأجهزة ومواد تعقيم آمنة.",
  },
  {
    slug: "finishing",
    title: "التشطيبات والإصلاحات",
    icon: FaHardHat,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRnu9l6xKwuJJSLmjDQgiCXxBwL1pcCbpvEv280yZEEQ&s=10",
    description: "جبس بورد، سيراميك، رخام، بلاط وحدادة بجودة تشطيب عالية.",
  },
  {
    slug: "maintenance",
    title: "الصيانة",
    icon: FaTools,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    description: "سباكة، كهرباء، نجارة وتكييف على أيدي فنيين معتمدين.",
  },
  {
    slug: "moving",
    title: "نقل العفش",
    icon: FaTruck,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    description: "نقل وتغليف وفك وتركيب أثاث بأمان تام وسيارات مجهزة.",
  },
  {
    slug: "security",
    title: "الأمن والحماية",
    icon: FaShieldAlt,
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
    description: "تركيب كاميرات، إنتركم وأنظمة إنذار لحماية منزلك.",
  },
  {
    slug: "daily",
    title: "الخدمات اليومية",
    icon: FaHeart,
    image:
      "https://smartcare-eg.com/wp-content/uploads/2025/08/%D9%85%D9%85%D8%B1%D8%B6%D8%A9-%D9%85%D9%86%D8%B2%D9%84%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9.webp",
    description: "رعاية كبار السن والأطفال بخبرة وثقة كاملة.",
  },
  {
    slug: "outdoor",
    title: "خدمات خارجية",
    icon: FaTree,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGeMz-OEwZ5WGI6-V_MIMzk4CsuI3Utf-S6sVCvMhUVuWV6E331VtC6uzw&s=10",
    description: "تنسيق حدائق، قص أشجار وتركيب شبكات ري للمساحات الخارجية.",
  },
];

export const services = [
  // Cleaning
  { id: "cl-1", categorySlug: "cleaning", title: "تنظيف منازل", description: "تنظيف شامل لجميع غرف المنزل بأحدث المعدات.", price: 250, duration: "٣ ساعات", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop" },
  { id: "cl-2", categorySlug: "cleaning", title: "تنظيف شقق بعد التشطيب", description: "إزالة الغبار والمخلفات بعد أعمال البناء والتشطيب.", price: 400, duration: "٥ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ29hqizG9VQWuiken3OfjPbUeLX2Qw2p6GPTjPaMEN4Q&s=10" },
  { id: "cl-3", categorySlug: "cleaning", title: "تنظيف السجاد", description: "غسيل وتعقيم السجاد بالبخار لإزالة البقع والروائح.", price: 150, duration: "١ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUyvyRIRLoMokQzRO5PoU7uaUdrfS6bpHckS5DsWdU6g&s=10" },
  { id: "cl-4", categorySlug: "cleaning", title: "تنظيف الكنب والمفروشات", description: "تنظيف عميق للكنب والمفروشات بمواد آمنة على الأطفال.", price: 180, duration: "٢ ساعة", image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=800&auto=format&fit=crop" },
  { id: "cl-5", categorySlug: "cleaning", title: "تنظيف الخزانات", description: "تنظيف وتعقيم خزانات المياه للحفاظ على صحة الأسرة.", price: 200, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwfbBlyuo2KlcsVlop3PH3BL_oc9zG8CcXU21ufNQqJ1ClfjInZsk_JgH4&s=10" },
  { id: "cl-6", categorySlug: "cleaning", title: "تعقيم المنازل", description: "تعقيم شامل للأسطح والغرف بمواد معتمدة صحيًا.", price: 220, duration: "٢ ساعة", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?q=80&w=800&auto=format&fit=crop" },
  { id: "cl-7", categorySlug: "cleaning", title: "تنظيف الزجاج", description: "تلميع وتنظيف النوافذ والواجهات الزجاجية العالية.", price: 130, duration: "١.٥ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQlCi1YXdEttU1NWQTqbQRmagIRsZZm40S3LAr_ZvFg&s=10" },
  { id: "cl-8", categorySlug: "cleaning", title: "تلميع الرخام", description: "جلي وتلميع الرخام لإعادة بريقه الأصلي.", price: 300, duration: "٤ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS96ZIK7YS_Nu8xGGO3kyb-Gyz0bEFB2_9IZhEAPwteFQ&s=10" },

  // Finishing
  { id: "fn-1", categorySlug: "finishing", title: "جبس بورد", description: "تصميم وتركيب أسقف وحوائط الجبس بورد بدقة.", price: 500, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp7RZDq6q4Bwb70BTZIWZvwFGGOg1YrvscRO97aPC0-Q&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Ej2xV1djxtRSNLRZ-CKcwwMqKPII0zWPm6Gi4W0Zpg&s=10" },
  { id: "fn-2", categorySlug: "finishing", title: "سيراميك", description: "تركيب سيراميك الأرضيات والحوائط بجودة عالية.", price: 450, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuSEP4crso27cK7rPQiAMtxrcvRRJOMYVCNtH4IwVpLw&s=10" },
  { id: "fn-3", categorySlug: "finishing", title: "رخام", description: "تركيب وتلميع الرخام الطبيعي والصناعي.", price: 600, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXz0zpH7gCvphrgpQmi8_0Xn099zi3QnJsCNXgictQ5A&s=10" },
  { id: "fn-4", categorySlug: "finishing", title: "بلاط", description: "تركيب بلاط الأرضيات الداخلية والخارجية.", price: 400, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTumS2Fxx1bZ12HFj9pWSkhcIZejxhtsxmI0Hme-PRjg&s=10" },
  { id: "fn-5", categorySlug: "finishing", title: "حدادة", description: "تصنيع وتركيب أعمال الحدادة والبوابات.", price: 350, duration: "يومين", image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800&auto=format&fit=crop" },
  { id: "fn-6", categorySlug: "finishing", title: "ألوميتال", description: "تصنيع وتركيب شبابيك وأبواب الألوميتال.", price: 380, duration: "يوم كامل", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" },
  { id: "fn-7", categorySlug: "finishing", title: "إصلاح الأبواب", description: "صيانة وإصلاح الأبواب الخشبية والمعدنية.", price: 120, duration: "١ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyXe7PSWkXzjKQIbFCTBb1_ZdiikuhcfqHVlkgBKS1Dw&s=10" },
  { id: "fn-8", categorySlug: "finishing", title: "إصلاح الشبابيك", description: "إصلاح وضبط الشبابيك ومفاصلها.", price: 110, duration: "١ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfOuxc6jzHmGCDAr51_54Jxhv6AIVtdkVq5ukyrG3vQA&s=10" },
  { id: "fn-9", categorySlug: "finishing", title: "نقاشة", description: "أعمال دهانات داخلية وخارجية باحترافية.", price: 300, duration: "يوم كامل", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800&auto=format&fit=crop" },

  // Maintenance
  { id: "mt-1", categorySlug: "maintenance", title: "سباكة", description: "إصلاح تسريبات المياه وتركيب الأدوات الصحية.", price: 150, duration: "١.٥ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDVHZ_LiphSCxSPnj6BFgRY78H--DH14qtZxgnOpml9w&s=10" },
  { id: "mt-2", categorySlug: "maintenance", title: "كهربائي", description: "إصلاح الأعطال الكهربائية وتركيب الإضاءة.", price: 140, duration: "١ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQippJdUVheRiESrpCvItbLehBOjpkN0kDvObzwMC-cFw&s=10" },
  { id: "mt-3", categorySlug: "maintenance", title: "نجار", description: "صيانة وتصنيع قطع الأثاث الخشبية.", price: 160, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvA62i467eg2cj_ssJ_7pbsakoyEggI7ZK5zNKNagDUg&s=10" },
  { id: "mt-4", categorySlug: "maintenance", title: "حداد", description: "إصلاح وتصنيع الأعمال المعدنية الصغيرة.", price: 140, duration: "١.٥ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQETkKoRCSjxeXvJ8e33EhPpCDW35ghutfGrSxFE5ZANQ&s=10" },
  { id: "mt-5", categorySlug: "maintenance", title: "فني تكييف", description: "تركيب وصيانة وتعبئة غاز التكييفات.", price: 200, duration: "١.٥ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPI1zjBI4EskSteER-Fin_HM54wrYhQQC68SUaB33BLQ&s=10" },
  { id: "mt-6", categorySlug: "maintenance", title: "فني أجهزة منزلية", description: "صيانة الغسالات والثلاجات وباقي الأجهزة.", price: 170, duration: "١ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO6GZJE2O7lBsJKRQ3VE6Nndfq0Cuz3hOkddgsR_twRQ&s=10" },
  { id: "mt-7", categorySlug: "maintenance", title: "نقاشة", description: "دهانات سريعة لغرفة أو مساحة محددة.", price: 180, duration: "٣ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWF0lchARx50r5cJ95k3nVZ_r78wQcIMYXBJ-g7SUJ6Q&s=10" },

  // Moving
  { id: "mv-1", categorySlug: "moving", title: "نقل عفش", description: "نقل كامل للعفش بين المنازل بأمان.", price: 700, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbBLzL2tv8KSsFAyFziS9oTdgvtJ_eora-S7wkohqPwg&s=10" },
  { id: "mv-2", categorySlug: "moving", title: "فك وتركيب", description: "فك وتركيب الأثاث والمطابخ بعناية.", price: 250, duration: "٣ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkI0Et-6CwXmol-vr08xxueZ7zAyn3oTHC-ti2_8qpFw&s=10" },
  { id: "mv-3", categorySlug: "moving", title: "تغليف", description: "تغليف الأثاث والمقتنيات الثمينة قبل النقل.", price: 150, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd4Pts5LRtU0PtTR6ajGps3BxtFN70qCYXGAqQqv5_tQ&s=10" },
  { id: "mv-4", categorySlug: "moving", title: "ونش", description: "خدمة ونش لرفع العفش للطوابق العليا.", price: 300, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLd8PtnL4RPIBhRLlz8QR29mhU70gfgnbgw9DChW45Hg&s=10" },

  // Security
  { id: "sc-1", categorySlug: "security", title: "تركيب كاميرات", description: "تركيب كاميرات مراقبة داخلية وخارجية.", price: 450, duration: "٣ ساعات", image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop" },
  { id: "sc-2", categorySlug: "security", title: "تركيب إنتركم", description: "تركيب أنظمة إنتركم صوت وصورة.", price: 350, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReZFmLbJ5iVOrn8uzcUGB-DW9NSIcEnbgqNtedAMA-RQ&s=10" },
  { id: "sc-3", categorySlug: "security", title: "تركيب إنذار", description: "تركيب أنظمة إنذار ضد السرقة والحريق.", price: 400, duration: "٢.٥ ساعة", image: "https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?q=80&w=800&auto=format&fit=crop" },
  { id: "sc-4", categorySlug: "security", title: "حلول Security", description: "استشارات وتركيب حلول أمنية متكاملة للمنازل.", price: 500, duration: "نصف يوم", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrunG62Ug10Gpxtvi9ED3BXr3hHKljcnqKWpleaYYSKg&s=10" },

  // Daily
  { id: "dl-1", categorySlug: "daily", title: "رعاية كبار السن", description: "متابعة ورعاية يومية لكبار السن في المنزل.", price: 300, duration: "٨ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-WzRvXN_lgwaQJ9-Ekodz46hXDuN0W9Dlm9stKk-nhw&s=10" },
  { id: "dl-2", categorySlug: "daily", title: "رعاية الأطفال", description: "مربية معتمدة لرعاية الأطفال في المنزل.", price: 280, duration: "٨ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsTrTSFS2yyfM9H1b7cvEy5euzVvMybUmpwdZMouFdLA&s=10" },

  // Outdoor
  { id: "od-1", categorySlug: "outdoor", title: "تنسيق الحدائق", description: "تصميم وتنسيق الحدائق المنزلية باحترافية.", price: 400, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1m2FsZrxx28nwek9rupNihzNocunbAb9EoQ13fH9b2A&s=10" },
  { id: "od-2", categorySlug: "outdoor", title: "قص الأشجار", description: "تقليم وقص الأشجار والنباتات.", price: 200, duration: "٣ ساعات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5UKzhvuy4odYXDF3Bj4en0JMON-8FXsWg4NriP0oDtg&s=10" },
  { id: "od-3", categorySlug: "outdoor", title: "تركيب شبكات الري", description: "تركيب أنظمة ري أوتوماتيكية للحدائق.", price: 550, duration: "يوم كامل", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3erMwoBQWz9bWBFB44mS-ihFIbPtwXaNYyTo-8cu5tQ&s=10" },
  { id: "od-4", categorySlug: "outdoor", title: "تنظيف الحدائق", description: "تنظيف وتجهيز الحدائق من المخلفات والأعشاب.", price: 180, duration: "٢ ساعة", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOMqp9LeXDK8RxsrgCM-bAiUzPjUUpVtclkqHvNpEKKA&s=10" },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getServicesByCategory = (slug) =>
  services.filter((s) => s.categorySlug === slug);

export const testimonials = [
  { id: 1, name: "منى السيد", role: "عميلة دائمة", rating: 5, image: "https://i.pravatar.cc/100?img=47", text: "خدمة سريعة والفني كان محترم ونظيف جدًا في شغله، بالتأكيد هكرر التجربة." },
  { id: 2, name: "أحمد فتحي", role: "صاحب شقة جديدة", rating: 5, image: "https://i.pravatar.cc/100?img=12", text: "حجزت تنظيف بعد التشطيب والنتيجة فوق التوقعات، الشقة بقت جاهزة للسكن." },
  { id: 3, name: "سارة عبد الله", role: "عميلة", rating: 4, image: "https://i.pravatar.cc/100?img=32", text: "أسعار مناسبة والحجز عن طريق الموقع سهل جدًا، بس كنت محتاجة وقت أسرع شوية." },
  { id: 4, name: "كريم حسن", role: "عميل", rating: 5, image: "https://i.pravatar.cc/100?img=15", text: "فني الكهرباء وصل في الوقت المحدد وحل المشكلة بسرعة، تعامل راقي جدًا." },
  { id: 5, name: "هدى محمود", role: "ربة منزل", rating: 5, image: "https://i.pravatar.cc/100?img=45", text: "بستخدم أي خدمة لكل احتياجات البيت، فريق محترف وموثوق فيه." },
  { id: 6, name: "محمد طارق", role: "عميل", rating: 4, image: "https://i.pravatar.cc/100?img=8", text: "خدمة نقل العفش كانت منظمة والفريق تعامل مع الأثاث بحرص كبير." },
];

export const faqs = [
  { q: "كيف يمكنني حجز خدمة؟", a: "يمكنك اختيار الخدمة المطلوبة من صفحة الخدمات، ثم الضغط على زر الحجز وتعبئة بياناتك وموعدك المفضل." },
  { q: "ما هي طرق الدفع المتاحة؟", a: "نوفر الدفع النقدي، فيزا، Apple Pay، فوري، والمحافظ الإلكترونية لراحتك التامة." },
  { q: "هل الفنيون معتمدون وموثوقون؟", a: "جميع الفنيين يخضعون لعملية تحقق واختبار مهارات قبل الانضمام لشبكة أي خدمة." },
  { q: "هل يوجد ضمان على الخدمة؟", a: "نعم، نوفر ضمانًا على جميع الخدمات المقدمة لضمان رضاك الكامل." },
  { q: "كم يستغرق وصول الفني؟", a: "غالبًا يصل الفني في نفس اليوم، وفي أغلب المناطق خلال ساعة إلى ساعتين من التأكيد." },
  { q: "هل يمكنني تعديل أو إلغاء الحجز؟", a: "بالتأكيد، يمكنك التعديل أو الإلغاء من خلال التواصل مع خدمة العملاء قبل موعد الحجز." },
];

export const paymentMethods = [
  { id: "cash", title: "الدفع النقدي" },
  { id: "visa", title: "Visa / Mastercard" },
  { id: "apple", title: "Apple Pay" },
  { id: "fawry", title: "فوري" },
  { id: "wallet", title: "المحفظة الإلكترونية"},
];
