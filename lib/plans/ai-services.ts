// ============================================================
// Plan 03 — خمس خدمات AI تنباع بدل "AI Automation"
// The roadmap behind the "اكتب «خدمات»" video CTA.
// Arabic is the primary voice here; English mirrors it.
// ============================================================

import type { Plan } from "./types";

const COMMUNITY_URL = "https://www.skool.com/ai-business-academy/about";

// Shared field labels — every service section renders the same 11 slots.
const LABELS_AR = {
  sellAs: "بيعها هيك",
  buyers: "مين بيشتريها",
  problem: "المشكلة بلغة العميل",
  stats: "الأرقام اللي بتثبتها",
  build: "شو بتبني فعلياً",
  pitch: "الكلام بالضبط",
  discovery: "أسئلة الاكتشاف",
  pricing: "كيف تسعّرها",
  kpi: "الرقم اللي بترفعه",
  objection: "الاعتراض",
  answer: "الرد",
} as const;

const LABELS_EN = {
  sellAs: "Sell it as",
  buyers: "Who buys it",
  problem: "The problem in their words",
  stats: "The numbers that prove it",
  build: "What you actually build",
  pitch: "The exact pitch",
  discovery: "Discovery questions",
  pricing: "How to price it",
  kpi: "The KPI you report",
  objection: "The objection",
  answer: "The answer",
} as const;

// The 8 Academy bullets and the fit filter are the same across every plan.
const ACADEMY_AR = {
  bullets: [
    "خريطة تنفيذ واضحة لمدة 90 يوم",
    "اختيار النيتش وبناء العرض وتسعير الخدمة",
    "مسار تقني: Claude Code أو AI Automation",
    "مشاريع وديموهات حقيقية جاهزة للبيع",
    "سكربتات للتواصل والمتابعة ومكالمات البيع",
    "العقود والدفع واستقبال العميل والتسليم",
    "مكالمة تنفيذ جماعية كل أسبوع",
    "دعم مباشر داخل المجتمع",
  ],
  fit: {
    goodLabel: "مناسب لك إذا",
    good: "كنت مبتدئ، جاد، ومستعد تطبّق.",
    badLabel: "مش مناسب لك إذا",
    bad: "بدك ربح سريع بدون شغل، أو ما عندك وقت ثابت للتنفيذ.",
  },
};

const ACADEMY_EN = {
  bullets: [
    "A clear 90-day execution roadmap",
    "Niche selection, offer building and pricing",
    "Technical track: Claude Code or AI Automation",
    "Real projects and demos ready to sell",
    "Scripts for outreach, follow-up and sales calls",
    "Contracts, payment, onboarding and delivery",
    "A group execution call every week",
    "Direct support inside the community",
  ],
  fit: {
    goodLabel: "Right for you if",
    good: "you're a beginner, serious, and ready to actually execute.",
    badLabel: "Not for you if",
    bad: "you want fast money without work, or have no steady time to execute.",
  },
};

const ar: Plan["ar"] = {
  metaTitle: "5 خدمات AI تقدر تبيعها بدل «AI Automation»",
  metaDescription:
    "لكل خدمة: مين بيشتريها، شو المشكلة اللي بتحلها، الأرقام اللي بتثبتها، شو بتبني فعلياً، والكلام بالضبط اللي بتحكيه للعميل — زائد حاسبة ROI تعبّيها بالمكالمة.",
  eyebrow: "الخطة — 03",
  titlePre: "لو بلشت AI Agency اليوم من الصفر —",
  titleMark: "مستحيل",
  titlePost: "أبيع AI Automation.",
  subtitle:
    "محدا بيشتري «أتمتة». أصحاب الأعمال بيشتروا نتيجة عندهم رقم إلها أصلاً. هدول خمس خدمات تقدر تبيعها بكرا — مع الأرقام اللي بتثبت المشكلة، والكلام بالضبط اللي بتحكيه، والاعتراض اللي رح يجيك وكيف ترد عليه.",
  meta: ["5 خدمات", "قراءة 15 دقيقة", "أرقام ومصادر", "مجاني بالكامل"],
  navCta: "المجتمع",
  teaser: {
    text: "الخدمات الخمسة هاي مجانية بالكامل — خذها وابدأ فيها اليوم. وإذا بدك تختار وحدة منها، تبنيها، وتوصل فيها لأول عميل مدفوع خطوة بخطوة، هذا اللي عاملينه جوّا AI Business Academy.",
    points: ["خطة 90 يوم لأول عميل", "مكالمة تنفيذ أسبوعية", "قوالب وسكربتات جاهزة"],
    button: "شوف المجتمع",
  },
  footerCta: "شوف AI Business Academy",
  sections: [
    {
      kind: "template",
      num: "01",
      icon: "spark",
      title: "القاعدة الوحيدة قبل الخمس خدمات",
      intro:
        "محدا بيشتري «AI Automation». أصحاب الأعمال بيشتروا نتيجة عندهم رقم إلها أصلاً. وملاحظة على كل الأرقام اللي جاية بهالملف: معظمها من دراسات أمريكية وعالمية — استخدمها عشان تأطّر المشكلة وتبني ثقة، مش عشان توعد فيها. أقوى رقم بأي مكالمة بيع بيضل رقم العميل نفسه، وعشان هيك كل خدمة تحت إجت معها أسئلة الاكتشاف اللي بتطلّعه منه.",
      templateLabel: "صيغة التسمية",
      template:
        "أي [Trigger] → النظام [بيعمل خطوة 1]، [بيعمل خطوة 2] → وصاحب العمل بيطلع معه [نتيجة بيقيسها أصلاً].",
      wrong: {
        label: "مثال غلط",
        text: "بعملّك AI Automation للـleads تبعتك.",
        why: "هاي بتحطك بنقاش تقني حول الأدوات — نقاش ما بتربحه، ودايماً بينتهي بمقارنة سعر.",
      },
      right: {
        label: "مثال صح",
        text: "أي شخص بيتواصل معك بيوصله رد بأقل من دقيقة، بينفرز، وبينزل على تقويمك كموعد مؤكد.",
        why: "نفس البناء بالضبط من ورا. بس هاي بتحطك بمحادثة عن الفلوس، مش عن الأدوات.",
      },
      contrast: [
        { label: "بعت أدوات", text: "بتصير مورّد تقني بينقارن بالسعر." },
        { label: "بعت نتيجة", text: "بتصير حل لمشكلة إلها رقم." },
      ],
      closing:
        "إذا الـOffer تبعك ما بينتهي برقم صاحب العمل بيتابعه أصلاً — مواعيد، عروض أسعار، غياب، تذاكر، صفقات مقفولة — فإنت لسا عم تبيع Automation.",
    },

    {
      kind: "service",
      num: "02",
      icon: "chat",
      title: "الخدمة 1 — من استفسار لموعد",
      labels: LABELS_AR,
      sellAs:
        "أي شخص بيتواصل معكم بيوصله رد بأقل من دقيقة، بينسأل الأسئلة الصح، والجادين منهم بينحجزلهم مواعيد على تقويمكم.",
      buyers:
        "عيادات أسنان وطب عام، مراكز جلدية وتجميل، عيادات تخصصية، مكاتب عقارات، مدارس سواقة ولغات، صالات رياضية ومدربين شخصيين، مكاتب محاماة، مدارس وحضانات خاصة، مكاتب سياحة وسفر.",
      buyersRule: "القاعدة: أي حدا بيصرف على إعلانات ومنتجه عبارة عن موعد.",
      problem:
        "بنصرف على إعلانات والـleads بتيجي، بس لما حدا يرجعلهم يكونوا راحوا لعيادة ثانية.",
      stats: [
        {
          value: "21x",
          text: "لو رديت خلال 5 دقايق بدل 30، بتصير 21 ضعف أقرب إنك تأهّل الشخص — و100 ضعف أقرب إنك توصله أصلاً. (دراسة MIT/InsideSales — أكثر من 15,000 lead و100,000 محاولة اتصال)",
        },
        {
          value: "42 ساعة",
          text: "متوسط زمن أول رد عند 2,241 شركة أمريكية بتدقيق Harvard Business Review — و23% منهم ما ردوا أبداً.",
        },
        {
          value: "78%",
          text: "من العملاء بيشتروا من أول شركة بترد عليهم. مش الأرخص ولا الأحسن — الأسرع.",
        },
        {
          value: "23%",
          text: "بس من 939 شركة B2B بترد خلال 5 دقايق، بينما 42% بياخدوا أكثر من 24 ساعة.",
        },
      ],
      statsNote:
        "انتبه للنسبة الصح: رقم الـ21x والـ100x من دراسة MIT/InsideSales، مش Harvard. معظم الناس على الإنترنت بتخلط بينهم — ولما تصححها بمكالمة بيع، بتبيّن كشخص بيقرأ الأبحاث فعلاً.",
      build: [
        "ربط WhatsApp Business API وInstagram DM ونماذج الموقع وإعلانات فيسبوك كلها بصندوق وارد واحد",
        "رد AI محمّل بمعلومات المكان الحقيقية: الخدمات، الأسعار أو نطاقاتها، الدوام، الموقع، الأطباء، شركات التأمين المقبولة",
        "سلسلة تأهيل من 3–5 أسئلة: شو بدك، إمتى، الميزانية أو التأمين، الموقع",
        "ربط بالتقويم بيعرض مواعيد متاحة فعلياً وبيأكد الحجز",
        "سجل بالـCRM بينعمل تلقائياً ومعه المحادثة كاملة",
        "قواعد تصعيد: أي إشي طبي أو غاضب أو خارج النطاق بيروح لإنسان فوراً مع كل السياق",
        "تقرير يومي/أسبوعي لصاحب العمل: كم استفسار إجا، انرد عليه بكم ثانية، كم تأهّل، كم انحجز",
      ],
      pitch:
        "هلأ، قديش بياخد وقت لحد ما حدا بيبعتلكم رسالة الساعة 9 بالليل يوصله رد؟\n\nالأبحاث بتحكي إنك لو رديت خلال خمس دقايق بدل ثلاثين، بتصير 21 ضعف أقرب إنك تأهّل هالشخص.\n\nاللي ببنيه أنا نظام بيرد على كل استفسار بأقل من دقيقة، بيسأل نفس الأسئلة اللي بتسألها موظفة الاستقبال، وبيحط الجادين مباشرة على تقويمكم. فريقكم بيبطّل يركض ورا الناس وبيصير بس يأكّد المواعيد.",
      discovery: [
        "كم استفسار بيجيكم بالشهر من كل القنوات؟",
        "مين بيرد عليهم، وشو كمان بيعمل هالشخص بنفس الوقت؟",
        "شو بيصير للرسالة اللي بتيجي بعد الدوام أو بالعطلة؟",
        "من كل 100 استفسار، كم بيتحوّل لموعد محجوز فعلاً؟",
        "قديش بيساوي المريض أو العميل الجديد عندكم على مدى سنة؟",
      ],
      pricing:
        "رسوم تأسيس + اشتراك شهري. سعّر التأسيس مقابل قيمة عميلين أو ثلاثة مستردين، مش مقابل ساعاتك. إذا المريض الجديد بيساوي 400 دينار، استرداد أربعة بالشهر بيخلي أي سعر معقول بديهي.",
      kpi: "وسيط زمن أول رد قبل وبعد، نسبة تحوّل الاستفسار لموعد، والرقم اللي ما بيتوقعوه: عدد المواعيد اللي انلقطت برا أوقات الدوام. هذا إيراد جديد صافي وبيبيع التجديد لحاله.",
      objection: {
        q: "ما بدي روبوت يحكي مع مرضاي.",
        a: "ما بيحكي. بيتعامل مع أول ثلاث رسائل — ترحيب، كم سؤال، وعرض موعد. وأول ما حدا يسأل إشي طبي، بيسلّم المحادثة لفريقكم وكل المعلومات مجموعة. وإحنا بنقيس كم مرة بيصعّد، وإذا كان بيصعّد كثير، أنا بصلّحه.",
      },
    },

    {
      kind: "service",
      num: "03",
      icon: "calendar",
      title: "الخدمة 2 — نظام الحضور",
      labels: LABELS_AR,
      sellAs: "تقويمكم أصلاً مليان. شغلتي إني أخلي الكراسي ما تضل فاضية.",
      buyers:
        "عيادات أسنان وطب، علاج طبيعي، صالونات وباربر شوب، مراكز تجميل وليزر، مراكز تعليمية، عيادات بيطرية، فنيين خدمات منزلية، وأي حدا بيشتغل بنظام الاستشارات.",
      buyersRule:
        "هاي البيعة الثانية لأي عميل اشترى الخدمة 1 — وغالباً بيعة أولى أسهل، لأن الوجع باين على جدولهم كل يوم.",
      problem:
        "حجزنا أربعين موعد هالأسبوع وتمانة ما إجوا. لا حدا اتصل ولا حدا ألغى. هذا يوم كامل من وقت الدكتور راح.",
      stats: [
        {
          value: "20–30%",
          text: "متوسط نسبة الغياب بالعيادات الخارجية بأمريكا. وبتختلف حسب التخصص: 5–8% بالطب العام، حوالي 15% بالأسنان، 18% بالنسائية، ولحد 30–50% بالصحة النفسية.",
        },
        {
          value: "$150–300",
          text: "خسارة مباشرة لكل موعد ضايع — غير الكرسي اللي كان ممكن يروح لحدا على قائمة الانتظار.",
        },
        {
          value: "20–38%",
          text: "قد ما بتنزل نسبة الغياب برسائل التذكير لحالها، حسب دراسات متعددة منها مراجعات Cochrane. ومع نموذج تحضير قبل الزيارة بتوصل 25–40%.",
        },
        {
          value: "38% ← 23%",
          text: "عيادة أطفال أمريكية موثّقة نزلت من 38.1% لـ23.5% بعد ما ضافت تذكير تلقائي. وأي نسبة فوق 15% بتستاهل إنك تشتغل عليها.",
        },
      ],
      statsNote: "الـSMS بيغلب الإيميل هون لسبب ممل: نسبة الفتح فوق 95%.",
      callout: {
        label: "الحسبة اللي بتقفل الصفقة",
        text: "اعملها على ورقة قدامه: عدد المواعيد باليوم × نسبة الغياب × متوسط دخل الزيارة × أيام الشغل بالسنة = تكلفة المشكلة بالسنة. وبعدين: «إذا نزّلتها الثلث، هذا [رقم]. وأجرتي [رقم أصغر].»",
      },
      build: [
        "سلسلة تذكير بثلاث لمسات: قبل 72 ساعة (تأكيد)، قبل 24 ساعة (التفاصيل والموقع)، قبل ساعتين (تذكير أخير)",
        "ردود باتجاهين — المريض بيأكد أو بيلغي أو بيأجّل برد رسالة، والنظام بيفهم الرد وبيحدّث التقويم",
        "تأجيل بضغطة وحدة، وهذا بيشيل أكبر عذر للغياب الصامت: «العيادة كانت مسكّرة لما تذكرت»",
        "محرك قائمة انتظار: لما حدا يلغي، الموعد بينعرض فوراً على اللي بالقائمة بالترتيب لحد ما حدا ياخده",
        "اختياري: رابط عربون بسيط وقت الحجز — بيغيّر السلوك أكثر من أي رسالة",
        "تقرير أسبوعي: مواعيد محجوزة، مؤكدة، ملغية بإشعار، غياب، ومواعيد انملت من جديد",
      ],
      pitch:
        "كم موعد بتحجزوا باليوم، وتقريباً كم واحد ما بيجي؟\n\nطيب — يعني بـ[X] باليوم ونسبة غياب [Y]%، هذا تقريباً [Z] كرسي فاضي بالشهر.\n\nالدراسات بتحكي إن سلاسل التذكير مع تأكيد باتجاهين بتنزّل الغياب من 20 لـ38%. أنا مش رح أعبّي تقويمكم — إنتوا أصلاً بتعبّوه. أنا رح أتأكد إن اللي حجزتولهم بيجوا فعلاً، ولما حدا يلغي، الكرسي بينعرض على اللي بعده تلقائياً بدل ما يضل فاضي.",
      discovery: [
        "كم موعد بتحجزوا باليوم؟",
        "كم واحد بالمتوسط ما بيجي بدون ما يلغي؟",
        "شو متوسط دخل الزيارة الوحدة؟",
        "بتبعتوا تذكير هلأ؟ كيف، ومين بيبعته؟",
        "لما حدا يلغي، شو بيصير بالموعد الفاضي؟",
      ],
      pricing:
        "أسهل خدمة تبيعها على النتيجة، لأن الفرق قبل/بعد بيبان خلال 30 يوم من تقويمهم هم. ابدأ برسوم شهرية ثابتة — اتفاقيات الأداء بتتعقّد لما ما تشوف دفاترهم.",
      kpi: "نسبة الغياب قبل وبعد، وعدد المواعيد الملغية اللي انملت من قائمة الانتظار.",
      objection: {
        q: "مرضانا رح ينزعجوا من كثرة الرسايل.",
        a: "ثلاث رسائل، وكل وحدة فيها طريقة بضغطة وحدة للتأجيل أو الإلغاء — وهاي خدمة إلهم مش إزعاج. وأي حدا برد STOP بينشال نهائياً. المرضى اللي بيشتكوا من التذكير هم غالباً نفس الناس اللي كانوا رح يجوا أصلاً. اللي بينسوا هم اللي بيكلّفوكم فلوس.",
      },
    },

    {
      kind: "service",
      num: "04",
      icon: "knowledge",
      title: "الخدمة 3 — إحياء قاعدة البيانات النايمة",
      labels: LABELS_AR,
      sellAs:
        "إنت دفعت على هدول الـleads مرة. أنا رح أروح أجيبهم لك — بدون ما تصرف ولا دينار على إعلانات جديدة.",
      buyers:
        "مكاتب عقارات، خدمات منزلية (تكييف، طاقة شمسية، تشطيبات، مكافحة حشرات)، وسطاء تأمين، صالات فيها اشتراكات منتهية، عيادات أسنان وتجميل عندها قوائم مرضى قديمة، معارض سيارات ومراكز صيانة، تجار جملة وموردين B2B، مراكز تدريب، وأي وكالة عندها CRM قديم.",
      buyersRule:
        "الشرط الوحيد: ألف جهة اتصال قديمة أو أكثر، بـCRM أو ملف Excel أو حتى بالتلفون.",
      problem:
        "عنا آلاف الأسماء بالنظام من آخر ثلاث سنين. محدا لمسها. إحنا مشغولين نلحق على الـleads الجديدة.",
      stats: [
        {
          value: "5–7x",
          text: "أرخص إنك ترجّع عميل قديم مقارنة بجلب عميل جديد — وبالمجالات اللي دورة البيع فيها طويلة الفرق بيوصل 25 ضعف.",
        },
        {
          value: "20–40%",
          text: "احتمالية إنك تربح مشتري سابق، مقابل 5–20% تقريباً لعميل بارد.",
        },
        {
          value: "2–4x",
          text: "معدل تحويل جهات الاتصال المُحياة مقارنة بالتواصل البارد. والعملاء الحاليين احتمالية شرائهم 60–70% مقابل حوالي 20% للبارد.",
        },
        {
          value: "8–15%",
          text: "نسبة الاستجابة بحملات متعددة القنوات مُدارة صح. الحملة بلمسة وحدة بتعطي 2–5% (إيميل 1–3%، SMS 3–8%).",
        },
      ],
      statsNote:
        "كن صريح مع هالأرقام: جزء منها جاي من شركات بتبيع خدمة الإحياء نفسها — فاعتبر 8–15% سقف متفائل مش وعد. بيع «تكلفة المحادثة المؤهّلة» بدالها؛ هذا الرقم الصادق، وبيغلب الإعلانات المدفوعة بمعظم قواعد البيانات لأن تكلفة المدخل قريبة من الصفر.",
      callout: {
        label: "ليش هذا أحسن باب تدخل منه",
        text: "أقل عرض مخاطرة تقدر تحطه قدام صاحب عمل متشكك: بدون صرف على إعلانات، بدون تغيير بطريقة شغلهم، بدون برنامج جديد يتعلمه فريقهم، ونتيجة خلال شهر. اقفلها، أثبت الرقم، وبعدين بيع الخدمة 1 والخدمة 2 لنفس العميل.",
      },
      build: [
        "تصدير وتنظيف الـCRM: شيل المكرر، احذف الأرقام الميتة، رتّب الصيغ، علّم اللي انسحبوا",
        "تقسيم حسب آخر تواصل، القيمة السابقة، ولوين وصلوا آخر مرة (استفسر / أخذ عرض / اشترى مرة / انسحب)",
        "تقييم بالـAI: مين فعلاً بيستاهل التواصل، بناءً على اللي موجود بسجله",
        "رسائل أولى مخصصة مولّدة من بيانات حقيقية بالسجل — مش رسالة وحدة للكل",
        "تسلسل متعدد القنوات (WhatsApp / SMS / إيميل)، موزّع على أيام، مش كله مرة وحدة",
        "الردود الحية بتروح مباشرة لإنسان، أو بتدخل على مسار الحجز تبع الخدمة 1",
        "لوحة نتائج: تم التواصل، رد، تأهّل، انحجز، انقفل",
      ],
      extraList: {
        label: "خمس أخطاء تجنّبها — واحكيها بصوت عالي، بتبني ثقة",
        items: [
          "رسالة وحدة عامة بتنبعت للقاعدة كلها",
          "البدء بخصم من أول رسالة — بتعلّم الناس يستنوا التخفيضات",
          "تجاهل الفجوة: اعترف إنه صار وقت طويل، لا تتصرّف كإنه ما صار إشي",
          "الإيميل لحاله — بتترك جزء كبير من الإيراد القابل للاسترداد على الطاولة",
          "بدون قياس حسب الشريحة، فما بتعرف أي مجموعة تستاهل تعيدها",
        ],
      },
      pitch:
        "كم جهة اتصال قديمة عندكم بالنظام محدا حكى معها من أكثر من سنة؟\n\nوتقريباً قديش كنتوا تدفعوا عشان تجيبوا الواحد فيهم وقتها؟\n\nيعني إنتوا صارفين [رقم كبير] على ناس هلأ متجاهلينهم. إرجاع حدا بيعرفكم أصلاً بيكلّف خمس لسبع مرات أقل من إنك تلاقي حدا جديد، وهو مرتين لأربع مرات أقرب إنه يشتري.\n\nاعطوني 500 من أقدمهم. برنّلهم تسلسل محترم ومنشوف الرقم سوا خلال 30 يوم.",
      discovery: [
        "كم جهة اتصال عندكم بالنظام؟ وكم منهم ما حكيتوا معهم من أكثر من سنة؟",
        "قديش كنتوا تدفعوا عشان تجيبوا الـlead الواحد؟",
        "شو أقدم شريحة فيهم، ومن أي حملة إجت؟",
        "مين آخر واحد فتح هالقائمة، وإمتى؟",
        "جرّبتوا ترجعولهم قبل؟ شو صار؟",
      ],
      pricing:
        "رسوم تجريبية صغيرة على شريحة من القاعدة (500–1000 جهة اتصال)، وبعدين سعر لكل موعد محجوز أو نسبة من المبيعات المُقفلة على القائمة الكاملة. من الخدمات القليلة اللي التسعير على الأداء فيها آمن فعلاً، لأنك بتتحكم بكل خط الأنبوب.",
      kpi: "تكلفة المحادثة المؤهّلة الواحدة، مقارنة مباشرة بقناتهم المدفوعة الحالية. هاي المقارنة لحالها بتجدد العقد.",
      objection: {
        q: "هدول leads ميتة، إحنا اتصلنا فيهم.",
        a: "اتصلتوا فيهم مرة، من سنة، وغالباً بوقت مش مناسب. هذا مش ميت، هذا ما انلمس. اعطوني أقدم 500 — اللي إنتوا متأكدين إنهم بلا فايدة. إذا ما طلع منهم إشي، بنوقف وإنتوا ما خسرتوا تقريباً إشي.",
      },
    },

    {
      kind: "service",
      num: "05",
      icon: "support",
      title: "الخدمة 4 — خط الدعم الأول",
      labels: LABELS_AR,
      sellAs:
        "فريقكم بيبطّل يرد على نفس العشرين سؤال طول اليوم، وبيتعامل بس مع المحادثات اللي فعلاً بدها إنسان.",
      buyers:
        "متاجر إلكترونية، شركات توصيل ولوجستيات، شركات SaaS وتطبيقات، جامعات ومدارس خاصة (موسم التسجيل)، شركات اتصالات وإنترنت، شركات استضافة، تأمين وسياحة، وأي حدا عنده صندوق وارد للدعم.",
      problem:
        "ثلاث موظفين عندي بيقضوا اليوم كله يردوا على «وين طلبي»، «بتوصلوا لإربد؟»، «شو أوقات الدوام»، و«كيف أرجّع القطعة». وبرضه الزباين بيشتكوا من بطء الردود.",
      stats: [
        {
          value: "$15–25",
          text: "تكلفة تذكرة دعم من المستوى الأول لما إنسان يحلها. ومعيار 2026 لمكاتب الخدمة بيحطها حوالي $22.50 للحادثة المحلولة.",
        },
        {
          value: "50–70%",
          text: "نسبة حل واقعية للـAI لما تنضج العملية. 30–50% ببدايات التطبيق، و70–85% للوكلاء المدمجين بعمق اللي مسموحلهم ينفّذوا إجراءات.",
        },
        {
          value: "41%",
          text: "الوسيط لتحويل تذاكر المستوى الأول عبر برامج المؤسسات، والربع الأعلى قريب من 59%.",
        },
        {
          value: "40–60%",
          text: "انخفاض بتكلفة التذكرة بتطبيقات المؤسسات، مع استرداد التكلفة خلال 6–14 شهر حسب الحجم.",
        },
      ],
      statsNote:
        "Gartner بتتوقع إن الـagentic AI رح يحل لحاله حوالي 80% من مشاكل خدمة العملاء الشائعة بحلول 2029، مقابل نسبة بسيطة جداً سنة 2024.",
      callout: {
        label: "أهم جملة تحكيها بهاي المكالمة",
        text: "الـDeflection مش Resolution. في chatbot بيسجّل 90% «تحويل» وهو فعلياً حل 40% بس — لأن الـdeflection بيحسب المحادثة المهجورة والجواب الغلط الواثق نفس حساب الحل الحقيقي. الزبون بيرجع من قناة ثانية، والتكلفة الحقيقية للمشكلة بتزيد بينما الـdashboard بيبيّن أحلى. لما تحكي هالجملة بمكالمة بيع، بتفصل حالك فوراً عن كل اللي بيبيعوا chatbots جاهزة، وبتفسّر ليش الـchatbot السابق تبعهم فشل بدون ما تهين اللي عمله.",
      },
      build: [
        "قاعدة معرفة مبنية من سجل تذاكرهم الحقيقي، مش من موقعهم — بتلاقي أعلى 20 سؤال متكرر بالداتا نفسها",
        "ربط حقيقي عشان الـAI يقدر يعمل مش بس يحكي: يشوف الطلب، يتحقق من حالة التوصيل، يبدأ إرجاع، يحدّث عنوان، يعيد ضبط وصول",
        "صلاحيات واضحة: شو مسموحله يعمله لحاله، وشو بده موافقة إنسان",
        "تصعيد مع السياق كامل، فالموظف ما بيطلب من الزبون يعيد كلامه",
        "تقرير فجوات أسبوعي: الأسئلة اللي ما قدر يجاوب عليها هالأسبوع — وهذا التقرير هو السبب اللي بيخليهم يدفعولك كل شهر، لأنه بيحوّل اشتراكك من صيانة لتحسين مستمر",
      ],
      pitch:
        "كم رسالة دعم بيتعامل معها فريقكم بالشهر، وكم نسبة منها هي نفس الخمس أسئلة؟\n\nهون الإشي اللي معظم الناس بتغلط فيه: الـchatbots القديمة كانت «بتحوّل» — بتخلي المحادثة تروح بدون ما تحل إشي، فالزبون بيرجع أعصب من قناة ثانية.\n\nاللي ببنيه أنا بيروح يشوف الطلب فعلاً وبيعمل الإشي. وأنا ما برفعلكم تقرير deflection. برفعلكم كم مشكلة انحلّت فعلاً، وكم واحد اضطر يرجع مرة ثانية.",
      discovery: [
        "كم رسالة دعم بتيجيكم بالشهر؟",
        "كم نسبة منها هي نفس الأسئلة المتكررة؟",
        "كم موظف بيشتغل على الدعم، وقديش من وقتهم بيروح عليه؟",
        "شو أنظمتكم اللي لازم النظام يشوفها (طلبات، شحن، مخزون)؟",
        "جرّبتوا chatbot قبل؟ شو اللي ما زبط فيه؟",
      ],
      pricing:
        "رسوم تأسيس (شغل الربط حقيقي) زائد اشتراك شهري متناسب مع حجم التذاكر. ولما تزيد ثقتك، اربط جزء من الاشتراك بنسبة الحل الحقيقية.",
      kpi: "نسبة الحل الحقيقية، ونسبة تكرار التواصل (الرقم الصادق)، ورضا العملاء عن المحادثات اللي عالجها الـAI. وتوقّع إن رضا الـAI يكون أقل شوي من البشري — احكيها من البداية عشان ما تصير مفاجأة بالشهر الثاني.",
      objection: {
        q: "جرّبنا chatbot قبل والزباين كرهوه.",
        a: "كرهوه لأنه كان بس بيحكي. ما كان يشوف الطلب. هذا بينربط بنظامكم، فلما حدا يسأل وين شحنته، بيروح يشوفها فعلاً وبيحكيله. وأي إشي ما بيقدر عليه بيروح لفريقكم مع المحادثة كاملة — الزبون ما بيعيد كلامه ولا مرة.",
      },
    },

    {
      kind: "service",
      num: "06",
      icon: "ops",
      title: "الخدمة 5 — عرض السعر خلال 24 ساعة",
      labels: LABELS_AR,
      sellAs:
        "كل طلب سعر بيطلع بعرض احترافي بهوية الشركة ودقيق خلال ساعات — مش الأسبوع الجاي — وبدون ما المهندس يسهر.",
      buyers:
        "مقاولين وشركات تشطيبات، تصميم داخلي وأثاث، مطابع، شركات تنظيم فعاليات وأعراس، شحن ولوجستيات، موردين معدات وصناعة، وسطاء تأمين، شركات دمج أنظمة IT، ووكالات بتكتب عروض.",
      buyersRule:
        "هذا أكثر وجع مهمَل بالـB2B، وتقريباً محدا بيأتمته لأن الكل بيفترض إن التسعير مخصص أكثر من إنه ينلمس.",
      problem:
        "عميل بيطلب عرض سعر يوم الأحد. المهندس بالموقع طول الأسبوع. العرض بيطلع يوم الخميس — إذا تذكرنا. وبهاي اللحظة يكون وقّع مع غيرنا.",
      stats: [
        {
          value: "78%",
          text: "من العملاء بيشتروا من أول واحد بيرد، ودراسات بتحكي إن 35–50% من المبيعات بتروح للمورّد اللي رد أولاً.",
        },
        {
          value: "42 ساعة",
          text: "متوسط أول رد بتدقيق Harvard Business Review لـ2,241 شركة — و23% منهم ما ردوا نهائياً.",
        },
        {
          value: "6x",
          text: "قد ما بتنزل احتمالية التأهيل خلال أول ساعة تأخير بس، حسب بحث MIT/InsideSales.",
        },
      ],
      statsNote:
        "بعروض الأسعار، السرعة مش ميزة إضافية. غالباً هي السبب الكامل لإنه مورّد ربح والثاني خسر — بغض النظر عن السعر أو المواصفات.",
      callout: {
        label: "الجملة اللي بتقتل أكبر اعتراض قبل ما يطلع",
        text: "«الـAI ما بيخترع سعر أبداً. بيقرأ جدول أسعارك إنت وبيعبّي قالبك إنت. ومقدّر التكاليف عندك بيوافق على كل عرض قبل ما يطلع — الفرق إن الموافقة بتاخد دقيقتين بدل ما الكتابة تاخد يومين.» احكيها بدري. التسعير هو آخر إشي بيسلّمه صاحب عمل لآلة، ولما تتطوّع بالضمانة قبل ما يسأل، بتبيّن كشخص عمل هالإشي قبل.",
      },
      build: [
        "استقبال الطلبات من وين ما إجت: واتساب، إيميل، نموذج موقع، تفريغ مكالمة",
        "استخراج المتطلبات الفعلية (الكميات، الأبعاد، المواد، التواريخ، الموقع) بصيغة منظمة",
        "التسعير بينسحب من جدول أسعارهم هم — نفس الملف اللي بيستخدمه مقدّر التكاليف",
        "العرض بينبنى بقالبهم وبهويتهم كـPDF محترم، مع الشروط وتاريخ الصلاحية وجدول الدفع",
        "خطوة موافقة بشرية قبل ما ينبعت أي إشي — النظام بيجهّز بدقيقتين اللي كان بدو يومين، وبيضل إنسان هو اللي بيضغط إرسال",
        "متابعة تلقائية باليوم 2 و5 و10 إذا العميل سكت — هاي لحالها بترجّع صفقات انتُسيت",
        "شاشة خط أنابيب: عروض مبعوتة، قيمتها، المتابعات، المربوحة، المخسورة، وليش",
      ],
      pitch:
        "لما عميل يطلب منكم عرض سعر، قديش بياخد وقت واقعياً لحد ما يطلع؟\n\nوكم واحد منهم بتتوقعوا إنكم بتخسروه بس لأن حدا ثاني رد قبلكم؟\n\nالأبحاث بتحكي إن 78% من المشترين بيروحوا مع أول واحد بيرد، ومتوسط الشركات بياخد 42 ساعة. اللي ببنيه بيحوّل الطلب لعرض جاهز على ورقكم الرسمي خلال أقل من ساعة، بأسعاركم إنتوا، ومقدّر التكاليف عندكم بيوافق قبل الإرسال.\n\nوكمان بيتابع لحاله باليوم التاني والخامس والعاشر — وهون بالضبط بتكون نص الصفقات الضايعة.",
      discovery: [
        "كم طلب عرض سعر بيجيكم بالشهر؟",
        "قديش بياخد وقت واقعياً لحد ما العرض يطلع؟",
        "مين بيكتبه، وشو شغله الأساسي؟",
        "كم نسبة العروض اللي بتتحوّل لصفقة؟",
        "بتتابعوا العرض بعد ما تبعتوه؟ مين وكيف؟",
      ],
      pricing:
        "أعلى خدمة قيمة بالقائمة، وأعلى رسوم تأسيس — شغل جدول الأسعار والقوالب حقيقي. تأسيس زائد اشتراك شهري. وإذا بيتابعوا نسبة الفوز بشكل منضبط، جزء لكل صفقة مربوحة بينباع بسهولة، لأن العلاقة بين سرعة العرض والإيراد المُقفل مباشرة.",
      kpi: "وسيط زمن إخراج العرض قبل وبعد، نسبة تحوّل العرض لصفقة، وعدد الصفقات اللي رجعت بسبب المتابعة التلقائية — هذا الرقم دايماً بيفاجئهم.",
      objection: {
        q: "تسعيرنا معقد أكثر من إنه ينأتمت.",
        a: "عادة بيكون هيك بحوالي 30% من الشغلات. بس 70% من اللي بتسعّروه بيشبه إشي سعّرتوه قبل. بنأتمت الـ70%، والحالات الغريبة بتروح مباشرة لمقدّر التكاليف مع كل المعلومات مجموعة. إنتوا مش رح تفقدوا السيطرة على التسعير — رح تسترجعوا سهراتكم بالشغلات الروتينية.",
      },
    },

    {
      kind: "days",
      num: "07",
      icon: "discover",
      title: "أسئلة الاكتشاف الخمسة",
      intro:
        "أي خدمة من الخمسة بتبيعها، هاي الخمس أسئلة بتطلّعلك الرقم اللي بتحتاجه. علّم على كل سؤال لما تسأله بالمكالمة.",
      days: [
        {
          day: "سؤال 1",
          task: "الحجم — كم مرة بتصير هاي بالشهر؟ (استفسارات، مواعيد، تذاكر، عروض، جهات اتصال قديمة)",
        },
        {
          day: "سؤال 2",
          task: "التسريب — كم نسبة اللي بتضيع؟ (ما انرد عليها، ما إجت، ما انحلّت، ما انسعّرت)",
        },
        { day: "سؤال 3", task: "القيمة — قديش بتساوي وحدة منها لما تمشي صح؟" },
        {
          day: "سؤال 4",
          task: "المسؤول — مين بيتعامل معها اليوم، وشو اللي مش عم يعمله وهو مشغول فيها؟",
        },
        { day: "سؤال 5", task: "المحاولة — جرّبتوا تحلوها قبل؟ شو صار؟" },
      ],
      progressLabel: "سؤال",
      closing:
        "السؤال الخامس هو الأهم. محاولتهم الفاشلة بتحكيلك بالضبط أي اعتراض لازم ترد عليه قبل ما يطرحوه.",
    },

    {
      kind: "framework",
      num: "08",
      icon: "commerce",
      title: "كيف تسعّر أي وحدة منهم",
      intro:
        "نفس الهيكل بيشتغل مع الخدمات الخمسة. الفرق بس بالأرقام.",
      rule: {
        label: "لا تسعّر بالساعة أبداً",
        text: "الـAI خلّى التنفيذ سريع، وهذا كسر العلاقة بين الوقت المصروف والقيمة المسلّمة. إذا بتحاسب بالساعة، كفاءتك بتتحوّل لخصم للعميل.",
      },
      flow: ["Setup", "Retainer", "Performance"],
      exampleLabel: "الهيكل اللي بيشتغل",
      example:
        "رسوم التأسيس بتغطي البناء والربط والاختبار — قدّرها بقيمة عدد صغير من النتائج المستردة (2–4 عملاء، أو شهر واحد من التسريب اللي بتسدّه). الاشتراك الشهري بيغطي الاستضافة وتكاليف الرسائل والـAPI والمراقبة والتحسين الشهري، وهذا الجزء اللي بيخلي شغلك يعيش. والجزء المرتبط بالأداء بس لما تتحكم بكل خط الأنبوب وتقدر تشوف النتيجة — إحياء قاعدة البيانات أأمن مكان له، وأي إشي بيحتاج فريق مبيعاتهم يقفله هو الأخطر. وانتبه لتكاليفك إنت: استهلاك الـAI تكلفة متغيرة مش ثابتة، والـtokens بتزيد مع الحجم — احسبها بالاشتراك أو بتصير بتدفع عشان تخدم أحسن عميل عندك. وآخر إشي: حوّلها لمنتج. عرض واحد بنطاق ثابت وسعر ثابت، بتبيعه مرة ورا مرة لنفس نوع الشركات، بيغلب خمس بناءات مخصصة لخمس مجالات. التضييق بيحسّ إنه ترك فلوس على الطاولة — مش صحيح، هو رافعة.",
    },

    {
      kind: "roi",
      num: "09",
      icon: "analytics",
      title: "حاسبة الـROI اللي بتحطها قدام العميل",
      intro:
        "عبّيها بالمكالمة، قدامه، ويا ريت بخطّ إيده هو. لما الرقم يطلع من عنده بيصير رقمه، مش رقمك.",
      fields: {
        volume: "الحجم بالشهر (استفسارات، مواعيد، تذاكر، عروض)",
        lossPct: "نسبة الضايع اليوم",
        value: "قيمة الوحدة الواحدة",
        improvePct: "التحسّن الواقعي المتوقع",
        fee: "أجرتي بالسنة",
      },
      results: {
        lostPerMonth: "عدد الضايع بالشهر",
        costMonth: "تكلفة المشكلة / شهر",
        costYear: "تكلفة المشكلة / سنة",
        recovered: "القيمة المستردة / سنة",
        ret: "العائد",
      },
      currency: "د.أ",
      emptyHint: "عبّي الخمس خانات عشان يطلعلك العائد.",
      verdicts: [
        { min: 5, label: "رقم قوي — امشي بالصفقة بثقة.", tone: "good" },
        { min: 3, label: "مقبول — فوق ثلاث أضعاف بينباع.", tone: "mid" },
        {
          min: 0,
          label: "أقل من ثلاث أضعاف: إما العميل صغير أو اخترتله الخدمة الغلط.",
          tone: "bad",
        },
      ],
      note: "إذا العائد على الورق مش ثلاث لخمس أضعاف على الأقل، امشي واحفظ سمعتك.",
    },

    {
      kind: "points",
      num: "10",
      icon: "close",
      title: "خمس أخطاء بتقتل أي AI agency جديدة",
      points: [
        {
          title: "البيع للكل",
          text: "ثلاث عملاء بثلاث مجالات يعني ثلاث بناءات مخصصة وصفر رافعة. اختار مجال واحد، اتعلّم لغته، والبيعة الثانية بتصير أسهل بعشر مرات.",
        },
        {
          title: "تسليم تقنية بدل نتيجة",
          text: "إذا سألك العميل «كم موعد جابلي هذا؟» وما كان عندك جواب، إنت سلّمت demo مش خدمة.",
        },
        {
          title: "البدء بالأدوات",
          text: "أول ما تحكي «n8n» أو «webhook» أو «vector database»، بتكون حوّلت محادثة عن البيزنس لتقييم تقني ما بتربحه.",
        },
        {
          title: "بدون قياس",
          text: "إذا ما سجّلت رقم «قبل» بأول أسبوع، ما بيكون عندك إثبات بالشهر الثالث — ولا دراسة حالة للعميل رقم اتنين.",
        },
        {
          title: "التسعير بالساعة",
          text: "قضيت سنتين تتعلم تعمل بيوم اللي كان بدو أسبوع. لا تعطي هالمكسب للعميل ببلاش.",
        },
      ],
      closing:
        "اختار خدمة وحدة. اختار مجال تقدر تسمّي فيه خمس شركات. اتعلّم أرقام هالمجال لدرجة إنك تحكيها من راسك. وبعدين روح اعمل محادثة ما تحكي فيها كلمة «أتمتة» ولا مرة.",
    },

    {
      kind: "cta",
      num: "11",
      icon: "users",
      title: "وبعدين؟ — AI Business Academy",
      body: "هلأ صار معك خمس خدمات تقدر تبيعها بكرا، ولكل وحدة الأرقام والكلام والاعتراضات. الناقص هو التنفيذ: تختار وحدة، تبنيها، وتوصل فيها لأول عميل مدفوع. هذا بالضبط اللي عاملينه جوّا AI Business Academy — برنامج تطبيقي بيمشّيك خطوة بخطوة بنفس الأنظمة والقوالب اللي بستخدمها فعلياً داخل وكالتي.",
      bullets: ACADEMY_AR.bullets,
      fit: ACADEMY_AR.fit,
      button: "ادخل AI Business Academy",
      note: "أول خطوة: اختار خدمة وحدة وابدأ خطة الـ90 يوم.",
    },
  ],
};

const en: Plan["en"] = {
  metaTitle: "5 AI Services You Can Sell Instead of “AI Automation”",
  metaDescription:
    "Each one with: who buys it, the problem it solves, the numbers that prove it, what you actually build, and the exact words to say to the client — plus an ROI calculator you fill in on the call.",
  eyebrow: "Plan — 03",
  titlePre: "If I started an AI agency from zero today —",
  titleMark: "no way",
  titlePost: "would I sell AI automation.",
  subtitle:
    "Nobody buys “automation.” Business owners buy a result they already have a number for. Here are five services you can sell tomorrow — with the numbers that prove the problem, the exact words to say, and the objection you'll get and how to answer it.",
  meta: ["5 services", "15 min read", "Numbers and sources", "Completely free"],
  navCta: "Community",
  teaser: {
    text: "These five services are completely free — take them and start today. If you want to pick one, build it, and get to your first paying client step by step, that's what we do inside AI Business Academy.",
    points: ["90-day plan to your first client", "Weekly execution call", "Ready templates and scripts"],
    button: "See the community",
  },
  footerCta: "See AI Business Academy",
  sections: [
    {
      kind: "template",
      num: "01",
      icon: "spark",
      title: "The One Rule Before the 5 Services",
      intro:
        "Nobody buys “AI automation.” Business owners buy a result they already have a number for. A note on every figure in this guide: most come from US and global studies — use them to frame the problem and build authority, not as promises. The strongest number in any pitch is always the client's own, which is why every service below comes with the discovery questions that get it out of them.",
      templateLabel: "The naming formula",
      template:
        "Any [trigger] → the system [does step 1], [does step 2] → and the owner gets [business outcome they already measure].",
      wrong: {
        label: "Wrong",
        text: "I'll build you an AI automation for your leads.",
        why: "This puts you in a technical debate about tools — one you can't win, and one that always ends in a price comparison.",
      },
      right: {
        label: "Right",
        text: "Anyone who contacts you gets an answer in under a minute, gets qualified, and lands on your calendar as a confirmed appointment.",
        why: "Exactly the same build underneath. But this puts you in a business conversation about money, not about tools.",
      },
      contrast: [
        { label: "Sell tools", text: "You become a technical vendor compared on price." },
        { label: "Sell outcomes", text: "You become the fix for a problem that has a number." },
      ],
      closing:
        "If your offer doesn't end in a number the owner already tracks — appointments, quotes, no-shows, tickets, closed deals — you're still selling automation.",
    },

    {
      kind: "service",
      num: "02",
      icon: "chat",
      title: "Service 1 — The Inquiry-to-Appointment System",
      labels: LABELS_EN,
      sellAs:
        "Every person who contacts you gets an answer in under a minute, gets asked the right questions, and the serious ones end up as booked appointments on your calendar.",
      buyers:
        "Dental and medical clinics, dermatology and aesthetic centers, IVF and specialty clinics, real estate offices, driving and language schools, gyms and personal trainers, law firms, private schools and nurseries, tourism and travel agencies.",
      buyersRule: "Rule of thumb: anyone who spends money on ads and whose product is an appointment.",
      problem:
        "We spend on ads and the leads come in, but by the time someone gets back to them they've already gone to another clinic.",
      stats: [
        {
          value: "21x",
          text: "Contacting a lead at 5 minutes instead of 30 makes you 21x more likely to qualify them — and 100x more likely to reach them at all. (MIT/InsideSales study — 15,000+ leads, 100,000+ call attempts)",
        },
        {
          value: "42 hrs",
          text: "Average first response time across 2,241 US companies audited by Harvard Business Review — and 23% never responded at all.",
        },
        {
          value: "78%",
          text: "of customers buy from the company that responds first. Not the cheapest, not the best. The first.",
        },
        {
          value: "23%",
          text: "of 939 B2B companies respond within 5 minutes, while 42% take more than 24 hours.",
        },
      ],
      statsNote:
        "Note the correct attribution: the 100x/21x numbers are MIT/InsideSales, not Harvard. Most people online get this wrong. Getting it right in a sales call makes you sound like someone who reads the research.",
      build: [
        "WhatsApp Business API, Instagram DM, web form and Facebook lead forms all feeding one inbox",
        "An AI responder loaded with the business's real information — services, prices or ranges, hours, location, doctors, insurance accepted",
        "A qualification sequence of 3–5 questions (what do you need, when, budget or insurance, location)",
        "Calendar integration that offers real available slots and confirms the booking",
        "A CRM record created automatically with the full conversation attached",
        "Escalation rules: anything medical, angry, or out of scope goes to a human immediately with full context",
        "A daily/weekly report to the owner: inquiries in, answered in X seconds, qualified, booked",
      ],
      pitch:
        "Right now, how long does it take before someone who messages you at 9pm gets a reply?\n\nThe research says if you answer in five minutes instead of thirty, you're twenty-one times more likely to qualify that person.\n\nWhat I build is a system that answers every inquiry in under a minute, asks the same questions your receptionist would ask, and puts the serious ones straight onto your calendar. Your team stops chasing and starts confirming.",
      discovery: [
        "How many inquiries do you get a month across all channels?",
        "Who answers them, and what else is that person doing at the same time?",
        "What happens to a message that arrives after closing, or on a weekend?",
        "Out of 100 inquiries, how many turn into an actual booked appointment?",
        "What's one new patient or client worth to you over a year?",
      ],
      pricing:
        "Setup fee + monthly retainer. Price the setup against the value of two or three recovered clients, not against your hours. If one new patient is worth 400 JOD, recovering four a month makes any reasonable price obvious.",
      kpi: "Median first-response time (before vs after), inquiry-to-booked rate, and the one they never expect: number of appointments captured outside working hours. That last number is pure new revenue and it sells the renewal by itself.",
      objection: {
        q: "I don't want a robot talking to my patients.",
        a: "It doesn't. It handles the first three messages — greeting, a few questions, and offering a time. The moment anyone asks something clinical, it hands the conversation to your team with everything already collected. We measure how often it escalates, and if it's escalating too much, I fix it.",
      },
    },

    {
      kind: "service",
      num: "03",
      icon: "calendar",
      title: "Service 2 — The Show-Up System",
      labels: LABELS_EN,
      sellAs: "Your calendar is already full. I make sure the chairs don't stay empty.",
      buyers:
        "Dental clinics, medical clinics, physiotherapy, salons and barbershops, aesthetic and laser centers, tutoring centers, veterinary clinics, home-service technicians, anyone running consultations.",
      buyersRule:
        "This is the second sale to a Service 1 client — and often an easier first sale, because the pain is visible on their schedule every single day.",
      problem:
        "We booked forty appointments this week and eight people just didn't show up. Nobody called, nobody cancelled. That's a full day of the doctor's time gone.",
      stats: [
        {
          value: "20–30%",
          text: "Average outpatient no-show rate in the US. It varies by setting: 5–8% in primary care, around 15% in dentistry, close to 18% in OB-GYN, and up to 30–50% in behavioral health.",
        },
        {
          value: "$150–300",
          text: "Direct lost revenue per missed appointment — plus the slot that could have gone to someone on the waitlist.",
        },
        {
          value: "20–38%",
          text: "How much SMS reminders alone cut no-shows, per multiple studies including Cochrane reviews. Adding pre-visit digital intake pushes it to 25–40%.",
        },
        {
          value: "38% → 23%",
          text: "One documented US pediatric clinic dropped from 38.1% to 23.5% after adding automated reminders. Anything above 15% is worth actively fixing.",
        },
      ],
      statsNote: "SMS beats email here for a boring reason: open rates above 95%.",
      callout: {
        label: "The math that closes it",
        text: "Do this on paper in front of them: appointments per day × no-show rate × average revenue per visit × working days per year = the annual cost of the problem. Then: “If I cut that by a third, that's [number]. My fee is [smaller number].”",
      },
      build: [
        "A three-touch reminder sequence: 72 hours before (confirm), 24 hours before (details and location), 2 hours before (final nudge)",
        "Two-way replies — the patient can confirm, cancel or reschedule by replying, and the system understands the reply and updates the calendar",
        "One-tap reschedule, which removes the biggest silent-no-show excuse: “the clinic was closed when I remembered”",
        "A waitlist engine: when someone cancels, the freed slot is instantly offered to waitlisted patients in order until someone takes it",
        "Optional: a small deposit link at booking, which changes behavior more than any message does",
        "A weekly report: appointments scheduled, confirmed, cancelled with notice, no-showed, slots refilled",
      ],
      pitch:
        "How many appointments do you book in a day, and roughly how many people don't show up?\n\nOkay, so at [X] a day with a [Y]% no-show rate, that's roughly [Z] empty slots a month.\n\nStudies show reminder sequences with two-way confirmation cut no-shows by 20 to 38%. I'm not going to fill your calendar — you already do that. I'm going to make sure the people you booked actually arrive, and when someone cancels, the slot gets offered to the next person automatically instead of staying empty.",
      discovery: [
        "How many appointments do you book a day?",
        "On average, how many people don't show up without cancelling?",
        "What's the average revenue per visit?",
        "Do you send reminders today? How, and who sends them?",
        "When someone cancels, what happens to that empty slot?",
      ],
      pricing:
        "The easiest service to sell on performance, because the before/after is measurable in 30 days from their own calendar. Start with a flat monthly fee — performance deals get messy when you can't see their books.",
      kpi: "No-show rate before vs after, and number of cancelled slots successfully refilled from the waitlist.",
      objection: {
        q: "Our patients will be annoyed by all the messages.",
        a: "Three messages, and every one of them has a one-tap way to reschedule or cancel — which is a service to them, not spam. Anyone who replies STOP is removed permanently. The patients who complain about reminders are almost always the ones who would have shown up anyway. The ones who forget are the ones costing you money.",
      },
    },

    {
      kind: "service",
      num: "04",
      icon: "knowledge",
      title: "Service 3 — The Dormant Database Revival",
      labels: LABELS_EN,
      sellAs:
        "You already paid for these leads once. I'm going to go get them back — without you spending a single dinar on new ads.",
      buyers:
        "Real estate offices, home services (AC, solar, renovation, pest control), insurance brokers, gyms with lapsed memberships, dental and aesthetic clinics with old patient lists, car dealerships and service centers, wholesalers and B2B suppliers, training centers, any agency with an old CRM.",
      buyersRule: "One requirement: 1,000+ old contacts sitting in a CRM, a spreadsheet, or a phone.",
      problem:
        "We have thousands of names in the system from the last three years. Nobody's touched them. We're too busy chasing new leads.",
      stats: [
        {
          value: "5–7x",
          text: "Cheaper to reactivate a lapsed customer than to acquire a new one — in long sales-cycle industries the ratio can reach 25x.",
        },
        {
          value: "20–40%",
          text: "Probability of winning back a previous buyer, versus roughly 5–20% for a cold prospect.",
        },
        {
          value: "2–4x",
          text: "Conversion rate of reactivated contacts versus cold outreach. Existing customers carry a 60–70% purchase probability versus about 20% cold.",
        },
        {
          value: "8–15%",
          text: "Reactivation rate for well-run multi-channel sequences. Single-touch campaigns land at 2–5% (email 1–3%, SMS 3–8%).",
        },
      ],
      statsNote:
        "Be honest about these: some come from vendors selling reactivation services, so treat 8–15% as an optimistic ceiling, not a promise. Sell cost per qualified conversation instead — that's the honest metric, and it beats paid ads in almost every database because the input cost is close to zero.",
      callout: {
        label: "Why this is your best door-opener",
        text: "It's the lowest-risk offer you can put in front of a skeptical owner: no ad spend, no change to their operations, no new software for their team to learn, and a result inside a month. Land this, prove the number, then sell Service 1 and Service 2 to the same client.",
      },
      build: [
        "Export and clean the CRM: dedupe, remove dead numbers, fix formatting, flag opt-outs",
        "Segment by recency, past value, and how far they got last time (enquired vs quoted vs bought once vs churned)",
        "AI scoring: which contacts are actually worth reaching, based on what's in their record",
        "Personalized first messages generated from real data in the record — not one blast to everyone",
        "A sequenced multi-channel flow (WhatsApp / SMS / email), spaced out, never all at once",
        "Live replies routed straight to a human, or into the Service 1 booking flow",
        "A results dashboard: contacted, replied, qualified, booked, closed",
      ],
      extraList: {
        label: "Five mistakes to avoid — say these out loud, it builds trust",
        items: [
          "Blasting the entire database with one generic message",
          "Leading with a discount in message one — it trains people to wait for sales",
          "Ignoring the gap: acknowledge that it's been a while, don't pretend it hasn't",
          "Email only — you leave a big chunk of recoverable revenue on the table",
          "No measurement by segment, so you can't tell which cohort is worth re-running",
        ],
      },
      pitch:
        "How many old contacts are sitting in your CRM that nobody has spoken to in over a year?\n\nRoughly what did you pay to get each one of those, back when they came in?\n\nSo you've already spent [big number] on people you're now ignoring. Winning back someone who already knows you costs five to seven times less than finding someone new, and they're two to four times more likely to convert.\n\nGive me 500 of the oldest ones. I'll run a proper sequence on them and we'll both see the number in 30 days.",
      discovery: [
        "How many contacts are in your system, and how many haven't been spoken to in over a year?",
        "What were you paying to acquire one lead back then?",
        "What's the oldest segment, and which campaign did it come from?",
        "Who last opened this list, and when?",
        "Have you tried to go back to them before? What happened?",
      ],
      pricing:
        "A small pilot fee on a slice of the database (500–1,000 contacts), then either a per-booked-appointment rate or a percentage of closed revenue for the full list. One of the few services where performance pricing is genuinely safe for you, because you control the entire pipeline.",
      kpi: "Cost per qualified conversation, compared directly against their current paid channel. That single comparison wins the renewal.",
      objection: {
        q: "Those leads are dead, we already called them.",
        a: "Called them once, a year ago, probably at a bad time. That's not dead, that's untouched. Give me the 500 oldest — the ones you're most sure are worthless. If those produce nothing, we stop and you've lost almost nothing.",
      },
    },

    {
      kind: "service",
      num: "05",
      icon: "support",
      title: "Service 4 — The First-Line Answer Desk",
      labels: LABELS_EN,
      sellAs:
        "Your team stops answering the same twenty questions all day and only touches the conversations that actually need a human.",
      buyers:
        "E-commerce and online stores, delivery and logistics companies, SaaS and app companies, universities and private schools (admissions season), telecom and internet resellers, hosting companies, insurance and travel agencies, anyone with a support inbox.",
      problem:
        "Three people on my team spend the whole day answering “where's my order,” “do you deliver to Irbid,” “what are your hours,” and “how do I return this.” And customers still complain about slow replies.",
      stats: [
        {
          value: "$15–25",
          text: "Cost of a human-handled tier-1 support ticket. A 2026 service desk benchmark puts the average at about $22.50 per resolved incident.",
        },
        {
          value: "50–70%",
          text: "Realistic AI resolution rate as workflows mature. 30–50% for early deployments, and 70–85% for deeply integrated agents allowed to take actions.",
        },
        {
          value: "41%",
          text: "Median tier-1 deflection across enterprise programs, with the top quartile near 59%.",
        },
        {
          value: "40–60%",
          text: "Reduction in cost per ticket in enterprise deployments, with payback typically inside 6–14 months depending on volume.",
        },
      ],
      statsNote:
        "Gartner predicts agentic AI will autonomously resolve around 80% of common customer service issues by 2029, up from low double digits in 2024.",
      callout: {
        label: "The single most important thing you can say in this pitch",
        text: "Deflection is not resolution. A chatbot can report 90% “deflection” while genuinely solving only 40% of problems — because deflection counts an abandoned conversation and a confidently wrong answer exactly the same as a real fix. The customer just comes back through another channel, and the real cost per issue goes up while the dashboard looks better. Saying this in a sales call separates you instantly from everyone selling generic chatbots, and explains why their last chatbot failed without insulting whoever built it.",
      },
      build: [
        "A knowledge base built from their real ticket history, not their website — you find the actual top 20 repeated questions in the data",
        "Real integrations so the AI can do things, not just talk: look up an order, check delivery status, start a return, update an address, reset access",
        "Clear action permissions: what it's allowed to do alone, what needs a human to approve",
        "Escalation with full context, so the human never asks the customer to repeat themselves",
        "A weekly gap report: the questions the AI couldn't answer this week — this report is why they keep paying you every month, because it turns your retainer into ongoing improvement instead of maintenance",
      ],
      pitch:
        "How many support messages does your team handle a month, and what fraction of them are the same five questions?\n\nHere's the thing most people get wrong: old chatbots deflected — they made the conversation go away without solving anything, so the customer came back angrier through another channel.\n\nWhat I build actually looks up the order and does the thing. And I don't report deflection to you. I report how many problems were genuinely solved and how many people had to come back a second time.",
      discovery: [
        "How many support messages do you get a month?",
        "What fraction of them are the same repeated questions?",
        "How many people work on support, and how much of their time goes to it?",
        "Which of your systems does this need to see (orders, shipping, inventory)?",
        "Have you tried a chatbot before? What didn't work about it?",
      ],
      pricing:
        "Setup fee (the integration work is real) plus a monthly retainer scaled to ticket volume. As you get more confident, tie part of the retainer to true resolution rate.",
      kpi: "True resolution rate, repeat-contact rate (the honest one), and customer satisfaction on AI-handled conversations. Expect AI-handled CSAT to run slightly below human-handled — say that upfront so it isn't a surprise in month two.",
      objection: {
        q: "We tried a chatbot before and customers hated it.",
        a: "They hated it because it could only talk. It couldn't see the order. This one connects to your system, so when someone asks where their package is, it actually looks it up and tells them. And anything it can't handle goes to your team with the full conversation attached — the customer never repeats themselves.",
      },
    },

    {
      kind: "service",
      num: "06",
      icon: "ops",
      title: "Service 5 — The 24-Hour Quote System",
      labels: LABELS_EN,
      sellAs:
        "Every request for a price gets a professional, branded, accurate quote within hours — not next week — without your engineer working nights.",
      buyers:
        "Contractors and fit-out companies, interior design and furniture, print shops, event and wedding companies, freight and logistics, industrial and equipment suppliers, insurance brokers, IT integrators, agencies that write proposals.",
      buyersRule:
        "This is the most under-served pain in B2B and it almost never gets automated, because everyone assumes pricing is too custom to touch.",
      problem:
        "A client asks for a quote on Sunday. The engineer is on site all week. The quote goes out on Thursday — if we remember. By then they've already signed with someone else.",
      stats: [
        {
          value: "78%",
          text: "of customers buy from whoever responds first, and studies suggest 35–50% of sales go to the vendor that responds first.",
        },
        {
          value: "42 hrs",
          text: "Average first response in the Harvard Business Review audit of 2,241 firms — and 23% never responded at all.",
        },
        {
          value: "6x",
          text: "How much qualification odds drop within the first hour of delay, per the MIT/InsideSales research.",
        },
      ],
      statsNote:
        "In quoting, speed isn't a nice-to-have. It's frequently the entire reason one supplier wins and the other doesn't — regardless of price or fit.",
      callout: {
        label: "The critical thing to say — it kills the biggest objection before it appears",
        text: "“The AI never invents a price. It reads your own rate sheet and fills in your own template. Your estimator still approves every quote before it goes out — the difference is that approving takes two minutes instead of drafting taking two days.” Say this early. Pricing is the one thing owners will never hand to a machine, and volunteering the guardrail before they ask makes you look like you've done this before.",
      },
      build: [
        "Intake from wherever requests arrive: WhatsApp, email, web form, phone transcript",
        "Extraction of the actual requirements (quantities, dimensions, materials, dates, location) into a structured format",
        "Pricing pulled from their own rate table — the spreadsheet the estimator already uses",
        "The quote assembled into their branded template as a proper PDF, with terms, validity date and payment schedule",
        "A human approval step before anything is sent — the system prepares in two minutes what took two days, and a person still presses send",
        "Automatic follow-up on day 2, day 5 and day 10 if the client goes quiet — this alone recovers deals that were simply forgotten",
        "A pipeline view: quotes sent, value, follow-ups, won, lost, and why",
      ],
      pitch:
        "When a client asks you for a quote, how long does it realistically take to get it out the door?\n\nAnd how many of those do you think you lose simply because someone else answered first?\n\nResearch says 78% of buyers go with whoever responds first, and the average business takes 42 hours. What I build turns a request into a finished quote on your letterhead in under an hour, using your own pricing, with your estimator approving it before it sends.\n\nPlus it follows up on its own on day two, five and ten — which is usually where half the lost deals actually are.",
      discovery: [
        "How many quote requests do you get a month?",
        "How long does it realistically take before a quote goes out?",
        "Who writes it, and what's their actual job?",
        "What percentage of quotes turn into a deal?",
        "Do you follow up after sending? Who, and how?",
      ],
      pricing:
        "The highest-value service on this list, and the one with the highest setup fee — the rate-card logic and template work is real. Setup plus a monthly retainer. If they track win rates properly, a per-won-deal component is very sellable, because the link between quote speed and closed revenue is direct.",
      kpi: "Median quote turnaround time (before vs after), quote-to-win rate, and number of deals recovered by automated follow-up — that last number always surprises them.",
      objection: {
        q: "Our pricing is too complicated to automate.",
        a: "It usually is for about 30% of jobs. But 70% of what you quote looks like something you've quoted before. We automate that 70% and route the unusual ones straight to your estimator with everything already gathered. You're not losing control of pricing — you're getting your evenings back on the routine jobs.",
      },
    },

    {
      kind: "days",
      num: "07",
      icon: "discover",
      title: "The Universal Discovery Script",
      intro:
        "Whichever service you're selling, these five questions get you the number you need. Tick each one as you ask it on the call.",
      days: [
        {
          day: "Q1",
          task: "Volume — how many of these happen a month? (inquiries, appointments, tickets, quotes, old contacts)",
        },
        {
          day: "Q2",
          task: "Leak — what percentage falls through? (unanswered, no-showed, unresolved, never quoted)",
        },
        { day: "Q3", task: "Value — what is one of these worth to you when it goes right?" },
        {
          day: "Q4",
          task: "Owner — who handles this today, and what are they not doing while they handle it?",
        },
        { day: "Q5", task: "Attempt — have you tried to fix this before? What happened?" },
      ],
      progressLabel: "asked",
      closing:
        "Question 5 is the most important. Their failed attempt tells you exactly which objection to answer before they raise it.",
    },

    {
      kind: "framework",
      num: "08",
      icon: "commerce",
      title: "How to Price Any of These",
      intro: "The same structure works for all five services. Only the numbers change.",
      rule: {
        label: "Never price by hours",
        text: "AI made delivery fast, which broke the link between time spent and value delivered. If you bill hours, your efficiency becomes their discount.",
      },
      flow: ["Setup", "Retainer", "Performance"],
      exampleLabel: "The structure that works",
      example:
        "The setup fee covers the build, integration and testing — scale it to the value of a small number of recovered outcomes (2–4 recovered clients, or one month of the leak you're plugging). The monthly retainer covers hosting, message and API costs, monitoring and monthly tuning; this is the part that makes your business survivable. The performance component belongs only where you control the whole pipeline and can see the result — database revival is the safest place for it, and anything requiring their sales team to close is the riskiest. Watch your own costs too: AI usage is a variable cost, not a fixed one, and token spend rises with volume — build that into the retainer or you'll be paying to serve your best client. And finally, productize it. One fixed-scope offer at a fixed price, sold repeatedly to the same type of business, beats five custom builds for five different industries. Narrowing feels like leaving money on the table. It isn't — it's leverage.",
    },

    {
      kind: "roi",
      num: "09",
      icon: "analytics",
      title: "The ROI Page You Put in Front of Every Client",
      intro:
        "Fill this in during the call, in front of them, in their handwriting if possible. When the number comes out of their mouth, it becomes their number, not yours.",
      fields: {
        volume: "Volume per month (inquiries, appointments, tickets, quotes)",
        lossPct: "Percentage lost today",
        value: "Value of one",
        improvePct: "Realistic improvement",
        fee: "My fee per year",
      },
      results: {
        lostPerMonth: "Number lost per month",
        costMonth: "Cost of the problem / month",
        costYear: "Cost of the problem / year",
        recovered: "Value recovered / year",
        ret: "Return",
      },
      currency: "JOD",
      emptyHint: "Fill all five fields to see the return.",
      verdicts: [
        { min: 5, label: "Strong number — walk into this deal with confidence.", tone: "good" },
        { min: 3, label: "Workable — above 3x is sellable.", tone: "mid" },
        {
          min: 0,
          label: "Under 3x: either the client is too small or you've picked the wrong service.",
          tone: "bad",
        },
      ],
      note: "If the return isn't at least 3–5x on paper, walk away and keep your reputation.",
    },

    {
      kind: "points",
      num: "10",
      icon: "close",
      title: "The Five Mistakes That Kill New AI Agencies",
      points: [
        {
          title: "Selling to everyone",
          text: "Three clients in three industries means three custom builds and zero leverage. Pick one industry, learn its language, and the second sale gets ten times easier.",
        },
        {
          title: "Delivering technology instead of outcomes",
          text: "If the client asks “how many bookings did this get me” and you don't have an answer, you delivered a demo, not a service.",
        },
        {
          title: "Leading with tools",
          text: "The moment you say “n8n,” “webhook,” or “vector database,” you've turned a business conversation into a technical evaluation you can't win.",
        },
        {
          title: "No measurement",
          text: "If you don't record the before number in week one, you have no proof in month three — and no case study for client number two.",
        },
        {
          title: "Pricing by hours",
          text: "You spent two years learning to do in a day what used to take a week. Don't hand that gain to the client for free.",
        },
      ],
      closing:
        "Pick one service. Pick one industry you can name five businesses in. Learn that industry's numbers well enough to quote them from memory. Then go have a conversation where you never once say the word “automation.”",
    },

    {
      kind: "cta",
      num: "11",
      icon: "users",
      title: "What's Next — AI Business Academy",
      body: "You now have five services you could sell tomorrow, each with the numbers, the words and the objections. What's missing is execution: picking one, building it, and getting to your first paying client. That is exactly what we do inside AI Business Academy — a hands-on program that walks you through it step by step, using the same systems and templates I actually run in my own agency.",
      bullets: ACADEMY_EN.bullets,
      fit: ACADEMY_EN.fit,
      button: "Join AI Business Academy",
      note: "First step: pick one service and start the 90-day plan.",
    },
  ],
};

export const aiServices: Plan = {
  slug: "ai-services",
  communityUrl: COMMUNITY_URL,
  ar,
  en,
};
