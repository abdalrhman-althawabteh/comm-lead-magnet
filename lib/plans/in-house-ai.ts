// ============================================================
// Plan 02 — مستشار الـAI الداخلي (In-house AI consultant)
// The roadmap behind the "علّق «ملف»" video CTA.
// Arabic is the primary voice here; English mirrors it.
// ============================================================

import type { Plan } from "./types";

const COMMUNITY_URL = "https://www.skool.com/ai-business-academy/about";

// The week-audit prompt. Lives up here because it's long enough to drown the
// section object it belongs to.
const PROMPT_AR = `أنا بشتغل [مسمّاك الوظيفي] بشركة بمجال [المجال]. بدي أعمل تدقيق لأسبوع شغلي وأطلع بأول مهمة أتمتها.

هاي كل المهام اللي بعملها بأسبوع عادي:
- [المهمة] — [كم مرة بالأسبوع] — [كم بتاخد وقت بالمرة]
- [المهمة] — [كم مرة بالأسبوع] — [كم بتاخد وقت بالمرة]
- [كمّل القائمة، حتى المهام الصغيرة]

قيود لازم تحترمها:
- الداتا الحساسة اللي ما بقدر أطلّعها برا الشركة: [اكتبها، أو اكتب «ما في»]
- الأدوات المسموحة عندنا: [مثلاً Excel، Outlook، Slack، Notion، ChatGPT]

المطلوب منك:
1. رتّب المهام حسب إجمالي الساعات بالشهر — مش حسب كم هي مزعجة.
2. لكل مهمة، احسب: لو الـAI طلع فيها غلط، مين بتأذى وقديش الضرر؟ (منخفض / متوسط / عالي)
3. اختار مهمة وحدة بس: أعلى ساعات مع أقل ضرر محتمل. واشرحلي ليش هي وليش مش اللي بعدها.
4. للمهمة اللي اخترتها، اكتبلي بالضبط: شو الـInput، شو بيعمله الـAI، شو المخرج، ووين بضل أنا بالمنتصف أراجع قبل ما يطلع لحدا.
5. اكتبلي طريقة أقيس فيها الوقت الحالي هذا الأسبوع، قبل ما أبني أي إشي.

قيد مهم: لا تقترح أي إشي بياخد مني أكثر من ساعتين بناء. أنا لسا عم أثبت الفكرة، مش عم أبني نظام.`;

const PROMPT_EN = `I work as a [your job title] at a company in [industry]. I want to audit a week of my work and come out with the first task to automate.

Here is everything I do in a normal week:
- [task] — [times per week] — [minutes each time]
- [task] — [times per week] — [minutes each time]
- [keep going, including the small stuff]

Constraints you must respect:
- Sensitive data I cannot send outside the company: [list it, or write "none"]
- Tools we're allowed to use: [e.g. Excel, Outlook, Slack, Notion, ChatGPT]

What I need from you:
1. Rank the tasks by total hours per month — not by how annoying they are.
2. For each one, judge: if the AI gets it wrong, who gets hurt and how badly? (low / medium / high)
3. Pick exactly one task: the most hours with the least possible harm. Tell me why it beat the runner-up.
4. For that task, spell out: what the input is, what the AI does, what comes out, and exactly where I stay in the loop and review before anything reaches another person.
5. Give me a way to measure the current time cost this week, before I build anything.

Hard constraint: don't propose anything that takes me more than two hours to build. I'm proving the idea, not building a system.`;

const ar: Plan["ar"] = {
  metaTitle: "خطة: كون مستشار الـAI جوّا شركتك",
  metaDescription:
    "الخريطة الكاملة بـ8 خطوات: كيف تدقّق شغلك، تختار أول مهمة تأتمتها، تثبت الوفر بالأرقام، تخلي شغلك مرئي، وتقترح دور «مستشار AI داخلي» على مديرك خلال 7 أيام.",
  eyebrow: "الخطة — 02",
  titlePre: "الفرصة الجاية مش برّا الشركات — هي",
  titleMark: "جوّا",
  titlePost: "الشركة اللي إنت فيها.",
  subtitle:
    "كل شركة هلأ عم تحاول تعرف وين تحط الـAI بشغلها. بتجيب مستشارين من برا — بس هدول ما بعرفوا كيف الشغل ماشي جوّا، ولا وين الاختناقات، ولا شو الأنظمة اللي الشركة معتمدة عليها. إنت بتعرف. هاي الخريطة بتحوّل هالمعرفة لدور فعلي براتب.",
  meta: ["8 خطوات", "قراءة 10 دقائق", "تنفيذ 7 أيام", "مجاني بالكامل"],
  navCta: "المجتمع",
  teaser: {
    text: "هاي الخريطة مجانية بالكامل — اقرأها وطبّقها بدون ما تدفع ولا دولار. وإذا بدك تتعلّم تبني الحلول نفسها، هذا اللي عاملينه جوّا AI Business Academy.",
    points: ["كورسات بناء كاملة", "مكالمة تنفيذ أسبوعية", "قوالب وسكربتات جاهزة"],
    button: "شوف المجتمع",
  },
  footerCta: "شوف AI Business Academy",
  sections: [
    {
      kind: "cards",
      num: "01",
      icon: "target",
      title: "ليش هذا الدور صار موجود",
      intro:
        "شركة Chegg كانت تبيع مساعدة بالواجبات للطلاب — بزنس ثابت ومربح لسنين. إجا ChatGPT، وبسنة وحدة سهمهم نزل تقريباً النص. الدرس مش إنه الـAI بياخد الوظايف — الدرس إنه شخص واحد بيعرف يستخدم الـAI صار يعمل شغل كان بده 3 لـ5 أشخاص. والشركات فهمت هذا وبطّلت تدفع لوكالات برّا: بدها تعمله جوّا. الفرق بين الشخص اللي بينفّذ والشخص اللي بيقرر شو ينفّذ هو نفس الفرق بين الصيدلي والدكتور — الصيدلي بيعطيك اللي طلبته، والدكتور بيقرر شو بتحتاج أصلاً. والدكتور هو اللي بيتدفعله. هدول أول ثلاث مشاريع بتقدر تبدأ فيهم بكرا — اختار واحد بس.",
      labels: {
        buyer: "مين بستفيد؟",
        problem: "الوضع الحالي",
        result: "النتيجة بالأرقام",
        demo: "شو تبني بالضبط",
        pitch: "كيف تحكيها لمديرك",
      },
      cards: [
        {
          title: "التقرير الأسبوعي",
          buyer: "إنت ومديرك المباشر، وأي حدا بيستنى هذا التقرير عشان يقرر.",
          problem:
            "بتقعد ساعتين كل أسبوع تجمّع أرقام من كذا مكان، تنسخها بجدول، وتكتب نفس الملخص بصياغة جديدة.",
          result: "من ساعتين بالأسبوع لعشر دقائق — يعني تقريباً 100 ساعة بالسنة رجعت للفريق.",
          demo:
            "تحط الداتا الخام بملف واحد، والـAI بيطلّع منه الملخص والمقارنة مع الأسبوع اللي قبله وأهم 3 ملاحظات — وإنت بتراجع قبل ما يطلع.",
          pitch:
            "«التقرير الأسبوعي صار جاهز خلال 10 دقايق بدل ساعتين، ونفس الصيغة اللي متعوّدين عليها.»",
        },
        {
          title: "فرز الإيميل والتذاكر",
          buyer: "أي فريق عنده inbox مشترك: دعم، مبيعات، موارد بشرية، تشغيل.",
          problem:
            "الرسايل بتتكدّس، الفرز بيصير يدوي، والرسالة المهمة بتضيع بين خمسين رسالة عادية.",
          result: "وقت أول رد بينزل من ساعات لدقائق، وما بيضيع ولا طلب عاجل.",
          demo:
            "كل رسالة جديدة بتنقرأ، بينتحدد نوعها وأولويتها والقسم المسؤول، وبينكتب مسودة رد جاهزة — ما بتنبعت إلا لما حدا يوافق عليها.",
          pitch:
            "«صار عندنا فرز تلقائي للـinbox، وأول رد بيوصل خلال دقائق بدل نص يوم.»",
        },
        {
          title: "البحث والتحضير",
          buyer: "أي حدا بيحضّر لاجتماعات عملاء أو عروض أو مقارنات سوق.",
          problem:
            "قبل كل اجتماع بتضيع ساعة ونص تدوّر على معلومات مبعثرة وتجمّعها بصفحة.",
          result: "التحضير بيصير 10 دقائق، وبنفس الشكل الموحّد كل مرة.",
          demo:
            "بتحط اسم العميل والرابط، والـAI بيطلّع صفحة وحدة: مين هم، شو بيعملوا، آخر أخبارهم، و5 أسئلة تسألهم إياها بالاجتماع.",
          pitch:
            "«كل الفريق صار بيدخل الاجتماعات محضّر بنفس المستوى، وبربع الوقت.»",
        },
      ],
    },
    {
      kind: "scorecard",
      num: "02",
      icon: "list",
      title: "خطوة 1 — دقّق شغلك إنت",
      intro:
        "لا تبدأ بإصلاح الشركة كلها. ابدأ بشغلك إنت. اكتب كل مهمة بتعملها بأسبوع عادي، وبعدين مرّر كل مهمة على الستة أسئلة هاي. أغلب الناس بتختار المهمة الأكثر إزعاج — وهاي غلط. المهمة الصح هي اللي بتاكل ساعات حقيقية، ولو الـAI غلط فيها ما بصير كارثة.",
      criteria: [
        {
          q: "بتاكل ساعات كل أسبوع؟",
          hint: "ساعة فأكثر بالأسبوع — مش 10 دقايق مرة بالشهر.",
        },
        {
          q: "بتتكرر بنفس الشكل؟",
          hint: "نفس الخطوات كل مرة تقريباً، مش كل مرة حالة مختلفة تماماً؟",
        },
        {
          q: "لو الـAI غلط، ما بصير ضرر؟",
          hint: "5 يعني ولا حدا بتأذى وبتصلحها بدقيقة. 1 يعني بتوصل لعميل أو لقرار مالي.",
        },
        {
          q: "بتقدر تراجع المخرج قبل ما يطلع؟",
          hint: "في نقطة إنت بتضغط فيها «موافق» قبل ما يشوفه حدا تاني؟",
        },
        {
          q: "الداتا متاحة بدون صلاحيات حساسة؟",
          hint: "بتقدر تشتغل عليها أو على نسخة وهمية منها بدون ما تكسر أي سياسة؟",
        },
        {
          q: "في رقم تقدر تقيس فيه؟",
          hint: "دقائق، عدد رسايل، عدد أيام — أي إشي بتقدر تكتبه قبل وبعد.",
        },
      ],
      totalLabel: "المجموع",
      emptyHint: "قيّم الستة أسئلة عشان تطلعلك النتيجة.",
      verdicts: [
        {
          min: 24,
          label: "هاي هي — ابدأ فيها هذا الأسبوع وقيس وقتها الحالي اليوم.",
          tone: "good",
        },
        {
          min: 16,
          label: "صالحة، بس قلّل الطموح — أتمت جزء منها بس، مش كلها.",
          tone: "mid",
        },
        {
          min: 0,
          label: "مش هاي. ارجع لقائمتك واختار وحدة ثانية — البداية الغلط بتحرقلك أول محاولة.",
          tone: "bad",
        },
      ],
    },
    {
      kind: "framework",
      num: "03",
      icon: "build",
      title: "خطوة 2 — أتمتها وأثبتها بالأرقام",
      intro:
        "الساعات اللي وفّرتها هي الإثبات تبعك. بس ما بتقدر تحكي «وفّرت ساعتين» إذا ما كنت عارف كم كانت بتاخد قبل. هاي الخطوة اللي أغلب الناس بتنساها، وبعدين ما بضل معهم إشي يحكوه.",
      rule: {
        label: "قِس قبل ما تبني",
        text: "قبل ما تفتح أي أداة، شغّل تايمر على المهمة مرة أو مرتين واكتب الرقم. بدون رقم «قبل»، ما في إثبات «بعد» — بيضل كلام. وهاي بتاخد منك خمس دقايق، مقابل رقم بتستخدمه طول السنة.",
      },
      flow: ["قِس الوقت الحالي", "ابنِ أبسط نسخة", "شغّلها أسبوع كامل", "قِس الوقت الجديد"],
      exampleLabel: "مثال",
      example:
        "التقرير الأسبوعي كان بياخد ساعتين كل أسبوع (قِست الوقت يوم الخميس). بنيت نسخة بسيطة بساعة ونص. شغّلتها 4 أسابيع. صار بياخد 10 دقائق. يعني 1 ساعة و50 دقيقة × 52 أسبوع = تقريباً 95 ساعة بالسنة. هذا الرقم هو اللي بتحكيه — مش اسم الأداة اللي استخدمتها.",
      promptLabel: "Prompt جاهز لتدقيق أسبوعك",
      prompt: PROMPT_AR,
    },
    {
      kind: "tracker",
      num: "04",
      icon: "analytics",
      title: "سجّل الوفر من أول يوم",
      intro:
        "جدول واحد بتحدّثه كل مرة تأتمت إشي. بعد شهرين، هذا الجدول هو اللي بتحطه قدام مديرك — مش ذاكرتك. ابدأ بتعبئة عمود «المهمة» و«الوقت قبل» لهاي المهام، حتى لو لسا ما أتمتّ ولا وحدة.",
      quotas: [
        { source: "تقارير ومتابعات", count: 3 },
        { source: "إيميل وتواصل", count: 4 },
        { source: "بيانات وجداول", count: 3 },
        { source: "بحث وتحضير", count: 2 },
      ],
      totalLabel: "المجموع",
      columns: [
        "المهمة",
        "كل قديش بتتكرر",
        "الوقت قبل",
        "الوقت بعد",
        "الوفر بالأسبوع",
        "الوفر بالسنة",
      ],
      downloadLabel: "نزّل الجدول (CSV)",
      fileName: "ai-savings-tracker.csv",
      note: "عبّي عمود «الوقت قبل» قبل ما تبني أي إشي. هذا العمود هو اللي بيصير رقمك الكبير بالخطوة الأخيرة.",
    },
    {
      kind: "scripts",
      num: "05",
      icon: "chat",
      title: "خطوة 3 — خلّي شغلك مرئي",
      intro:
        "لو حدا ما شاف الشغل، ما بتحسب. اعرض اللي عملته بالاجتماع الأسبوعي، اعرض تساعد زميلك بأكثر مهمة بتزعجه، ووثّق كل إشي. بس الطريقة اللي بتحكي فيها بتفرق أكثر من الشغل نفسه.",
      anti: {
        label: "لا تحكي هيك",
        text: "استخدمت ChatGPT وعملت أوتوميشن للتقرير.",
        why: "حكيت عن الأداة. مديرك ما بيهمه أي أداة استخدمت — بيهمه شو تغيّر بالشغل، وكم كلّفنا هذا قبل، وكم صار يكلّفنا هلأ.",
      },
      whyLabel: "ليش ماشية",
      scripts: [
        {
          label: "1 — العرض بالاجتماع الأسبوعي",
          body: "بدي آخذ دقيقتين بس. التقرير الأسبوعي كان بياخد مني [ساعتين] كل أسبوع. من [3] أسابيع صار بياخد [10 دقايق] وبنفس الصيغة — بتقدروا تقارنوا آخر ثلاث نسخ وتشوفوا. يعني هذا وفّر علينا [95 ساعة] بالسنة. بحب أعرضه عليكم بـ60 ثانية، وإذا بتحبوا بعملها لتقرير [اسم فريق تاني] كمان.",
          why: "بلّشت بالرقم مش بالأداة، عطيتهم طريقة يتأكدوا فيها بنفسهم، وسكّرت بعرض بيوسّع الشغل بدل ما تستنى حدا يطلب منك.",
        },
        {
          label: "2 — رسالة لزميل",
          body: "مرحبا [الاسم]، شفتك بتقضي وقت طويل على [المهمة] كل أسبوع. عملت شي شبيه لحالي وصار بياخد مني [10 دقايق] بدل [ساعتين]. بتحب أجرّبه على حالتك؟ بس بدي منك مثال أو مثالين حقيقيين، وبرجعلك فيهم بكرا — وإذا ما ظبط ما خسرنا إشي.",
          why: "طلبك صغير ومحدد، والمخاطرة عليه صفر. وكل زميل بتساعده بيصير مثال ثاني باسمك لما تيجي تطلب الدور.",
        },
        {
          label: "3 — رسالة لمديرك",
          body: "مرحبا [الاسم]، حبيت أعلمك بإشي: قبل التقرير الربعي هالمرة وفّرنا [8 ساعات] لأني أتمتت جمع الأرقام والمقارنات. عاملها موثّقة بصفحة وحدة عشان أي حدا بالفريق يقدر يستخدمها. بشتغل هلأ على [المهمة الجاية] وبتوقع توفّر شبيه. بحب آخذ 15 دقيقة معك الأسبوع الجاي أوريك الأرقام كلها.",
          why: "ربطت الشغل بحدث الشركة بيهتم فيه، وثّقت عشان تصير مرجع مش بطل، وطلبت اجتماع قصير برقم جاهز — هذا اللي بيفتحلك الخطوة الرابعة.",
        },
      ],
    },
    {
      kind: "template",
      num: "06",
      icon: "spark",
      title: "خطوة 4 — من إزعاج لاختناق، ولدور رسمي",
      intro:
        "توفير ساعات على فريقك بيخليك مفيد. إزالة الاختناق اللي البزنس كله واقف عنده هو اللي بيخليك ضروري. أعد نفس التدقيق تبع الخطوة 1 — بس هالمرة على الشركة كلها، وبسؤال مختلف: لو تضاعف عدد عملائنا بكرا، شو أول إشي بينكسر؟ هذاك هو مشروعك الجاي. وبعدين بتجمع كل أرقامك برقم واحد وبتقترح الدور.",
      templateLabel: "قالب اقتراح الدور",
      template:
        "عبر [5] أتمتات شغّالة من [6] شهور، رجّعت للفريق [220 ساعة] بالسنة — يعني تقريباً [موظف بدوام كامل]. وأزلت [الاختناق] اللي كان بيأخّر [النتيجة]. بقترح دور [مستشار AI داخلي] بنسبة [50%] من وقتي، مع هدف واضح: [الرقم المستهدف] خلال [90 يوم].",
      wrong: {
        label: "مثال غلط",
        text: "بحب أشتغل أكثر على مواضيع الـAI، في مجال أتفرّغ لها؟",
        why: "هذا طلب معروف. بتحط مديرك بموقف إنه يعطيك إشي بدون ما ياخد إشي، وبأول ضغط شغل بينسحب الكلام.",
      },
      right: {
        label: "مثال صح",
        text: "عبر 5 أتمتات شغّالة من 6 شهور، رجّعت للفريق 220 ساعة بالسنة — يعني تقريباً موظف بدوام كامل. بقترح أتفرّغ 50% من وقتي لهذا الشغل، بهدف 500 ساعة إضافية خلال 90 يوم، وبتقرير شهري بالأرقام.",
        why: "هذا مش طلب — هذا عرض استثمار برقم قبل ورقم بعد وسقف زمني. مديرك بيقدر ياخده لمديره كما هو.",
      },
      contrast: [
        { label: "إزعاج", text: "بياكل ساعات من يومك — وحلّه بيخليك مفيد." },
        { label: "اختناق", text: "بيوقف نمو الشركة — وحلّه بيخليك ضروري." },
      ],
      closing:
        "الأرقام مش نظرية: بمسح IBM على 2000 رئيس تنفيذي، 76% من الشركات صار عندها مسؤول AI بشكل ما — بعد ما كان الرقم 26% قبل سنة. والناس اللي عندهم مهارات AI بياخدوا تقريباً 56% أكثر من زميلهم بنفس الوظيفة بالضبط. الدور موجود، بس أغلبه ما بينحط على LinkedIn — بينخلق من جوّا.",
    },
    {
      kind: "days",
      num: "07",
      icon: "calendar",
      title: "خطة أول 7 أيام",
      intro: "يوم بيوم. علّم على كل يوم لما تخلّصه.",
      days: [
        {
          day: "اليوم 1",
          task: "اكتب كل مهمة بتعملها بأسبوع عادي — حتى الصغيرة. مع كم مرة وكم وقت.",
        },
        {
          day: "اليوم 2",
          task: "مرّر أعلى 5 مهام على الـScorecard، واختار وحدة بس. وشغّل تايمر عليها اليوم واكتب الرقم.",
        },
        {
          day: "اليوم 3",
          task: "ابنِ أبسط نسخة بتشتغل — ساعتين كحد أقصى. لا تحسّنها، خليها تشتغل بس.",
        },
        {
          day: "اليوم 4",
          task: "شغّلها على شغل حقيقي وإنت بتراجع المخرج. صلّح اللي بيطلع غلط.",
        },
        {
          day: "اليوم 5",
          task: "عبّي أول سطر بجدول الوفر: الوقت قبل، الوقت بعد، الوفر بالسنة.",
        },
        {
          day: "اليوم 6",
          task: "اعرضها بالاجتماع أو ابعتها لزميل — استخدم السكربت رقم 1 أو 2 بالخطوة 3.",
        },
        {
          day: "اليوم 7",
          task: "اسأل السؤال الكبير: لو تضاعف عدد عملائنا بكرا شو أول إشي بينكسر؟ اكتب الجواب — هذا مشروعك الجاي.",
        },
      ],
      progressLabel: "خلّصت",
      closing:
        "هدف الأسبوع الأول مش تصير مستشار AI. هدفك يصير معك رقم واحد حقيقي تحكيه لحدا.",
    },
    {
      kind: "cta",
      num: "08",
      icon: "users",
      title: "وبعدين؟ — AI Business Academy",
      body: "الخريطة كلها فوق مجانية، وبتقدر تمشي فيها لحالك. بس في نقطة وحدة بتوقف عندها الناس: إنك تعرف تبني الحل فعلياً. لو ما قدرت تبني، باقي الخطوات ما بتنفع. جوّا الأكاديمية في كورسات كاملة بتمشّيك من الصفر: كيف تستخدم الـAI لحل مشكلة حقيقية، أي أدوات، وكيف تبني وتشغّل — بنفس الأنظمة اللي بستخدمها فعلياً بشغلي.",
      bullets: [
        "كورسات بناء من الصفر — بدون خلفية تقنية",
        "مسار Claude Code ومسار AI Automation",
        "قوالب وأتمتات جاهزة تنسخها وتشغّلها",
        "طريقة تدقيق الشغل وتحويله لمشاريع",
        "سكربتات العرض على المدير والفريق",
        "مكالمة تنفيذ جماعية كل أسبوع",
        "كل الموارد اللي طلّعتها مجاناً بمكان واحد",
        "دعم مباشر داخل المجتمع",
      ],
      fit: {
        goodLabel: "مناسب لك إذا",
        good: "عندك وظيفة وبدك تصير شخص الـAI بفريقك، ومستعد تطبّق كل أسبوع.",
        badLabel: "مش مناسب لك إذا",
        bad: "بدك إشي جاهز بدون ما تبني، أو ما عندك وقت ثابت للتنفيذ.",
      },
      button: "ادخل AI Business Academy",
      note: "بتشتغل بمجال منظّم أو ما في AI مسموح بشغلك؟ لا ترمي داتا حساسة على أي أداة، ولا تأتمت إشي بدون إذن. بس هذا ما بيمنعك تكون شخص الـAI بفريقك — اشتغل على بيانات وهمية بنفس شكل شغلك، ونفس الخطوات الأربعة بتضل تنطبق.",
    },
  ],
};

const en: Plan["en"] = {
  metaTitle: "The In-House AI Consultant Plan",
  metaDescription:
    "The full 8-step roadmap: audit your own job, pick the first task to automate, prove the savings in numbers, make the work visible, and propose the in-house AI consultant role to your manager in 7 days.",
  eyebrow: "Plan — 02",
  titlePre: "The next opportunity isn't outside companies — it's",
  titleMark: "inside",
  titlePost: "the one you already work for.",
  subtitle:
    "Every company is trying to figure out where AI fits. They hire outside consultants — but those consultants don't know how the work actually flows, where the bottlenecks are, or what systems the company runs on. You do. This map turns that knowledge into a real, paid role.",
  meta: ["8 steps", "10 min read", "7 days to execute", "Completely free"],
  navCta: "Community",
  teaser: {
    text: "This map is completely free — read it and run it without paying a thing. If you want to learn how to actually build the solutions, that's what we do inside AI Business Academy.",
    points: ["Full build courses", "Weekly execution call", "Ready templates and scripts"],
    button: "See the community",
  },
  footerCta: "See AI Business Academy",
  sections: [
    {
      kind: "cards",
      num: "01",
      icon: "target",
      title: "Why This Role Exists Now",
      intro:
        "Chegg sold homework help to students — a stable, profitable business for years. ChatGPT showed up, and within a year their stock had lost roughly half its value. The lesson isn't that AI takes jobs. It's that one person who knows how to use AI now does the work that used to take three to five people. Companies figured that out and stopped paying outside agencies: they want it in-house. The gap between the person who builds and the person who decides what to build is the gap between a pharmacist and a doctor — the pharmacist hands you what you asked for, the doctor works out what you actually need. The doctor is the one who gets paid. Here are the first three projects you can start tomorrow — pick one.",
      labels: {
        buyer: "Who benefits?",
        problem: "How it works today",
        result: "The result, in numbers",
        demo: "What you actually build",
        pitch: "How you tell your manager",
      },
      cards: [
        {
          title: "The weekly report",
          buyer: "You, your manager, and anyone waiting on that report to decide something.",
          problem:
            "Two hours every week pulling numbers from several places, pasting them into a sheet, and rewriting the same summary.",
          result: "Two hours a week down to ten minutes — roughly 100 hours a year back to the team.",
          demo:
            "Drop the raw data into one file; the AI produces the summary, the comparison against last week, and the top three observations — with you reviewing before it goes out.",
          pitch:
            "\"The weekly report now takes 10 minutes instead of 2 hours, in the exact format we already use.\"",
        },
        {
          title: "Email and ticket triage",
          buyer: "Any team with a shared inbox: support, sales, HR, ops.",
          problem:
            "Messages pile up, sorting is manual, and the one urgent message gets buried under fifty routine ones.",
          result: "First-response time drops from hours to minutes, and nothing urgent slips through.",
          demo:
            "Every new message gets read, tagged by type, priority and owning team, and a draft reply is written — nothing sends until a human approves it.",
          pitch:
            "\"The inbox sorts itself now, and first response is minutes instead of half a day.\"",
        },
        {
          title: "Research and prep",
          buyer: "Anyone prepping for client meetings, pitches, or market comparisons.",
          problem:
            "An hour and a half before every meeting hunting down scattered information and assembling it into a page.",
          result: "Prep drops to 10 minutes, in the same consistent format every time.",
          demo:
            "Give it the client name and a link; it returns one page: who they are, what they do, their recent news, and five questions to ask in the meeting.",
          pitch:
            "\"The whole team walks into meetings equally prepared, in a quarter of the time.\"",
        },
      ],
    },
    {
      kind: "scorecard",
      num: "02",
      icon: "list",
      title: "Step 1 — Audit Your Own Job",
      intro:
        "Don't start by fixing the whole company. Start with your own work. Write down every task you do in a normal week, then run each one through these six questions. Most people pick the most annoying task — that's the wrong one. The right one eats real hours, and if the AI gets it a little wrong, nobody gets hurt.",
      criteria: [
        { q: "Does it eat hours every week?", hint: "An hour or more per week — not ten minutes once a month." },
        {
          q: "Does it repeat the same way?",
          hint: "Roughly the same steps each time, rather than a completely different situation every time?",
        },
        {
          q: "If the AI gets it wrong, is the damage low?",
          hint: "5 means nobody is hurt and you fix it in a minute. 1 means it reaches a customer or a financial decision.",
        },
        {
          q: "Can you review the output before it ships?",
          hint: "Is there a point where you click \"approve\" before anyone else sees it?",
        },
        {
          q: "Is the data available without sensitive access?",
          hint: "Can you work on it — or on a dummy copy — without breaking any policy?",
        },
        {
          q: "Is there a number you can measure?",
          hint: "Minutes, message counts, days — anything you can write down before and after.",
        },
      ],
      totalLabel: "Total",
      emptyHint: "Score all six questions to get your verdict.",
      verdicts: [
        { min: 24, label: "This is the one — start it this week and measure its current time cost today.", tone: "good" },
        { min: 16, label: "Workable, but shrink the ambition — automate part of it, not all of it.", tone: "mid" },
        {
          min: 0,
          label: "Not this one. Go back to your list and pick another — a bad first pick burns your first attempt.",
          tone: "bad",
        },
      ],
    },
    {
      kind: "framework",
      num: "03",
      icon: "build",
      title: "Step 2 — Automate It and Prove It in Numbers",
      intro:
        "The hours you saved are your proof. But you can't say \"I saved two hours\" if you never knew what it cost before. This is the step most people skip, and then they have nothing to show.",
      rule: {
        label: "Measure before you build",
        text: "Before you open a single tool, run a timer on the task once or twice and write the number down. Without a \"before\" number there is no \"after\" proof — it stays talk. Five minutes of work for a number you'll use all year.",
      },
      flow: ["Measure the current cost", "Build the simplest version", "Run it for a full week", "Measure the new cost"],
      exampleLabel: "Example",
      example:
        "The weekly report took two hours every week (timed on a Thursday). I built a simple version in ninety minutes. I ran it for four weeks. It now takes ten minutes. That's 1h50m × 52 weeks ≈ 95 hours a year. That number is what you say — not the name of the tool you used.",
      promptLabel: "A ready prompt to audit your week",
      prompt: PROMPT_EN,
    },
    {
      kind: "tracker",
      num: "04",
      icon: "analytics",
      title: "Track The Savings From Day One",
      intro:
        "One sheet you update every time you automate something. Two months from now, that sheet is what you put in front of your manager — not your memory. Start by filling in \"task\" and \"time before\" for these, even if you haven't automated a single one yet.",
      quotas: [
        { source: "Reports and follow-ups", count: 3 },
        { source: "Email and comms", count: 4 },
        { source: "Data and spreadsheets", count: 3 },
        { source: "Research and prep", count: 2 },
      ],
      totalLabel: "Total",
      columns: ["Task", "How often", "Time before", "Time after", "Saved per week", "Saved per year"],
      downloadLabel: "Download the sheet (CSV)",
      fileName: "ai-savings-tracker.csv",
      note: "Fill in \"time before\" prior to building anything. That column is what becomes your headline number in the last step.",
    },
    {
      kind: "scripts",
      num: "05",
      icon: "chat",
      title: "Step 3 — Make The Work Visible",
      intro:
        "If nobody saw it, it didn't count. Demo what you built in the weekly meeting, offer to fix a coworker's most annoying task, and document everything. But how you say it matters more than the work itself.",
      anti: {
        label: "Don't say this",
        text: "I used ChatGPT and automated the report.",
        why: "You talked about the tool. Your manager doesn't care which tool — they care what changed in the business, what it used to cost, and what it costs now.",
      },
      whyLabel: "Why it works",
      scripts: [
        {
          label: "1 — The weekly meeting demo",
          body: "Two minutes, that's all. The weekly report used to take me [2 hours] every week. For the last [3] weeks it's taken [10 minutes], in the same format — compare the last three versions and you'll see. That's [95 hours] a year back. I'd like to show it in 60 seconds, and if it's useful I can do the same for [another team]'s report.",
          why: "You led with the number, not the tool, gave them a way to verify it themselves, and closed by expanding the work instead of waiting to be asked.",
        },
        {
          label: "2 — Message to a coworker",
          body: "Hey [name], I've seen you spend a lot of time on [task] every week. I built something similar for myself and it now takes me [10 minutes] instead of [2 hours]. Want me to try it on yours? I just need one or two real examples and I'll come back tomorrow — if it doesn't work, we've lost nothing.",
          why: "The ask is small and specific and the risk is zero. Every coworker you help becomes another example with your name on it when you ask for the role.",
        },
        {
          label: "3 — Message to your manager",
          body: "Hey [name], quick heads-up: we saved [8 hours] before this quarterly report because I automated the number-pulling and comparisons. I've documented it on one page so anyone on the team can use it. I'm working on [next task] next and expect a similar saving. I'd like 15 minutes next week to walk you through the numbers.",
          why: "You tied the work to an event the company cares about, documented it so you're a resource rather than a hero, and asked for a short meeting with the number already in hand — that's what opens step four.",
        },
      ],
    },
    {
      kind: "template",
      num: "06",
      icon: "spark",
      title: "Step 4 — From Annoyance to Constraint",
      intro:
        "Saving your team hours makes you helpful. Removing the bottleneck the whole business is stuck behind makes you necessary. Run the step-1 audit again — but on the entire business, and with a different question: if we doubled our customers tomorrow, what breaks first? That's your next project. Then you roll all your numbers into one and propose the role.",
      templateLabel: "The role proposal template",
      template:
        "Across [5] automations running for [6] months, I've given the team back [220 hours] a year — roughly [one full-time hire]. And I removed [the bottleneck] that was delaying [the outcome]. I'm proposing an [in-house AI consultant] role at [50%] of my time, with one clear target: [the number] within [90 days].",
      wrong: {
        label: "The wrong version",
        text: "I'd like to work more on AI stuff — is there room for me to focus on that?",
        why: "That's asking for a favour. It puts your manager in the position of giving you something for nothing, and the first time work gets busy, it quietly disappears.",
      },
      right: {
        label: "The right version",
        text: "Across 5 automations running for 6 months, I've given the team back 220 hours a year — roughly one full-time hire. I'm proposing I dedicate 50% of my time to this work, targeting another 500 hours within 90 days, with a monthly report on the numbers.",
        why: "That isn't a request — it's an investment case with a before number, an after number, and a deadline. Your manager can take it to their manager as-is.",
      },
      contrast: [
        { label: "An annoyance", text: "Eats hours out of your day — fixing it makes you helpful." },
        { label: "A constraint", text: "Caps the company's growth — fixing it makes you necessary." },
      ],
      closing:
        "The numbers aren't theoretical: in an IBM survey of 2,000 CEOs, 76% of companies now have some form of chief AI officer — up from 26% a year earlier. And people with AI skills earn roughly 56% more than the coworker sitting next to them doing the exact same job. The role exists — it just mostly isn't posted on LinkedIn. It gets created from the inside.",
    },
    {
      kind: "days",
      num: "07",
      icon: "calendar",
      title: "Your First 7 Days",
      intro: "Day by day. Check each one off as you finish it.",
      days: [
        { day: "Day 1", task: "Write down every task you do in a normal week — including the small ones. With how often and how long." },
        { day: "Day 2", task: "Run your top 5 tasks through the scorecard and pick exactly one. Time it today and write the number down." },
        { day: "Day 3", task: "Build the simplest version that works — two hours maximum. Don't polish it, just make it run." },
        { day: "Day 4", task: "Run it on real work with you reviewing every output. Fix what comes out wrong." },
        { day: "Day 5", task: "Fill in the first row of your savings sheet: time before, time after, saved per year." },
        { day: "Day 6", task: "Demo it in a meeting or send it to a coworker — use script 1 or 2 from step 3." },
        { day: "Day 7", task: "Ask the big question: if we doubled our customers tomorrow, what breaks first? Write the answer down — that's your next project." },
      ],
      progressLabel: "Done",
      closing: "The goal of week one isn't to become an AI consultant. It's to have one real number you can say out loud.",
    },
    {
      kind: "cta",
      num: "08",
      icon: "users",
      title: "What's Next? — AI Business Academy",
      body: "Everything above is free and you can run it on your own. But there's one point where people stall: actually being able to build the solution. If you can't build, none of the other steps matter. Inside the academy there are full courses that take you from zero: how to use AI to solve a real problem, which tools, and how to build and ship — the same systems I actually use in my own work.",
      bullets: [
        "Build courses from zero — no technical background needed",
        "A Claude Code track and an AI Automation track",
        "Templates and automations you can copy and run",
        "How to audit work and turn it into projects",
        "Scripts for pitching your manager and your team",
        "A group execution call every week",
        "Every free resource I've ever released, in one place",
        "Direct support inside the community",
      ],
      fit: {
        goodLabel: "It's for you if",
        good: "You have a job, you want to become the AI person on your team, and you'll actually do the work every week.",
        badLabel: "It's not for you if",
        bad: "You want something finished without building it, or you have no consistent time to execute.",
      },
      button: "Join AI Business Academy",
      note: "Work in a regulated industry, or AI isn't allowed at your job? Don't throw sensitive data at any tool, and don't automate anything without permission. But none of that stops you from being the AI person on your team — build on dummy data shaped like your real work, and the same four steps still apply.",
    },
  ],
};

export const inHouseAi: Plan = {
  slug: "in-house-ai",
  communityUrl: COMMUNITY_URL,
  ar,
  en,
};
