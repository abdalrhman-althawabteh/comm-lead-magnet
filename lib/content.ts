// ============================================================
// Bilingual copy dictionary (EN + AR) for Leads Alchemy.
// The language toggle swaps the active object and flips direction.
// All visuals use outline icons (see components/ui/Icons.tsx) — no emojis.
// ============================================================

import type { IconKey } from "@/components/ui/Icons";

export type Lang = "en" | "ar";

export const BRAND = "Leads Alchemy";

export interface LinkItem {
  label: string;
  href: string;
}
export interface IconCard {
  icon: IconKey;
  title: string;
  text: string;
}
export interface Step {
  icon: IconKey;
  title: string;
  text: string;
}
export interface CaseStudy {
  icon: IconKey;
  tag: string;
  title: string;
  text: string;
  metric: string;
}
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
export interface Stat {
  value: string;
  label: string;
}
export interface Faq {
  q: string;
  a: string;
}

export interface Content {
  dir: "ltr" | "rtl";
  langLabel: string; // label shown ON the toggle to switch to the OTHER language
  nav: {
    links: LinkItem[];
    cta: string;
  };
  hero: {
    badge: string;
    titlePre: string;
    titleMark: string; // word inside the orange marker box
    titlePost: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    worksWithLabel: string;
    tools: string[];
    mockup: { title: string; steps: string[] };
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
    tools: string[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Faq[];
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

const TOOLS = ["GoHighLevel", "n8n", "Make", "OpenAI", "Claude Code", "Claude"];

const en: Content = {
  dir: "ltr",
  langLabel: "العربية",
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "How We Work", href: "#how" },
      { label: "Results", href: "#cases" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Get the Free Guide",
  },
  hero: {
    badge: "AI strategy & build for your business",
    titlePre: "We design & build AI",
    titleMark: "inside",
    titlePost: "your business — from strategy to launch.",
    subtitle:
      "We don't sell subscriptions. We sit with you, understand your operations, set an AI strategy, then build the custom tools and agents ourselves — ready to work in two weeks.",
    ctaPrimary: "Get the Free Guide",
    ctaSecondary: "How We Work",
    worksWithLabel: "Works with",
    tools: TOOLS,
    mockup: {
      title: "your-ai-roadmap.pdf",
      steps: ["Map your operations", "Design the AI strategy", "Build & launch the agents"],
    },
  },
  services: {
    eyebrow: "Services",
    title: "AI That Does Real Work",
    subtitle: "We build the systems your business actually needs — production-ready, owned by you.",
    cards: [
      { icon: "agent", title: "AI Agents", text: "Autonomous agents that handle multi-step tasks end-to-end." },
      { icon: "chat", title: "Smart Assistants", text: "Support & sales assistants that truly understand your customers." },
      { icon: "automation", title: "Workflow Automation", text: "Kill repetitive work — connect your tools and let AI run them." },
      { icon: "knowledge", title: "Knowledge & RAG", text: "Chat with your docs, policies and data — accurate and sourced." },
      { icon: "plug", title: "Integrations", text: "Plug AI into your CRM, ERP, WhatsApp, Slack and more." },
      { icon: "analytics", title: "AI Analytics", text: "Turn raw data into insights and decisions, automatically." },
    ],
  },
  how: {
    eyebrow: "How We Work",
    title: "From Strategy to Launch in 3 Steps",
    subtitle: "A clear, hands-on process to get AI working inside your business fast.",
    steps: [
      { icon: "discover", title: "Discover & Strategy", text: "We map your operations and pinpoint the highest-ROI AI opportunity." },
      { icon: "build", title: "Build & Integrate", text: "We design and build the custom tools, then wire them into your stack." },
      { icon: "launch", title: "Launch & Scale", text: "We deploy, measure real results and keep improving over time." },
    ],
  },
  cases: {
    eyebrow: "Results",
    title: "Outcomes, Not Demos",
    subtitle: "Real AI systems we've built and shipped for real companies.",
    items: [
      { icon: "support", tag: "Support", title: "AI Support Desk", text: "Handled 70% of tickets automatically for a SaaS company.", metric: "-62% response time" },
      { icon: "commerce", tag: "E-commerce", title: "Sales Concierge", text: "A WhatsApp shopping assistant that recommends and closes.", metric: "+31% conversions" },
      { icon: "ops", tag: "Operations", title: "Document Automation", text: "Auto-extracts and routes data from thousands of invoices.", metric: "12 hrs/week saved" },
    ],
    cardCta: "Get the Guide",
  },
  tech: {
    eyebrow: "Our Toolbox",
    title: "Built With the Tools You Already Trust",
    subtitle: "We work hands-on with the platforms and models that fit your business.",
    tools: TOOLS,
  },
  testimonials: {
    eyebrow: "What Clients Say",
    title: "Trusted by Teams That Ship",
    subtitle: "Thousands of hours saved across companies of every size.",
    items: [
      { quote: "They built our AI support agent in two weeks. It now handles most of our inbound — our team finally focuses on hard problems.", name: "Sara M.", role: "COO, SaaS Startup" },
      { quote: "The automation alone pays for itself every month. Clear process, real results, zero hype.", name: "Omar K.", role: "Operations Lead" },
      { quote: "Best AI partner we've worked with. They understood our business before writing a line of code.", name: "Lina H.", role: "Founder, Retail" },
      { quote: "Our WhatsApp assistant increased conversions in the first month. Smooth, fast and reliable.", name: "Yousef A.", role: "Head of Growth" },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, Answered",
    subtitle: "Everything you need to know before we start.",
    items: [
      { q: "Do you sell subscriptions or a SaaS product?", a: "No. We build custom AI tools and agents that you own. We sit with you, design the strategy, and ship the systems your business actually needs." },
      { q: "How long does it take?", a: "Most first builds are ready to work within two weeks. We start with the highest-ROI use-case so you see value fast." },
      { q: "What exactly do you build?", a: "AI agents, smart assistants, workflow automations, knowledge/RAG systems and integrations into your existing tools (CRM, WhatsApp, Slack, and more)." },
      { q: "Do we own what you build?", a: "Yes. The tools, agents and integrations are yours — built into your accounts and infrastructure, with a clean handover." },
      { q: "Which tools and models do you use?", a: "We work hands-on with GoHighLevel, n8n, Make, OpenAI, Claude and Claude Code — choosing whatever fits your business best." },
    ],
  },
  stats: {
    title: "Trusted by Companies That Move Fast",
    subtitle: "We obsess over outcomes — here's what working with us looks like.",
    items: [
      { value: "98%", label: "Client Retention" },
      { value: "4.9", label: "Average Rating" },
      { value: "40+", label: "AI Systems Live" },
      { value: "3x", label: "Faster Operations" },
    ],
  },
  finalCta: {
    badge: "100% free — no strings",
    title: "Get the Free AI Guide for Companies",
    subtitle: "The exact framework we use to find, build and ship high-ROI AI. Download it now.",
    cta: "Download the Free Guide",
  },
  footer: {
    tagline: "We design and build AI inside your business — real systems, real results, owned by you.",
    columns: [
      { title: "Company", links: [{ label: "Services", href: "#services" }, { label: "How We Work", href: "#how" }, { label: "Results", href: "#cases" }, { label: "FAQ", href: "#faq" }] },
      { title: "Services", links: [{ label: "AI Agents", href: "#services" }, { label: "Assistants", href: "#services" }, { label: "Automation", href: "#services" }, { label: "Integrations", href: "#services" }] },
      { title: "Resources", links: [{ label: "Free Guide", href: "#" }, { label: "FAQ", href: "#faq" }, { label: "Privacy", href: "#" }] },
    ],
    rights: "All rights reserved.",
  },
  modal: {
    title: "Grab Your Free AI Guide",
    subtitle: "Tell us where to send it and download instantly.",
    nameLabel: "Full Name",
    namePlaceholder: "e.g. Sara Ahmed",
    emailLabel: "Work Email",
    emailPlaceholder: "you@company.com",
    companyLabel: "Company Website or Social Link",
    companyPlaceholder: "https://yourcompany.com",
    submit: "Download the Guide",
    submitting: "Preparing your file…",
    successTitle: "You're all set",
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
      { label: "الخدمات", href: "#services" },
      { label: "كيف نعمل", href: "#how" },
      { label: "نتائج", href: "#cases" },
      { label: "الأسئلة", href: "#faq" },
    ],
    cta: "احصل على الدليل مجاناً",
  },
  hero: {
    badge: "استشارة وبناء AI لعملك",
    titlePre: "نُصمّم ونبني الذكاء الاصطناعي",
    titleMark: "داخل",
    titlePost: "عملك — من الاستراتيجية إلى الإطلاق.",
    subtitle:
      "لا نبيع اشتراكات. نجلس معك، نفهم عملياتك، نضع استراتيجية AI، ثم نبني الأدوات والوكلاء المخصّصة بأنفسنا — جاهزة للعمل خلال أسبوعين.",
    ctaPrimary: "احصل على الدليل مجاناً",
    ctaSecondary: "كيف نعمل",
    worksWithLabel: "يعمل مع",
    tools: TOOLS,
    mockup: {
      title: "خارطة-الذكاء.pdf",
      steps: ["نحلّل عملياتك", "نضع استراتيجية الذكاء", "نبني ونطلق الوكلاء"],
    },
  },
  services: {
    eyebrow: "الخدمات",
    title: "ذكاء اصطناعي يؤدي عملاً حقيقياً",
    subtitle: "نبني الأنظمة التي يحتاجها عملك فعلاً — جاهزة للإنتاج ومملوكة لك.",
    cards: [
      { icon: "agent", title: "وكلاء ذكاء اصطناعي", text: "وكلاء مستقلون ينفّذون المهام المتعددة من البداية للنهاية." },
      { icon: "chat", title: "مساعدون أذكياء", text: "مساعدو دعم ومبيعات يفهمون عملاءك حقاً." },
      { icon: "automation", title: "أتمتة سير العمل", text: "تخلّص من العمل المتكرر — اربط أدواتك ودع الذكاء يديرها." },
      { icon: "knowledge", title: "المعرفة وRAG", text: "تحدّث مع مستنداتك وسياساتك وبياناتك — بدقة ومصادر." },
      { icon: "plug", title: "التكاملات", text: "اربط الذكاء بنظام CRM وERP وWhatsApp وSlack وغيرها." },
      { icon: "analytics", title: "تحليلات ذكية", text: "حوّل البيانات الخام إلى رؤى وقرارات تلقائياً." },
    ],
  },
  how: {
    eyebrow: "كيف نعمل",
    title: "من الاستراتيجية إلى الإطلاق في 3 خطوات",
    subtitle: "عملية واضحة وعملية لإدخال الذكاء داخل عملك بسرعة.",
    steps: [
      { icon: "discover", title: "الاستكشاف والاستراتيجية", text: "نحلّل عملياتك ونحدّد الفرصة الأعلى عائداً." },
      { icon: "build", title: "البناء والتكامل", text: "نصمّم ونبني الأدوات المخصّصة ثم نربطها بأنظمتك." },
      { icon: "launch", title: "الإطلاق والتوسّع", text: "نطلق الحل ونقيس النتائج الحقيقية ونطوّره باستمرار." },
    ],
  },
  cases: {
    eyebrow: "النتائج",
    title: "نتائج حقيقية لا مجرّد عروض",
    subtitle: "أنظمة ذكاء اصطناعي فعلية بنيناها وأطلقناها لشركات حقيقية.",
    items: [
      { icon: "support", tag: "الدعم", title: "مكتب دعم ذكي", text: "عالج 70% من التذاكر تلقائياً لشركة برمجيات.", metric: "-62% زمن الاستجابة" },
      { icon: "commerce", tag: "التجارة", title: "مساعد مبيعات", text: "مساعد تسوّق على واتساب يوصي ويُغلق الصفقات.", metric: "+31% تحويلات" },
      { icon: "ops", tag: "العمليات", title: "أتمتة المستندات", text: "يستخرج ويوجّه البيانات من آلاف الفواتير تلقائياً.", metric: "12 ساعة/أسبوع موفّرة" },
    ],
    cardCta: "احصل على الدليل",
  },
  tech: {
    eyebrow: "أدواتنا",
    title: "مبنيّ بالأدوات التي تثق بها أصلاً",
    subtitle: "نعمل يداً بيد مع المنصّات والنماذج التي تناسب عملك.",
    tools: TOOLS,
  },
  testimonials: {
    eyebrow: "آراء العملاء",
    title: "موثوق من الفرق التي تُنجز",
    subtitle: "آلاف الساعات الموفّرة لشركات بمختلف أحجامها.",
    items: [
      { quote: "بنوا وكيل الدعم خلال أسبوعين، وأصبح يعالج معظم الطلبات الواردة — وأخيراً يركّز فريقنا على المهم.", name: "سارة م.", role: "مديرة العمليات، شركة برمجيات" },
      { quote: "الأتمتة وحدها تغطّي تكلفتها كل شهر. عملية واضحة ونتائج حقيقية بلا مبالغة.", name: "عمر ك.", role: "مدير العمليات" },
      { quote: "أفضل شريك ذكاء اصطناعي تعاملنا معه. فهموا عملنا قبل كتابة سطر واحد من الكود.", name: "لينا ح.", role: "مؤسِّسة، تجزئة" },
      { quote: "مساعد واتساب رفع التحويلات في الشهر الأول. سلس وسريع وموثوق.", name: "يوسف أ.", role: "مدير النمو" },
    ],
  },
  faq: {
    eyebrow: "الأسئلة",
    title: "إجابات لأسئلتك",
    subtitle: "كل ما تحتاج معرفته قبل أن نبدأ.",
    items: [
      { q: "هل تبيعون اشتراكات أو منتج SaaS؟", a: "لا. نبني أدوات ووكلاء ذكاء اصطناعي مخصّصة تملكها أنت. نجلس معك، نضع الاستراتيجية، ونبني الأنظمة التي يحتاجها عملك فعلاً." },
      { q: "كم يستغرق الأمر؟", a: "معظم الإصدارات الأولى تكون جاهزة للعمل خلال أسبوعين. نبدأ بحالة الاستخدام الأعلى عائداً لترى القيمة بسرعة." },
      { q: "ماذا تبنون بالضبط؟", a: "وكلاء ذكاء، مساعدين أذكياء، أتمتة لسير العمل، أنظمة معرفة/RAG، وتكاملات مع أدواتك الحالية (CRM، واتساب، Slack وغيرها)." },
      { q: "هل نملك ما تبنونه؟", a: "نعم. الأدوات والوكلاء والتكاملات ملك لك — مبنية داخل حساباتك وبنيتك التحتية مع تسليم واضح." },
      { q: "ما الأدوات والنماذج التي تستخدمونها؟", a: "نعمل يداً بيد مع GoHighLevel وn8n وMake وOpenAI وClaude وClaude Code — نختار ما يناسب عملك." },
    ],
  },
  stats: {
    title: "موثوق من شركات تتحرّك بسرعة",
    subtitle: "نهتمّ بالنتائج قبل كل شيء — هكذا يبدو العمل معنا.",
    items: [
      { value: "98%", label: "احتفاظ بالعملاء" },
      { value: "4.9", label: "متوسط التقييم" },
      { value: "+40", label: "نظام ذكاء فعّال" },
      { value: "3x", label: "أسرع في العمليات" },
    ],
  },
  finalCta: {
    badge: "مجاني 100% — بلا التزامات",
    title: "احصل على دليل الذكاء الاصطناعي المجاني للشركات",
    subtitle: "نفس الإطار الذي نستخدمه لاكتشاف وبناء وإطلاق ذكاء عالي العائد. حمّله الآن.",
    cta: "حمّل الدليل مجاناً",
  },
  footer: {
    tagline: "نُصمّم ونبني الذكاء الاصطناعي داخل عملك — أنظمة حقيقية ونتائج حقيقية تملكها أنت.",
    columns: [
      { title: "الشركة", links: [{ label: "الخدمات", href: "#services" }, { label: "كيف نعمل", href: "#how" }, { label: "نتائج", href: "#cases" }, { label: "الأسئلة", href: "#faq" }] },
      { title: "الخدمات", links: [{ label: "وكلاء ذكاء", href: "#services" }, { label: "مساعدون", href: "#services" }, { label: "أتمتة", href: "#services" }, { label: "تكاملات", href: "#services" }] },
      { title: "مصادر", links: [{ label: "الدليل المجاني", href: "#" }, { label: "الأسئلة", href: "#faq" }, { label: "الخصوصية", href: "#" }] },
    ],
    rights: "جميع الحقوق محفوظة.",
  },
  modal: {
    title: "احصل على دليل الذكاء المجاني",
    subtitle: "أخبرنا أين نرسله وحمّله فوراً.",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "مثال: سارة أحمد",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "you@company.com",
    companyLabel: "رابط موقع الشركة أو حساب التواصل",
    companyPlaceholder: "https://yourcompany.com",
    submit: "حمّل الدليل",
    submitting: "نجهّز ملفك…",
    successTitle: "تم بنجاح",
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
