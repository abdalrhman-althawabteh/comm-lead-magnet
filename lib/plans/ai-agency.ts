// ============================================================
// Plan 01 — من Claude Code إلى AI Agency
// The roadmap behind the "اكتب «خطة»" video CTA.
// Arabic is the primary voice here; English mirrors it.
// ============================================================

import type { Plan } from "./types";

const COMMUNITY_URL = "https://www.skool.com/ai-business-academy/about";

// The Claude Code demo prompt — same in both languages except the wrapper text,
// so it lives here once per language below (Arabic keeps the English keywords).
const PROMPT_AR = `أنا بدي أبني Demo لخدمة بتستهدف [نوع العميل] وبتحل [المشكلة].

السياق:
- العميل: [مين هو بسطر واحد]
- المشكلة الحالية: [كيف بتنعمل هلأ يدوياً وكم بتاخد وقت]
- النتيجة المطلوبة: [شو لازم يصير بدل هيك]

الـDemo لازم يمشي على هذا المسار: Input → AI → Action → Result
- Input: [من وين بتيجي البيانات]
- Action: [شو لازم يصير فعلياً: حجز موعد، إيميل، صف بجدول، إشعار]

المطلوب منك:
1. اقترح أبسط MVP بيوصّل هاي النتيجة، بدون ولا feature زيادة.
2. حدد الـstack: أبسط شي بيشتغل، ويفضّل أدوات ما بتحتاج صلاحيات من العميل.
3. ابنيه كامل وشغّله محلياً مع بيانات وهمية واقعية.
4. جهّزلي سيناريو عرض من 60 ثانية: شو بضغط بالضبط، وشو بيشوف العميل على الشاشة.

قيد مهم: لازم يكون جاهز خلال 48 ساعة. أي إشي ما بيلحق بهالوقت — احذفه واقترح بديل أبسط.`;

const PROMPT_EN = `I want to build a demo for a service targeting [customer type] that solves [problem].

Context:
- The customer: [one line on who they are]
- How it works today: [the manual process and how long it takes]
- The outcome I want: [what should happen instead]

The demo must follow this path: Input → AI → Action → Result
- Input: [where the data comes from]
- Action: [what actually happens: a booking, an email, a row in a sheet, a notification]

What I need from you:
1. Propose the simplest MVP that delivers this outcome — not one extra feature.
2. Pick the stack: the simplest thing that works, preferring tools that need no access from the client.
3. Build it end to end and run it locally on realistic dummy data.
4. Write me a 60-second demo script: exactly what I click, and what the client sees on screen.

Hard constraint: this must be ready in 48 hours. Anything that doesn't fit — cut it and suggest something simpler.`;

const ar: Plan["ar"] = {
  metaTitle: "خطة تحويل Claude Code إلى AI Agency",
  metaDescription:
    "الخريطة الكاملة بـ8 خطوات: شو تبيع، كيف تختار الـniche، كيف تبني أول Demo بـClaude Code، كيف تحوّله لـOffer، وكيف توصل لأول محادثة حقيقية مع عميل خلال 7 أيام.",
  eyebrow: "الخطة — 01",
  titlePre: "إذا تعلمت",
  titleMark: "Claude Code",
  titlePost: "هذا لحاله ما رح يعملك AI Agency.",
  subtitle:
    "تعلّم الـAI هو نص اللعبة. النص الثاني إنك تعرف تحوّل اللي بنيته لـOffer حدا بدّه يشتريه. هاي الخريطة الكاملة — من أول ما تختار شو تبيع، لحد أول محادثة حقيقية مع عميل.",
  meta: ["8 خطوات", "قراءة 10 دقائق", "تنفيذ 7 أيام", "مجاني بالكامل"],
  navCta: "المجتمع",
  teaser: {
    text: "هاي الخريطة مجانية بالكامل — اقرأها وطبّقها بدون ما تدفع ولا دولار. وإذا بدك تمشي فيها معي خطوة بخطوة لحد أول عميل مدفوع، هذا اللي عاملينه جوّا AI Business Academy.",
    points: ["خطة 90 يوم لأول عميل", "مكالمة تنفيذ أسبوعية", "قوالب وسكربتات جاهزة"],
    button: "شوف المجتمع",
  },
  footerCta: "شوف AI Business Academy",
  sections: [
    {
      kind: "cards",
      num: "01",
      icon: "commerce",
      title: "اختار شو تبيع",
      intro:
        "مش «تعلّم Claude Code». الفكرة إنه هذا شي تقدر تبنيه بـClaude Code وتبيعه. اختار واحد من التلاتة وابدأ فيه اليوم — لا تختار التلاتة.",
      labels: {
        buyer: "مين يشتريها؟",
        problem: "شو المشكلة؟",
        result: "شو النتيجة؟",
        demo: "مثال Demo",
        pitch: "كيف تعرضها؟",
      },
      cards: [
        {
          title: "AI App / Internal Tool",
          buyer:
            "شركات صغيرة ومتوسطة عندها فريق بيدير شغل يومي على Excel أو WhatsApp أو ورق.",
          problem:
            "عملية داخلية بتاخد ساعات، بتنعمل يدوي، وبتضيع فيها معلومات بين الموظفين.",
          result: "العملية بتختصر من ساعات لدقائق، وكل شي محفوظ ومترتّب بمكان واحد.",
          demo:
            "Dashboard بسيط بيستقبل طلبات الفريق، الـAI بيصنّفها حسب الأولوية والقسم، وبيطلّع تقرير يومي تلقائي.",
          pitch:
            "افتح الأداة قدامه على شاشتك، دخّل بيانات حقيقية من عنده، وخليه يشوف النتيجة بـ60 ثانية.",
        },
        {
          title: "Lead / Sales System",
          buyer:
            "أي business بيوصله استفسارات أكثر مما بقدر يتابع — عيادات، عقارات، صالات رياضية، كورسات.",
          problem:
            "الـleads بتوصل وبتضيع. حدا بيرد بعد يومين، ما في متابعة، والزبون راح لغيرهم.",
          result:
            "كل استفسار بينرد عليه بدقائق، بينفرز حسب الجدية، وبينحدّدله موعد أو متابعة تلقائياً.",
          demo:
            "رسالة جاية من Instagram أو من نموذج → الـAI بيسأل 3 أسئلة تأهيل → بيحجز الموعد بالتقويم → بيبعت تذكير قبلها بيوم.",
          pitch:
            "خذ 5 رسائل حقيقية من صفحتهم، مرّرها بالنظام قدامهم، وورجيهم الردود والمواعيد اللي طلعت.",
        },
        {
          title: "AI Content / Operations System",
          buyer: "شركات عندها إنتاج محتوى أو تقارير أو مستندات متكررة كل أسبوع.",
          problem: "شغل متكرّر بياكل وقت موظف كامل بدون ما يضيف ولا قيمة جديدة.",
          result: "الشغل المتكرر بينعمل تلقائي بنفس الجودة، والموظف بيتفرّغ للأهم.",
          demo:
            "نظام بياخد تسجيل اجتماع أو ملف، وبيطلّع منه ملخص + قائمة مهام موزّعة + مسودة إيميل جاهزة للإرسال.",
          pitch:
            "خذ ملف حقيقي من عندهم، شغّله قدامهم، وقارن الوقت: 40 دقيقة يدوي مقابل 40 ثانية.",
        },
      ],
    },
    {
      kind: "scorecard",
      num: "02",
      icon: "target",
      title: "اختار الـNiche",
      intro:
        "بدل ما تقعد أسبوع تفكّر بأي مجال تشتغل — قيّم أي niche من 1 لـ5 على ستة أسئلة، والمجموع بيحكيلك تمشي فيها ولا لأ. جرّبها على أول فكرة إجت ببالك.",
      criteria: [
        { q: "عندهم مصاري؟", hint: "بيدفعوا أصلاً لأدوات أو موظفين أو إعلانات؟" },
        {
          q: "المشكلة بتوجع؟",
          hint: "بتكلّفهم فلوس أو عملاء كل شهر — مش مجرد إزعاج بسيط؟",
        },
        {
          q: "أقدر أوصل للـdecision maker؟",
          hint: "صاحب المكان بيرد على DM، ولا في أربع طبقات قبله؟",
        },
        { q: "المشكلة بتتكرر؟", hint: "كل يوم أو كل أسبوع — مش مرة بالسنة؟" },
        {
          q: "الـAI فعلاً بيحل جزء منها؟",
          hint: "مش بس اسم AI مركوب على حل عادي بيتعمل بجدول؟",
        },
        {
          q: "أقدر أعمل Demo بدون صلاحيات العميل؟",
          hint: "بقدر أبني نموذج ببيانات عامة أو وهمية قبل ما أحكي معهم؟",
        },
      ],
      totalLabel: "المجموع",
      emptyHint: "قيّم الستة أسئلة عشان تطلعلك النتيجة.",
      verdicts: [
        {
          min: 24,
          label: "امشي فيها — هاي niche تستاهل أول 50 prospect عندك.",
          tone: "good",
        },
        {
          min: 18,
          label: "فيها إمكانية — بس دقّق على السؤال اللي أخذ أقل علامة قبل ما تبدأ.",
          tone: "mid",
        },
        { min: 0, label: "لا تضيّع وقتك فيها — دوّر على وحدة ثانية.", tone: "bad" },
      ],
    },
    {
      kind: "framework",
      num: "03",
      icon: "build",
      title: "ابنِ الـDemo",
      intro:
        "هون بس بيدخل Claude Code — مش عشان تتعلمه، عشان تطلّع فيه شي تقدر تورجيه لعميل بكرا.",
      rule: {
        label: "قاعدة الـ48 ساعة",
        text: "أول Demo ما لازم ياخد منك أكثر من يوم أو يومين. إذا أخذ أكثر، إنت عم تبني منتج مش demo. وظيفة الـdemo إنه يفتح محادثة — مش إنه يكون جاهز للإنتاج.",
      },
      flow: ["Input", "AI", "Action", "Result"],
      exampleLabel: "مثال",
      example:
        "رسالة Instagram جاية من مريض (Input) ← الـAI بيفهم شو بده ويسأل سؤالين تأهيل (AI) ← بيحجز الموعد بالتقويم (Action) ← العيادة بيوصلها إشعار والمريض بيوصله تأكيد (Result).",
      promptLabel: "Prompt جاهز لـClaude Code",
      prompt: PROMPT_AR,
    },
    {
      kind: "template",
      num: "04",
      icon: "launch",
      title: "حوّل المشروع لـOffer",
      intro:
        "هاي أهم خطوة بالخريطة كلها. نفس المشروع بالضبط بيتباع أو ما بيتباع حسب كيف بتحكيه.",
      templateLabel: "القالب",
      template:
        "نساعد [نوع العميل] على [النتيجة] بدون [المشكلة أو الطريقة القديمة] باستخدام [الحل].",
      wrong: {
        label: "مثال غلط",
        text: "نبني AI Agents متطورة باستخدام أحدث النماذج.",
        why: "بتحكي عن حالك وعن التقنية. العميل ما بيهمه أي نموذج استخدمت — بيهمه شو رح يتغير عنده.",
      },
      right: {
        label: "مثال صح",
        text: "نساعد العيادات تحوّل عدد أكبر من استفسارات Instagram إلى مواعيد، بدون ما يضل الموظف يتابع كل شخص يدوياً.",
        why: "فيها عميل محدد، ونتيجة بيقدر يقيسها بنفسه، وألم بيعرفه من غير ما تشرحله.",
      },
      contrast: [
        { label: "Project", text: "شو بنيت." },
        { label: "Offer", text: "ليش حدا لازم يدفعلك." },
      ],
      closing: "خلي هاي وحدة من الأفكار المرتبطة فيك: Project ≠ Offer.",
    },
    {
      kind: "tracker",
      num: "05",
      icon: "list",
      title: "جيب أول 50 Prospect",
      intro:
        "مش «اعمل outreach». هاي بالضبط شو بتعمل اليوم: 50 اسم، بجدول واحد، من ثلاث مصادر.",
      quotas: [
        { source: "Instagram", count: 20 },
        { source: "LinkedIn", count: 15 },
        { source: "Google Maps / مواقع", count: 15 },
      ],
      totalLabel: "المجموع",
      columns: ["Business", "Contact", "Problem", "Message", "Follow-up", "Status"],
      downloadLabel: "نزّل الجدول (CSV)",
      fileName: "50-prospects.csv",
      note: "لا تدوّر على 50 عميل مثالي — دوّر على 50 موجودين. الفلترة بتصير بعدين، مش هلأ.",
    },
    {
      kind: "scripts",
      num: "06",
      icon: "chat",
      title: "الرسالة الأولى",
      intro: "هون الفرق بين رسالة بتنقرأ ورسالة بتنمسح قبل ما تخلص السطر الأول.",
      anti: {
        label: "لا تبعت هيك",
        text: "مرحبًا، نحن وكالة ذكاء اصطناعي متخصصة في تقديم حلول مبتكرة…",
        why: "بتحكي عن حالك، ما فيها ولا كلمة خاصة فيهم، وبتطلب وقتهم قبل ما تعطيهم إشي.",
      },
      whyLabel: "ليش ماشية",
      scripts: [
        {
          label: "1 — رسالة الـDemo الجاهز",
          body: "مرحبا [الاسم]، شفت إنكم بتاخدوا الحجوزات عن طريق Instagram. بنيت Demo صغير لفكرة بترد على الاستفسار وبتحجز الموعد تلقائياً — عملته على بيانات وهمية عشان أشوف إذا بتفيدكم فعلاً. بتحب أبعتلك فيديو 60 ثانية؟",
          why: "معك شي جاهز، ما بتطلب اجتماع، والسؤال بآخرها سهل يترد عليه بكلمة وحدة.",
        },
        {
          label: "2 — رسالة الملاحظة",
          body: "مرحبا [الاسم]، بعتلكم استفسار على الصفحة يوم [اليوم] وصار [المدة] بدون رد — ومش عتب، هذا بيصير مع كل صفحة عليها ضغط. بشتغل على حل بيرد خلال دقيقة وبيحجز الموعد مباشرة. بتحب أوريك كيف بيشتغل على حالتكم بالذات؟",
          why: "بتحكي عن ألم عاشوه فعلاً، وبتعطيهم عذر بدل اللوم — فما بينسدّ الباب من أول رسالة.",
        },
        {
          label: "3 — رسالة الرقم",
          body: "مرحبا [الاسم]، سؤال سريع: كم استفسار بيوصلكم بالشهر، وكم منهم بيتحوّل لموعد فعلي؟ عم أشتغل مع [نوع العميل] على رفع الرقم الثاني بدون زيادة ميزانية إعلانات. إذا النسبة عندكم أقل من [X]%، بقدر أوريك وين بالضبط عم تضيع.",
          why: "السؤال بيخلّيهم يفكروا برقم، ولما الرقم يطلع ضعيف بيبيع عنك أحسن من أي رسالة.",
        },
      ],
    },
    {
      kind: "days",
      num: "07",
      icon: "calendar",
      title: "خطة أول 7 أيام",
      intro: "يوم بيوم. علّم على كل يوم لما تخلّصه.",
      days: [
        { day: "اليوم 1", task: "اختار الـNiche — شغّل الـScorecard على 3 أفكار وخذ الأعلى." },
        { day: "اليوم 2", task: "حدّد المشكلة الوحدة اللي رح تحلها، واكتبها بجملة." },
        { day: "اليوم 3", task: "ابنِ الـDemo بـClaude Code — قاعدة الـ48 ساعة تبدأ اليوم." },
        { day: "اليوم 4", task: "اكتب الـOffer بالقالب، وجرّبه على 3 صياغات واختار أوضحها." },
        { day: "اليوم 5", task: "جمّع 20 prospect بالجدول — مش 50، بس 20 عشان تتحرك." },
        { day: "اليوم 6", task: "ابعت الرسالة الأولى لكل واحد فيهم، مخصّصة بسطر واحد على الأقل." },
        { day: "اليوم 7", task: "تابع مع كل واحد ما رد — الردود الحقيقية بتيجي بالمتابعة." },
      ],
      progressLabel: "خلّصت",
      closing:
        "هدف الأسبوع الأول مش تعمل Agency كاملة. هدفك توصل لأول محادثة حقيقية مع عميل.",
    },
    {
      kind: "cta",
      num: "08",
      icon: "users",
      title: "وبعدين؟ — AI Business Academy",
      body: "هلأ صار معك الخريطة. الفرق إنه جوّا الأكاديمية ما بتمشي فيها لحالك: برنامج تطبيقي بيمشّيك خطوة بخطوة من اختيار الخدمة، لبناء النظام، لجلب العملاء، لإغلاق الصفقة وتسليم المشروع — بنفس الأنظمة والقوالب اللي بستخدمها فعلياً داخل وكالتي.",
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
      button: "ادخل AI Business Academy",
      note: "أول خطوة: احجز مكانك وابدأ خطة الـ90 يوم.",
    },
  ],
};

const en: Plan["en"] = {
  metaTitle: "The Claude Code → AI Agency Plan",
  metaDescription:
    "The full 8-step roadmap: what to sell, how to pick a niche, how to build your first demo with Claude Code, how to turn it into an offer, and how to get to your first real client conversation in 7 days.",
  eyebrow: "Plan — 01",
  titlePre: "Learning",
  titleMark: "Claude Code",
  titlePost: "alone will not give you an AI agency.",
  subtitle:
    "Learning AI is half the game. The other half is turning what you built into an offer someone wants to buy. This is the whole map — from picking what you sell to your first real client conversation.",
  meta: ["8 steps", "10 min read", "7 days to execute", "Completely free"],
  navCta: "Community",
  teaser: {
    text: "This map is completely free — read it and run it without paying a thing. If you want to walk it with me step by step all the way to your first paying client, that's what we do inside AI Business Academy.",
    points: ["90-day plan to your first client", "Weekly execution call", "Ready templates and scripts"],
    button: "See the community",
  },
  footerCta: "See AI Business Academy",
  sections: [
    {
      kind: "cards",
      num: "01",
      icon: "commerce",
      title: "Pick What You Sell",
      intro:
        "This isn't \"learn Claude Code\". It's: here is something you can build with Claude Code and sell. Pick one of the three and start today — not all three.",
      labels: {
        buyer: "Who buys it?",
        problem: "What's the problem?",
        result: "What's the result?",
        demo: "Demo example",
        pitch: "How to show it",
      },
      cards: [
        {
          title: "AI App / Internal Tool",
          buyer:
            "Small and mid-sized companies whose team runs daily work out of Excel, WhatsApp or paper.",
          problem:
            "An internal process that takes hours, gets done by hand, and loses information between people.",
          result: "Hours become minutes, and everything lives in one place.",
          demo:
            "A simple dashboard that takes the team's requests, has AI sort them by priority and department, and produces a daily report automatically.",
          pitch:
            "Open the tool on your screen in front of them, drop in their real data, and let them watch the result appear in 60 seconds.",
        },
        {
          title: "Lead / Sales System",
          buyer:
            "Any business getting more enquiries than it can follow up — clinics, real estate, gyms, course sellers.",
          problem:
            "Leads come in and disappear. Someone replies two days later, nobody follows up, the customer already went elsewhere.",
          result:
            "Every enquiry gets answered in minutes, qualified, and booked or scheduled for follow-up automatically.",
          demo:
            "A message arrives from Instagram or a form → AI asks 3 qualifying questions → books the slot in the calendar → sends a reminder the day before.",
          pitch:
            "Take 5 real messages off their page, run them through the system live, and show them the replies and bookings it produced.",
        },
        {
          title: "AI Content / Operations System",
          buyer: "Companies producing repeat content, reports or documents every single week.",
          problem: "Repetitive work eating a full salary without adding anything new.",
          result: "The repetitive part runs itself at the same quality, and the person is freed for the work that matters.",
          demo:
            "A system that takes a meeting recording or a file and returns a summary, an assigned task list, and a draft email ready to send.",
          pitch:
            "Take one real file of theirs, run it in front of them, and compare the clock: 40 minutes by hand versus 40 seconds.",
        },
      ],
    },
    {
      kind: "scorecard",
      num: "02",
      icon: "target",
      title: "Pick Your Niche",
      intro:
        "Instead of spending a week deciding — score any niche 1–5 on six questions and let the total tell you whether to walk in. Try it on the first idea that came to mind.",
      criteria: [
        { q: "Do they have money?", hint: "Are they already paying for tools, staff or ads?" },
        {
          q: "Does the problem hurt?",
          hint: "Is it costing them money or customers every month — not just mild annoyance?",
        },
        {
          q: "Can I reach the decision maker?",
          hint: "Does the owner answer a DM, or are there four layers in the way?",
        },
        { q: "Does it happen repeatedly?", hint: "Daily or weekly — not once a year?" },
        {
          q: "Does AI genuinely solve part of it?",
          hint: "Or is it an AI label on something a spreadsheet already does?",
        },
        {
          q: "Can I demo it without their access?",
          hint: "Can I build a working version on public or dummy data before we ever speak?",
        },
      ],
      totalLabel: "Total",
      emptyHint: "Score all six questions to see your verdict.",
      verdicts: [
        { min: 24, label: "Go — this niche deserves your first 50 prospects.", tone: "good" },
        {
          min: 18,
          label: "Possible — but fix the lowest-scoring question before you start.",
          tone: "mid",
        },
        { min: 0, label: "Don't waste your time here — find another one.", tone: "bad" },
      ],
    },
    {
      kind: "framework",
      num: "03",
      icon: "build",
      title: "Build the Demo",
      intro:
        "This is where Claude Code finally comes in — not to learn it, but to produce something you can show a client tomorrow.",
      rule: {
        label: "The 48-hour rule",
        text: "Your first demo should not take more than a day or two. If it takes longer you're building a product, not a demo. A demo's job is to open a conversation — not to be production ready.",
      },
      flow: ["Input", "AI", "Action", "Result"],
      exampleLabel: "Example",
      example:
        "An Instagram message from a patient (Input) → AI works out what they need and asks two qualifying questions (AI) → books the appointment in the calendar (Action) → the clinic gets a notification and the patient gets a confirmation (Result).",
      promptLabel: "Ready-to-use Claude Code prompt",
      prompt: PROMPT_EN,
    },
    {
      kind: "template",
      num: "04",
      icon: "launch",
      title: "Turn the Project Into an Offer",
      intro:
        "This is the most important step on the map. The exact same project sells or doesn't sell depending on how you say it.",
      templateLabel: "The template",
      template:
        "We help [customer type] achieve [result] without [the problem or the old way] using [the solution].",
      wrong: {
        label: "Wrong",
        text: "We build advanced AI agents using the latest models.",
        why: "You're talking about yourself and the technology. The client does not care which model you used — they care what changes on their side.",
      },
      right: {
        label: "Right",
        text: "We help clinics turn more Instagram enquiries into booked appointments, without a staff member chasing every person manually.",
        why: "A specific customer, a result they can measure themselves, and a pain they recognise without you explaining it.",
      },
      contrast: [
        { label: "Project", text: "What you built." },
        { label: "Offer", text: "Why someone should pay you." },
      ],
      closing: "Make this one of the ideas people associate with you: Project ≠ Offer.",
    },
    {
      kind: "tracker",
      num: "05",
      icon: "list",
      title: "Get Your First 50 Prospects",
      intro:
        "Not \"do outreach\". This is exactly what you do today: 50 names, one sheet, three sources.",
      quotas: [
        { source: "Instagram", count: 20 },
        { source: "LinkedIn", count: 15 },
        { source: "Google Maps / websites", count: 15 },
      ],
      totalLabel: "Total",
      columns: ["Business", "Contact", "Problem", "Message", "Follow-up", "Status"],
      downloadLabel: "Download the sheet (CSV)",
      fileName: "50-prospects.csv",
      note: "Don't look for 50 perfect prospects — look for 50 that exist. Filtering happens later, not now.",
    },
    {
      kind: "scripts",
      num: "06",
      icon: "chat",
      title: "The First Message",
      intro:
        "This is the difference between a message that gets read and one that gets deleted before the first line ends.",
      anti: {
        label: "Don't send this",
        text: "Hello, we are an AI agency specialising in innovative solutions…",
        why: "It's about you, there isn't one word specific to them, and it asks for their time before giving them anything.",
      },
      whyLabel: "Why it works",
      scripts: [
        {
          label: "1 — The ready demo",
          body: "Hi [name], I noticed you take bookings through Instagram. I built a small demo that replies to an enquiry and books the appointment automatically — I ran it on dummy data to see whether it would actually help you. Want me to send you a 60-second video?",
          why: "You already have something built, you're not asking for a meeting, and the closing question can be answered with one word.",
        },
        {
          label: "2 — The observation",
          body: "Hi [name], I sent an enquiry through your page on [day] and it's been [duration] with no reply — no criticism, this happens to every page under pressure. I'm working on something that replies within a minute and books the slot directly. Want me to show you how it would run on your case?",
          why: "You're naming a pain they actually lived, and handing them an excuse instead of blame — so the door doesn't shut on message one.",
        },
        {
          label: "3 — The number",
          body: "Hi [name], quick question: how many enquiries do you get a month, and how many turn into an actual appointment? I work with [customer type] on lifting that second number without increasing ad spend. If your rate is under [X]%, I can show you exactly where it's leaking.",
          why: "The question makes them think of a number, and when that number comes back weak it sells for you better than any pitch.",
        },
      ],
    },
    {
      kind: "days",
      num: "07",
      icon: "calendar",
      title: "Your First 7 Days",
      intro: "Day by day. Tick each one off as you finish it.",
      days: [
        { day: "Day 1", task: "Pick the niche — run the scorecard on 3 ideas and take the highest." },
        { day: "Day 2", task: "Define the single problem you'll solve, and write it in one sentence." },
        { day: "Day 3", task: "Build the demo with Claude Code — the 48-hour clock starts today." },
        { day: "Day 4", task: "Write the offer with the template, try 3 wordings, keep the clearest." },
        { day: "Day 5", task: "Collect 20 prospects in the sheet — not 50, just 20, so you move." },
        { day: "Day 6", task: "Send the first message to every one of them, personalised by at least one line." },
        { day: "Day 7", task: "Follow up with everyone who didn't reply — the real replies live in the follow-up." },
      ],
      progressLabel: "done",
      closing:
        "The goal of week one isn't a finished agency. It's your first real conversation with a client.",
    },
    {
      kind: "cta",
      num: "08",
      icon: "users",
      title: "What's Next — AI Business Academy",
      body: "You have the map now. The difference inside the Academy is that you don't walk it alone: a hands-on program that takes you step by step from choosing your service, to building the system, to getting clients, to closing and delivering — using the same systems and templates I actually run in my own agency.",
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
      button: "Join AI Business Academy",
      note: "First step: take your seat and start the 90-day plan.",
    },
  ],
};

export const aiAgency: Plan = {
  slug: "ai-agency",
  communityUrl: COMMUNITY_URL,
  ar,
  en,
};
