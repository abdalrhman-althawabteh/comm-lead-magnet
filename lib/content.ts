// ============================================================
// Bilingual copy dictionary (EN + AR).
// The language toggle simply swaps which object is active and
// flips the document direction. Edit text here — components are
// purely presentational and read from this file.
// ============================================================

export type Lang = "en" | "ar";

export const BRAND = "Nexora AI";

export interface LinkItem {
  label: string;
  href: string;
}
export interface IconCard {
  emoji: string;
  title: string;
  text: string;
  accent: AccentKey;
}
export interface Step {
  emoji: string;
  title: string;
  text: string;
}
export interface CaseStudy {
  emoji: string;
  tag: string;
  title: string;
  text: string;
  metric: string;
  accent: AccentKey;
}
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  accent: AccentKey;
}
export interface Plan {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}
export interface Stat {
  value: string;
  label: string;
}

export type AccentKey = "orange" | "mint" | "sky" | "lavender" | "pink" | "yellow";

export interface Content {
  dir: "ltr" | "rtl";
  langLabel: string; // label shown ON the toggle to switch to the OTHER language
  nav: {
    links: LinkItem[];
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: Stat[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: IconCard[];
  };
  how: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Step[];
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: CaseStudy[];
    cardCta: string;
  };
  tech: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: IconCard[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    plans: Plan[];
  };
  stats: {
    title: string;
    subtitle: string;
    items: Stat[];
  };
  finalCta: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    tagline: string;
    columns: { title: string; links: LinkItem[] }[];
    rights: string;
  };
  modal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successText: string;
    downloadAgain: string;
    close: string;
    errorGeneric: string;
    errorName: string;
    errorEmail: string;
    errorUrl: string;
    privacy: string;
  };
}

const en: Content = {
  dir: "ltr",
  langLabel: "العربية",
  nav: {
    links: [
      { label: "What We Build", href: "#services" },
      { label: "How It Works", href: "#how" },
      { label: "Results", href: "#cases" },
      { label: "Pricing", href: "#pricing" },
    ],
    cta: "Get the Free PDF",
  },
  hero: {
    badge: "🚀 Free AI Playbook for Companies",
    titleLine1: "Build AI That",
    titleHighlight: "Actually Ships",
    titleLine2: "for your business.",
    subtitle:
      "We design, build and deploy production-grade AI agents, chatbots and automations powered by Claude — turning your workflows into measurable results in weeks, not months.",
    ctaPrimary: "Get the Free PDF",
    ctaSecondary: "See How It Works",
    stats: [
      { value: "40+", label: "AI Systems Shipped" },
      { value: "3x", label: "Avg. Faster Ops" },
      { value: "4.9/5", label: "Client Rating" },
      { value: "2 wks", label: "To First Launch" },
    ],
  },
  services: {
    eyebrow: "What We Build 🤖",
    title: "AI That Does Real Work",
    subtitle: "Pick the building blocks your business needs — we ship them production-ready.",
    cards: [
      { emoji: "🧠", title: "AI Agents", text: "Autonomous agents that handle multi-step tasks end-to-end.", accent: "orange" },
      { emoji: "💬", title: "Smart Chatbots", text: "Support & sales bots that actually understand your customers.", accent: "sky" },
      { emoji: "⚙️", title: "Workflow Automation", text: "Kill repetitive work — connect your tools and let AI run it.", accent: "mint" },
      { emoji: "📚", title: "RAG & Knowledge", text: "Chat with your docs, policies and data — accurate and cited.", accent: "lavender" },
      { emoji: "🔌", title: "Integrations", text: "Plug AI into your CRM, ERP, Slack, WhatsApp and more.", accent: "pink" },
      { emoji: "📊", title: "AI Analytics", text: "Turn raw data into insights and decisions, automatically.", accent: "yellow" },
    ],
  },
  how: {
    eyebrow: "How We Work 🛠️",
    title: "From Idea to Launch in 3 Steps",
    subtitle: "A simple, proven process to get AI into your business fast.",
    steps: [
      { emoji: "🔎", title: "Discover & Scope", text: "We map your workflows and find the highest-ROI AI opportunity." },
      { emoji: "⚡", title: "Build & Integrate", text: "We design, build and wire the solution into your existing tools." },
      { emoji: "🚀", title: "Launch & Scale", text: "We deploy, measure results and keep improving it over time." },
    ],
  },
  cases: {
    eyebrow: "Results 🏆",
    title: "Outcomes, Not Demos",
    subtitle: "Real AI systems we've shipped for real companies.",
    items: [
      { emoji: "🎧", tag: "Support", title: "AI Support Desk", text: "Handled 70% of tickets automatically for a SaaS company.", metric: "-62% response time", accent: "sky" },
      { emoji: "🛒", tag: "E-commerce", title: "Sales Concierge Bot", text: "WhatsApp shopping assistant that recommends and closes.", metric: "+31% conversions", accent: "pink" },
      { emoji: "📑", tag: "Operations", title: "Document Automation", text: "Auto-extracts and routes data from thousands of invoices.", metric: "12 hrs/week saved", accent: "mint" },
    ],
    cardCta: "Get the Playbook",
  },
  tech: {
    eyebrow: "Our Stack ⚙️",
    title: "Built on the Best AI Tooling",
    subtitle: "We use the most capable models and frameworks — so you don't have to choose.",
    cards: [
      { emoji: "🧩", title: "Claude (Anthropic)", text: "Frontier reasoning for agents & assistants.", accent: "orange" },
      { emoji: "🖥️", title: "Claude Code", text: "We ship custom AI apps & agents fast.", accent: "lavender" },
      { emoji: "🔗", title: "Supabase", text: "Auth, database & vectors for AI apps.", accent: "mint" },
      { emoji: "▲", title: "Next.js / Vercel", text: "Fast, scalable production frontends.", accent: "sky" },
    ],
  },
  testimonials: {
    eyebrow: "What Clients Say 💬",
    title: "Loved by Teams That Ship",
    subtitle: "Thousands of hours saved across companies of every size.",
    items: [
      { quote: "They shipped our AI support agent in two weeks. It now handles most of our inbound — our team finally focuses on hard problems.", name: "Sara M.", role: "COO, SaaS Startup", accent: "sky" },
      { quote: "The automation alone pays for itself every month. Clear process, real results, zero hype.", name: "Omar K.", role: "Operations Lead", accent: "mint" },
      { quote: "Best AI partner we've worked with. They understood our business before writing a line of code.", name: "Lina H.", role: "Founder, Retail", accent: "pink" },
      { quote: "Our WhatsApp bot increased conversions in the first month. Smooth, fast and reliable.", name: "Yousef A.", role: "Head of Growth", accent: "lavender" },
    ],
  },
  pricing: {
    eyebrow: "Engagements 💼",
    title: "A Plan for Every Stage",
    subtitle: "Start small or go all-in — every plan ships real, working AI.",
    plans: [
      {
        name: "Starter",
        price: "$1.5k",
        period: "/ project",
        features: ["1 AI use-case", "Chatbot or automation", "Core integration", "2-week delivery", "30 days support"],
        cta: "Get the Free PDF",
      },
      {
        name: "Growth",
        price: "$4.9k",
        period: "/ project",
        features: ["Up to 3 AI use-cases", "Custom AI agent", "Multiple integrations", "Analytics dashboard", "90 days support", "Priority delivery"],
        cta: "Get the Free PDF",
        highlighted: true,
        badge: "Most Popular",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        features: ["Unlimited use-cases", "Dedicated AI team", "Full system integration", "SLA & security review", "Ongoing optimization", "Training & handover"],
        cta: "Talk to Us",
      },
    ],
  },
  stats: {
    title: "Trusted by Companies That Move Fast",
    subtitle: "We obsess over outcomes — here's what working with us looks like.",
    items: [
      { value: "98%", label: "Client Retention" },
      { value: "4.9★", label: "Average Rating" },
      { value: "40+", label: "AI Systems Live" },
      { value: "3x", label: "Faster Operations" },
    ],
  },
  finalCta: {
    badge: "🎁 100% Free — No Strings",
    title: "Get the Free AI Playbook for Companies",
    subtitle: "The exact framework we use to find, build and ship high-ROI AI. Download it now.",
    cta: "Download the Free PDF",
  },
  footer: {
    tagline: "We help companies build AI that ships. Real systems, real results — powered by Claude.",
    columns: [
      { title: "Company", links: [{ label: "About", href: "#" }, { label: "Results", href: "#cases" }, { label: "Pricing", href: "#pricing" }, { label: "Contact", href: "#" }] },
      { title: "Services", links: [{ label: "AI Agents", href: "#services" }, { label: "Chatbots", href: "#services" }, { label: "Automation", href: "#services" }, { label: "Integrations", href: "#services" }] },
      { title: "Resources", links: [{ label: "Free Playbook", href: "#" }, { label: "Blog", href: "#" }, { label: "FAQ", href: "#" }, { label: "Privacy", href: "#" }] },
    ],
    rights: "All rights reserved.",
  },
  modal: {
    title: "Grab Your Free AI Playbook 🎁",
    subtitle: "Tell us where to send it and download instantly.",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Sara Ahmed",
    emailLabel: "Work Email",
    emailPlaceholder: "you@company.com",
    companyLabel: "Company Website or Social Link",
    companyPlaceholder: "https://yourcompany.com",
    submit: "Download the PDF",
    submitting: "Preparing your file…",
    successTitle: "You're all set! 🎉",
    successText: "Your download should start automatically. Check your downloads folder.",
    downloadAgain: "Download again",
    close: "Close",
    errorGeneric: "Something went wrong. Please try again.",
    errorName: "Please enter your name.",
    errorEmail: "Please enter a valid email.",
    errorUrl: "Please enter a valid link (or leave it empty).",
    privacy: "We respect your inbox. No spam — unsubscribe anytime.",
  },
};

const ar: Content = {
  dir: "rtl",
  langLabel: "English",
  nav: {
    links: [
      { label: "ماذا نبني", href: "#services" },
      { label: "كيف نعمل", href: "#how" },
      { label: "النتائج", href: "#cases" },
      { label: "الأسعار", href: "#pricing" },
    ],
    cta: "احصل على الملف مجاناً",
  },
  hero: {
    badge: "🚀 دليل الذكاء الاصطناعي المجاني للشركات",
    titleLine1: "نبني ذكاءً اصطناعياً",
    titleHighlight: "يعمل فعلاً",
    titleLine2: "لأعمال شركتك.",
    subtitle:
      "نصمّم ونبني ونطلق وكلاء ذكاء اصطناعي وروبوتات محادثة وأتمتة جاهزة للإنتاج مدعومة بـ Claude — نحوّل سير عملك إلى نتائج ملموسة خلال أسابيع، لا شهور.",
    ctaPrimary: "احصل على الملف مجاناً",
    ctaSecondary: "شاهد كيف نعمل",
    stats: [
      { value: "+40", label: "نظام ذكاء اصطناعي" },
      { value: "3x", label: "أسرع في العمليات" },
      { value: "4.9/5", label: "تقييم العملاء" },
      { value: "أسبوعان", label: "حتى أول إطلاق" },
    ],
  },
  services: {
    eyebrow: "ماذا نبني 🤖",
    title: "ذكاء اصطناعي يؤدي عملاً حقيقياً",
    subtitle: "اختر اللبنات التي يحتاجها عملك — ونحن نسلّمها جاهزة للإنتاج.",
    cards: [
      { emoji: "🧠", title: "وكلاء ذكاء اصطناعي", text: "وكلاء مستقلون ينفّذون المهام المتعددة من البداية للنهاية.", accent: "orange" },
      { emoji: "💬", title: "روبوتات محادثة ذكية", text: "روبوتات دعم ومبيعات تفهم عملاءك حقاً.", accent: "sky" },
      { emoji: "⚙️", title: "أتمتة سير العمل", text: "تخلّص من العمل المتكرر — اربط أدواتك ودع الذكاء يديرها.", accent: "mint" },
      { emoji: "📚", title: "RAG والمعرفة", text: "تحدّث مع مستنداتك وسياساتك وبياناتك — بدقة ومصادر.", accent: "lavender" },
      { emoji: "🔌", title: "التكاملات", text: "اربط الذكاء بنظام CRM وERP وSlack وWhatsApp وغيرها.", accent: "pink" },
      { emoji: "📊", title: "تحليلات ذكية", text: "حوّل البيانات الخام إلى رؤى وقرارات تلقائياً.", accent: "yellow" },
    ],
  },
  how: {
    eyebrow: "كيف نعمل 🛠️",
    title: "من الفكرة إلى الإطلاق في 3 خطوات",
    subtitle: "عملية بسيطة ومجرّبة لإدخال الذكاء الاصطناعي إلى عملك بسرعة.",
    steps: [
      { emoji: "🔎", title: "الاستكشاف والتحديد", text: "نحلّل سير عملك ونحدّد الفرصة الأعلى عائداً." },
      { emoji: "⚡", title: "البناء والتكامل", text: "نصمّم ونبني الحل ونربطه بأدواتك الحالية." },
      { emoji: "🚀", title: "الإطلاق والتوسّع", text: "نطلق الحل ونقيس النتائج ونطوّره باستمرار." },
    ],
  },
  cases: {
    eyebrow: "النتائج 🏆",
    title: "نتائج حقيقية لا مجرّد عروض",
    subtitle: "أنظمة ذكاء اصطناعي فعلية أطلقناها لشركات حقيقية.",
    items: [
      { emoji: "🎧", tag: "الدعم", title: "مكتب دعم ذكي", text: "عالج 70% من التذاكر تلقائياً لشركة برمجيات.", metric: "-62% زمن الاستجابة", accent: "sky" },
      { emoji: "🛒", tag: "التجارة", title: "مساعد مبيعات", text: "مساعد تسوّق على واتساب يوصي ويُغلق الصفقات.", metric: "+31% تحويلات", accent: "pink" },
      { emoji: "📑", tag: "العمليات", title: "أتمتة المستندات", text: "يستخرج ويوجّه البيانات من آلاف الفواتير تلقائياً.", metric: "12 ساعة/أسبوع موفّرة", accent: "mint" },
    ],
    cardCta: "احصل على الدليل",
  },
  tech: {
    eyebrow: "أدواتنا ⚙️",
    title: "مبنيّ على أفضل أدوات الذكاء",
    subtitle: "نستخدم أقوى النماذج والأطر — حتى لا تضطر أنت للاختيار.",
    cards: [
      { emoji: "🧩", title: "Claude (Anthropic)", text: "تفكير متقدّم للوكلاء والمساعدين.", accent: "orange" },
      { emoji: "🖥️", title: "Claude Code", text: "نبني تطبيقات ووكلاء ذكاء مخصّصين بسرعة.", accent: "lavender" },
      { emoji: "🔗", title: "Supabase", text: "مصادقة وقاعدة بيانات ومتجهات لتطبيقات الذكاء.", accent: "mint" },
      { emoji: "▲", title: "Next.js / Vercel", text: "واجهات إنتاج سريعة وقابلة للتوسّع.", accent: "sky" },
    ],
  },
  testimonials: {
    eyebrow: "آراء العملاء 💬",
    title: "محبوب من الفرق التي تُنجز",
    subtitle: "آلاف الساعات الموفّرة لشركات بمختلف أحجامها.",
    items: [
      { quote: "أطلقوا وكيل الدعم خلال أسبوعين، وأصبح يعالج معظم الطلبات الواردة — وأخيراً يركّز فريقنا على المهم.", name: "سارة م.", role: "مديرة العمليات، شركة برمجيات", accent: "sky" },
      { quote: "الأتمتة وحدها تغطّي تكلفتها كل شهر. عملية واضحة ونتائج حقيقية بلا مبالغة.", name: "عمر ك.", role: "مدير العمليات", accent: "mint" },
      { quote: "أفضل شريك ذكاء اصطناعي تعاملنا معه. فهموا عملنا قبل كتابة سطر واحد من الكود.", name: "لينا ح.", role: "مؤسِّسة، تجزئة", accent: "pink" },
      { quote: "روبوت واتساب رفع التحويلات في الشهر الأول. سلس وسريع وموثوق.", name: "يوسف أ.", role: "مدير النمو", accent: "lavender" },
    ],
  },
  pricing: {
    eyebrow: "الباقات 💼",
    title: "باقة لكل مرحلة",
    subtitle: "ابدأ صغيراً أو انطلق بالكامل — كل باقة تُسلّم ذكاءً يعمل فعلاً.",
    plans: [
      {
        name: "البداية",
        price: "$1.5k",
        period: "/ مشروع",
        features: ["حالة استخدام واحدة", "روبوت محادثة أو أتمتة", "تكامل أساسي", "تسليم خلال أسبوعين", "دعم 30 يوماً"],
        cta: "احصل على الملف مجاناً",
      },
      {
        name: "النمو",
        price: "$4.9k",
        period: "/ مشروع",
        features: ["حتى 3 حالات استخدام", "وكيل ذكاء مخصّص", "تكاملات متعددة", "لوحة تحليلات", "دعم 90 يوماً", "أولوية في التسليم"],
        cta: "احصل على الملف مجاناً",
        highlighted: true,
        badge: "الأكثر طلباً",
      },
      {
        name: "المؤسسات",
        price: "حسب الطلب",
        period: "",
        features: ["حالات استخدام غير محدودة", "فريق ذكاء مخصّص", "تكامل كامل للأنظمة", "اتفاقية مستوى خدمة وأمان", "تحسين مستمر", "تدريب وتسليم"],
        cta: "تواصل معنا",
      },
    ],
  },
  stats: {
    title: "موثوق من شركات تتحرّك بسرعة",
    subtitle: "نهتمّ بالنتائج قبل كل شيء — هكذا يبدو العمل معنا.",
    items: [
      { value: "98%", label: "احتفاظ بالعملاء" },
      { value: "4.9★", label: "متوسط التقييم" },
      { value: "+40", label: "نظام ذكاء فعّال" },
      { value: "3x", label: "أسرع في العمليات" },
    ],
  },
  finalCta: {
    badge: "🎁 مجاني 100% — بلا التزامات",
    title: "احصل على دليل الذكاء الاصطناعي المجاني للشركات",
    subtitle: "نفس الإطار الذي نستخدمه لاكتشاف وبناء وإطلاق ذكاء عالي العائد. حمّله الآن.",
    cta: "حمّل الملف مجاناً",
  },
  footer: {
    tagline: "نساعد الشركات على بناء ذكاء اصطناعي يعمل فعلاً. أنظمة حقيقية ونتائج حقيقية — مدعومة بـ Claude.",
    columns: [
      { title: "الشركة", links: [{ label: "من نحن", href: "#" }, { label: "النتائج", href: "#cases" }, { label: "الأسعار", href: "#pricing" }, { label: "تواصل", href: "#" }] },
      { title: "الخدمات", links: [{ label: "وكلاء ذكاء", href: "#services" }, { label: "روبوتات محادثة", href: "#services" }, { label: "أتمتة", href: "#services" }, { label: "تكاملات", href: "#services" }] },
      { title: "مصادر", links: [{ label: "الدليل المجاني", href: "#" }, { label: "المدونة", href: "#" }, { label: "الأسئلة الشائعة", href: "#" }, { label: "الخصوصية", href: "#" }] },
    ],
    rights: "جميع الحقوق محفوظة.",
  },
  modal: {
    title: "احصل على دليل الذكاء المجاني 🎁",
    subtitle: "أخبرنا أين نرسله وحمّله فوراً.",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "مثال: سارة أحمد",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "you@company.com",
    companyLabel: "رابط موقع الشركة أو حساب التواصل",
    companyPlaceholder: "https://yourcompany.com",
    submit: "حمّل الملف",
    submitting: "نجهّز ملفك…",
    successTitle: "تم! 🎉",
    successText: "سيبدأ التحميل تلقائياً. تحقّق من مجلد التنزيلات.",
    downloadAgain: "حمّل مرة أخرى",
    close: "إغلاق",
    errorGeneric: "حدث خطأ ما. حاول مرة أخرى.",
    errorName: "الرجاء إدخال اسمك.",
    errorEmail: "الرجاء إدخال بريد إلكتروني صحيح.",
    errorUrl: "الرجاء إدخال رابط صحيح (أو اتركه فارغاً).",
    privacy: "نحترم بريدك. بلا إزعاج — يمكنك إلغاء الاشتراك في أي وقت.",
  },
};

export const CONTENT: Record<Lang, Content> = { en, ar };
