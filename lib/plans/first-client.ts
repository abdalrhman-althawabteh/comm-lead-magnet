// ============================================================
// Plan 04 — المشكلة أول، الأداة بعدين: 3 خطوات لأول عميل
// The roadmap behind the "علّقلي بكلمة «عميل»" video CTA.
// Arabic is the primary voice here; English mirrors it.
// Uses the "simple" look: short copy, big type. Keep every line skimmable.
// ============================================================

import type { Plan } from "./types";

const COMMUNITY_URL = "https://www.skool.com/ai-business-academy/about";

// Step 3's Claude Code prompt — starts from the leak, not from a tool.
const PROMPT_AR = `بدي أبني Demo بيسدّ مشكلة وحدة عند [نوع الـbusiness].

المشكلة: [شو بيصير — مثال: رسائل بعد الدوام ما حدا بيرد عليها]
جرّبتها بنفسي: بعتت [السؤال] الساعة [الوقت]، وأول رد إجا بعد [المدة].
النتيجة المطلوبة: [مثال: كل رسالة بينرد عليها خلال دقيقة وبتنتهي بموعد محجوز]

المطلوب:
1. قلّي إذا بيكفي AI agent واحد، ولا بدها سيستم (رد، متابعة، تذكير). اختار الأصغر.
2. ابنيه على بيانات وهمية واقعية: أسعار، دوام، أسئلة متكررة.
3. خلّيه يرد بلهجة زباينهم، ويحوّل لإنسان لما لازم.
4. جهّزلي عرض 60 ثانية بيبلش بنفس رسالتي بالاختبار.

جاهز خلال 48 ساعة. أي إشي زيادة — احذفه.`;

const PROMPT_EN = `I want to build a demo that plugs one leak at a [type of business].

The problem: [what happens — e.g. after-hours messages nobody answers]
I tested it: I sent [question] at [time], and the first reply came [how long] later.
The outcome: [e.g. every message answered within a minute, ending in a booked slot]

What I need:
1. Tell me if one AI agent is enough, or it needs a system (reply, follow-up, reminder). Pick the smallest.
2. Build it on realistic dummy data: prices, hours, common questions.
3. Make it reply in their customers' dialect, and hand off to a human when needed.
4. Write a 60-second demo that opens with the exact message from my test.

Ready in 48 hours. Anything extra — cut it.`;

const ACADEMY_AR = {
  bullets: [
    "خطة 90 يوم لأول عميل",
    "مشاريع وديموهات جاهزة للبيع",
    "سكربتات للتواصل ومكالمات البيع",
    "مكالمة تنفيذ جماعية كل أسبوع",
  ],
  fit: {
    goodLabel: "مناسب لك إذا",
    good: "مبتدئ، جاد، ومستعد تطبّق.",
    badLabel: "مش مناسب لك إذا",
    bad: "بدك ربح سريع بدون شغل.",
  },
};

const ACADEMY_EN = {
  bullets: [
    "A 90-day plan to your first client",
    "Real demos ready to sell",
    "Outreach and sales-call scripts",
    "A group execution call every week",
  ],
  fit: {
    goodLabel: "Right for you if",
    good: "you're a beginner, serious, and ready to execute.",
    badLabel: "Not for you if",
    bad: "you want fast money without work.",
  },
};

const ar: Plan["ar"] = {
  metaTitle: "خطة الـ3 خطوات لأول عميل AI — المشكلة أول، الأداة بعدين",
  metaDescription:
    "شهور بتتعلم أدوات AI وما جبت ولا عميل؟ اختار مجال واحد، لاقي المشكلة اللي بتخسّرهم مصاري، وابني الحل على قدّها — مع حاسبة، رسائل جاهزة، وخطة 7 أيام.",
  eyebrow: "الخطة — 04",
  titlePre: "شهور بتتعلم AI…",
  titleMark: "ولا عميل",
  titlePost: "دفعلك لهلأ؟",
  subtitle:
    "لأنك بادئ من الأداة. الصح العكس: لاقي مشكلة بتخسّر business مصاري، وبعدين اختار الأداة اللي بتحلها.",
  meta: ["3 خطوات", "قراءة 6 دقائق", "تنفيذ 7 أيام", "مجاني بالكامل"],
  navCta: "المجتمع",
  teaser: {
    text: "الخطة مجانية بالكامل. وإذا بدك تمشي فيها معي لحد أول عميل مدفوع — هذا اللي بنعمله جوّا AI Business Academy.",
    points: ["خطة 90 يوم", "مكالمة أسبوعية", "قوالب جاهزة"],
    button: "شوف المجتمع",
  },
  footerCta: "شوف AI Business Academy",
  sections: [
    {
      kind: "template",
      num: "01",
      icon: "spark",
      title: "المشكلة أول، الأداة بعدين",
      intro:
        "صاحب العيادة ما بيدفع على Claude ولا n8n. بيدفع عشان المريض اللي بعت الساعة 11 بالليل ما يروح لعيادة ثانية.",
      templateLabel: "اكتب هالجملة قبل ما تفتح أي أداة",
      template: "بساعد [نوع business واحد] ما يخسروا [شو بيضيع] لما [الموقف].",
      wrong: {
        label: "غلط",
        text: "بعرف Claude وn8n، وبعمل AI agents لأي business.",
      },
      right: {
        label: "صح",
        text: "بساعد عيادات الأسنان ما يخسروا المرضى اللي بيبعتوا بعد الدوام.",
      },
    },

    {
      kind: "scorecard",
      num: "02",
      icon: "target",
      title: "خطوة 1 — اختار مجال واحد",
      intro: "مجال واحد، مش ثلاثة. قيّم أي مجال ببالك من 1 لـ5:",
      criteria: [
        { q: "بتقدر تسمّي 20 منهم بمدينتك؟" },
        { q: "بيوصلهم رسائل واستفسارات كل يوم؟" },
        { q: "الزبون الواحد بيسوى مبلغ محترم؟" },
        { q: "التأخير بالرد بيخسّرهم الزبون؟" },
        { q: "صاحب المكان بيرد بنفسه؟" },
      ],
      totalLabel: "المجموع",
      emptyHint: "قيّم الخمسة عشان تطلعلك النتيجة.",
      verdicts: [
        { min: 20, label: "هذا مجالك — روح للخطوة 2.", tone: "good" },
        { min: 15, label: "ممكن — بس دقّق على أقل علامة.", tone: "mid" },
        { min: 0, label: "مش هذا — جرّب مجال ثاني.", tone: "bad" },
      ],
    },

    {
      kind: "cards",
      num: "03",
      icon: "discover",
      title: "خطوة 2 — لاقي التسريب",
      intro: "كل business عنده مكان بتطلع منه المصاري كل يوم. اختار واحد بس:",
      labels: { problem: "التسريب", demo: "الحل" },
      cards: [
        {
          title: "عيادات",
          problem: "«في موعد بكرة؟» الساعة 11 بالليل — وما حدا بيرد.",
          demo: "موظف AI بيرد خلال دقيقة وبيحجز الموعد.",
        },
        {
          title: "عقارات",
          problem: "استفسار عن شقة والوسيط مشغول. بيرد بعد ساعات — والزبون راح.",
          demo: "AI بيرد فوراً، بيسأل عن الميزانية، وبيحجز معاينة.",
        },
        {
          title: "جيمات ومدربين",
          problem: "حدا جرّب حصة مجانية… وما حدا تابع معه.",
          demo: "متابعة تلقائية لحد ما يشترك.",
        },
        {
          title: "مطاعم وكافيهات",
          problem: "«بدي حجز لـ8 أشخاص» وقت الذروة — وما حدا فاضي.",
          demo: "AI على واتساب بياخد الحجز ويأكده.",
        },
        {
          title: "متاجر أونلاين",
          problem: "نفس الـ10 أسئلة كل يوم، وسلّات متروكة.",
          demo: "AI بيرد من بيانات المتجر وبيذكّر بالسلة.",
        },
      ],
    },

    {
      kind: "tracker",
      num: "04",
      icon: "chat",
      title: "اختبار الساعة 11 بالليل",
      intro:
        "قبل ما تحكي مع حدا — كون زبون عنده. ابعت نفس سؤال الزبون لـ10 businesses بعد الدوام، وسجّل مين رد وإمتى.",
      quotas: [
        { source: "واتساب", count: 4 },
        { source: "إنستغرام", count: 4 },
        { source: "الموقع", count: 2 },
      ],
      totalLabel: "المجموع",
      columns: ["Business", "القناة", "أول رد بعد", "عرض موعد؟"],
      downloadLabel: "نزّل جدول الاختبار",
      fileName: "11pm-test.csv",
      note: "اللي ما رد خلال ساعة = عميلك المحتمل. ومعك الدليل من عنده.",
    },

    {
      kind: "roi",
      num: "05",
      icon: "analytics",
      title: "احسب كم بتخسرهم",
      intro: "مثال: 300 رسالة بالشهر × 15% بتضيع × 80 د.أ = 3,600 د.أ كل شهر. جرّب بأرقامهم:",
      fields: {
        volume: "رسائل بالشهر",
        lossPct: "نسبة اللي بتضيع",
        value: "قيمة الزبون",
        improvePct: "كم بترجّع منهم",
        fee: "أجرتك بالسنة",
      },
      results: {
        lostPerMonth: "زباين ضايعين / شهر",
        costMonth: "الخسارة / شهر",
        costYear: "الخسارة / سنة",
        recovered: "اللي بترجّعه / سنة",
        ret: "العائد",
      },
      currency: "د.أ",
      emptyHint: "عبّي الخانات عشان يطلع العائد.",
      verdicts: [
        { min: 5, label: "رقم بيبيع حاله.", tone: "good" },
        { min: 3, label: "مقبول — بينباع.", tone: "mid" },
        { min: 0, label: "ضعيف — جرّب تسريب ثاني.", tone: "bad" },
      ],
    },

    {
      kind: "framework",
      num: "06",
      icon: "build",
      title: "خطوة 3 — ابني الحل على قدّ المشكلة",
      intro: "هلأ بس بتفتح Claude Code. والسؤال: شو أصغر إشي بيسدّ التسريب؟",
      rule: {
        label: "القاعدة",
        text: "رد واحد = agent واحد. مشوار لحد الدفع = سيستم كامل.",
      },
      flow: ["رسالة", "AI agent", "حجز", "موعد مؤكد"],
      exampleLabel: "مثال",
      example:
        "العيادة: agent واحد بيرد 24 ساعة وبيحجز — خلص. الجيم أو العقارات: الزبون بده متابعة لحد ما يدفع — فبتبني سيستم: agent بيرد، agent بيتابع، agent بيذكّر.",
      promptLabel: "انسخ هذا لـClaude Code",
      prompt: PROMPT_AR,
    },

    {
      kind: "scripts",
      num: "07",
      icon: "chat",
      title: "الرسالة اللي بتفتح الباب",
      intro: "ما بتعرض خدمات. بتحكيلهم شو شفت بعينك عندهم.",
      anti: {
        label: "لا تبعت هيك",
        text: "مرحبا، أنا مختص AI، بعمل agents وأتمتة. بتحبوا نحكي؟",
      },
      whyLabel: "",
      scripts: [
        {
          label: "رسالة الاختبار",
          body: "مرحبا [الاسم]، بعتلكم يوم [اليوم] الساعة [الوقت] أسأل عن [السؤال]، وأول رد إجا بعد [المدة]. مش عتب — بس اللي بيسأل بالليل بيحجز عند أول حدا بيرد. بنيت حل بيرد خلال دقيقة وبيحجز. بتحب أبعتلك فيديو 60 ثانية؟",
        },
        {
          label: "رسالة الـDemo",
          body: "مرحبا [الاسم]، جرّبت الـDemo على نفس سؤالي إلكم — بيرد بأسعاركم ودوامكم وبيحجز مباشرة: [الرابط]. إذا عجبك، بشغّله عندكم أسبوعين تجربة.",
        },
      ],
    },

    {
      kind: "days",
      num: "08",
      icon: "calendar",
      title: "خطة أول 7 أيام",
      days: [
        { day: "اليوم 1", task: "اختار مجال واحد." },
        { day: "اليوم 2", task: "اختار تسريب واحد، واكتب جملتك." },
        { day: "اليوم 3", task: "ابعت رسالة الاختبار لـ10 businesses بالليل." },
        { day: "اليوم 4", task: "طلّع أسوأ 3، واحسب خسارتهم." },
        { day: "اليوم 5", task: "ابني الـDemo بالـPrompt." },
        { day: "اليوم 6", task: "ابعتلهم رسالة الاختبار." },
        { day: "اليوم 7", task: "تابع، وابعت الـDemo." },
      ],
      progressLabel: "خلّصت",
      closing: "الهدف مش صفقة. الهدف أول محادثة حقيقية.",
    },

    {
      kind: "cta",
      num: "09",
      icon: "users",
      title: "بدك توصل لأول عميل أسرع؟",
      body: "جوّا AI Business Academy بنمشي هالخطة سوا — من المجال، للحل، للمكالمة، لأول دفعة.",
      bullets: ACADEMY_AR.bullets,
      fit: ACADEMY_AR.fit,
      button: "ادخل AI Business Academy",
      note: "احجز مكانك وابدأ خطة الـ90 يوم.",
    },
  ],
};

const en: Plan["en"] = {
  metaTitle: "The 3-Step Plan to Your First AI Client — Problem First, Tool Second",
  metaDescription:
    "Months learning AI tools and still no client? Pick one niche, find the problem that's costing them money, and build a solution sized to it — with a calculator, ready messages, and a 7-day plan.",
  eyebrow: "Plan — 04",
  titlePre: "Months learning AI… and",
  titleMark: "not one client",
  titlePost: "has paid you yet?",
  subtitle:
    "Because you start with the tool. Do the opposite: find a problem that costs a business money, then pick the tool that solves it.",
  meta: ["3 steps", "6 min read", "7 days to execute", "Completely free"],
  navCta: "Community",
  teaser: {
    text: "This plan is completely free. If you want to walk through it with me until your first paying client — that's what we do inside AI Business Academy.",
    points: ["90-day plan", "Weekly call", "Ready templates"],
    button: "See the community",
  },
  footerCta: "See AI Business Academy",
  sections: [
    {
      kind: "template",
      num: "01",
      icon: "spark",
      title: "Problem First, Tool Second",
      intro:
        "A clinic owner doesn't pay for Claude or n8n. They pay so the patient who messaged at 11pm doesn't go to another clinic.",
      templateLabel: "Write this before you open any tool",
      template: "I help [one type of business] stop losing [what slips away] when [the moment].",
      wrong: {
        label: "Wrong",
        text: "I know Claude and n8n, and I build AI agents for any business.",
      },
      right: {
        label: "Right",
        text: "I help dental clinics stop losing patients who message after hours.",
      },
    },

    {
      kind: "scorecard",
      num: "02",
      icon: "target",
      title: "Step 1 — Pick One Niche",
      intro: "One niche, not three. Score any niche from 1 to 5:",
      criteria: [
        { q: "Can you name 20 of them in your city?" },
        { q: "Do they get messages and inquiries every day?" },
        { q: "Is one customer worth real money?" },
        { q: "Does a slow reply lose them the customer?" },
        { q: "Does the owner answer themselves?" },
      ],
      totalLabel: "Total",
      emptyHint: "Score all five to see the result.",
      verdicts: [
        { min: 20, label: "This is your niche — go to step 2.", tone: "good" },
        { min: 15, label: "Maybe — check the lowest score.", tone: "mid" },
        { min: 0, label: "Not this one — try another.", tone: "bad" },
      ],
    },

    {
      kind: "cards",
      num: "03",
      icon: "discover",
      title: "Step 2 — Find the Leak",
      intro: "Every business has a place money walks out every day. Pick just one:",
      labels: { problem: "The leak", demo: "The fix" },
      cards: [
        {
          title: "Clinics",
          problem: "“Any slots tomorrow?” at 11pm — and nobody answers.",
          demo: "An AI receptionist that replies in a minute and books.",
        },
        {
          title: "Real estate",
          problem: "An apartment inquiry while the agent is busy. The reply comes hours later — they're gone.",
          demo: "An AI that replies instantly, asks the budget, and books a viewing.",
        },
        {
          title: "Gyms & coaches",
          problem: "Someone took a free trial… and nobody followed up.",
          demo: "Automatic follow-up until they join.",
        },
        {
          title: "Restaurants & cafés",
          problem: "“Table for 8” at peak time — and nobody's free.",
          demo: "A WhatsApp AI that takes and confirms the booking.",
        },
        {
          title: "Online stores",
          problem: "The same 10 questions every day, and abandoned carts.",
          demo: "An AI that answers from store data and nudges the cart.",
        },
      ],
    },

    {
      kind: "tracker",
      num: "04",
      icon: "chat",
      title: "The 11pm Test",
      intro:
        "Before you talk to anyone — be their customer. Send 10 businesses a normal customer question after hours, and log who replied and when.",
      quotas: [
        { source: "WhatsApp", count: 4 },
        { source: "Instagram", count: 4 },
        { source: "Website", count: 2 },
      ],
      totalLabel: "Total",
      columns: ["Business", "Channel", "First reply after", "Offered a booking?"],
      downloadLabel: "Download the test sheet",
      fileName: "11pm-test.csv",
      note: "No reply within the hour = your potential client. And you have the proof.",
    },

    {
      kind: "roi",
      num: "05",
      icon: "analytics",
      title: "Calculate What It Costs Them",
      intro: "Example: 300 messages a month × 15% lost × 80 JOD = 3,600 JOD every month. Try their numbers:",
      fields: {
        volume: "Messages per month",
        lossPct: "Share that's lost",
        value: "Value of a customer",
        improvePct: "How many you win back",
        fee: "Your fee per year",
      },
      results: {
        lostPerMonth: "Customers lost / month",
        costMonth: "Loss / month",
        costYear: "Loss / year",
        recovered: "Won back / year",
        ret: "Return",
      },
      currency: "JOD",
      emptyHint: "Fill in the fields to see the return.",
      verdicts: [
        { min: 5, label: "A number that sells itself.", tone: "good" },
        { min: 3, label: "Acceptable — it sells.", tone: "mid" },
        { min: 0, label: "Weak — try another leak.", tone: "bad" },
      ],
    },

    {
      kind: "framework",
      num: "06",
      icon: "build",
      title: "Step 3 — Size the Solution to the Problem",
      intro: "Only now do you open Claude Code. The question: what's the smallest thing that plugs the leak?",
      rule: {
        label: "The rule",
        text: "One reply = one agent. A journey to payment = a full system.",
      },
      flow: ["Message", "AI agent", "Booking", "Confirmed"],
      exampleLabel: "Example",
      example:
        "The clinic: one agent that replies 24/7 and books — done. The gym or real estate: the customer needs follow-up until they pay — so you build a system: one agent replies, one follows up, one reminds.",
      promptLabel: "Copy this into Claude Code",
      prompt: PROMPT_EN,
    },

    {
      kind: "scripts",
      num: "07",
      icon: "chat",
      title: "The Message That Opens the Door",
      intro: "You're not pitching services. You're telling them what you saw at their business.",
      anti: {
        label: "Don't send this",
        text: "Hi, I'm an AI specialist. I build agents and automation. Want to talk?",
      },
      whyLabel: "",
      scripts: [
        {
          label: "The test message",
          body: "Hi [name], I messaged you on [day] at [time] asking about [question], and the first reply came [how long] later. Not a complaint — but people who ask at night book with whoever answers first. I built something that replies in a minute and books. Want a 60-second video?",
        },
        {
          label: "The demo message",
          body: "Hi [name], I ran the demo on the same question I sent you — it answers with your prices and hours and books directly: [link]. If you like it, I'll run it for you for a two-week trial.",
        },
      ],
    },

    {
      kind: "days",
      num: "08",
      icon: "calendar",
      title: "Your First 7 Days",
      days: [
        { day: "Day 1", task: "Pick one niche." },
        { day: "Day 2", task: "Pick one leak, and write your sentence." },
        { day: "Day 3", task: "Send the test message to 10 businesses at night." },
        { day: "Day 4", task: "Pull the worst 3, and calculate their loss." },
        { day: "Day 5", task: "Build the demo with the prompt." },
        { day: "Day 6", task: "Send them the test message." },
        { day: "Day 7", task: "Follow up, and send the demo." },
      ],
      progressLabel: "Done",
      closing: "The goal isn't a deal. It's your first real conversation.",
    },

    {
      kind: "cta",
      num: "09",
      icon: "users",
      title: "Want to get your first client faster?",
      body: "Inside AI Business Academy we walk this plan together — from the niche, to the solution, to the call, to the first payment.",
      bullets: ACADEMY_EN.bullets,
      fit: ACADEMY_EN.fit,
      button: "Join AI Business Academy",
      note: "Claim your spot and start the 90-day plan.",
    },
  ],
};

export const firstClient: Plan = {
  slug: "first-client",
  communityUrl: COMMUNITY_URL,
  look: "simple",
  ar,
  en,
};
