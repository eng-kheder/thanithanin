import {
  Pill,
  ClipboardList,
  ScanLine,
  CalendarClock,
  ShieldCheck,
  Receipt,
  Ban,
  Wallet,
  BarChart3,
  Boxes,
  AlertCircle,
  Hash,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { LandingContent } from "@/components/landing/LandingPage";

/**
 * Thani Pharma landing-page content. Edit this file to change anything
 * about the Pharma landing page — copy, features, links. The Market and
 * Enterprise landing pages have their own separate content files and are
 * not affected by changes here.
 */
const PHARMA: Record<Locale, LandingContent> = {
  ar: {
    variant: "pharma",
    hero: {
      eyebrow: "نظام إدارة الصيدليات",
      titleAr: "ثاني فارما",
      titleEn: "Thani Pharma",
      tagline:
        "نظام صيدلية يفهم إيقاع عملك اليومي — من استلام الدفعة حتى صرفها للمريض.",
      description:
        "ثاني فارما نظام متكامل لإدارة الصيدليات يجمع المخزون، تتبّع أرقام الدفعات، الصلاحيات، والفوترة الإلكترونية في تجربة استخدام واحدة. صُمّم بناءً على واقع عمل الصيدليات السعودية، ومتطلبات الجهات التنظيمية.",
      primaryCta: { label: "اطلب عرضاً تقديمياً", href: "#contact" },
      secondaryCta: { label: "اكتشف المميزات", href: "#features" },
    },
    problem: {
      eyebrow: "ما الذي نحلّه؟",
      title: "مشكلات تعرفها كل صيدلية",
      description:
        "جمعنا أكثر التحدّيات تكراراً في إدارة الصيدليات، وبَنَينا الحلّ حولها لا حول قائمة ميزات نظرية.",
      pains: [
        "بيع أدوية بأرقام تشغيلية أو دفعات مسحوبة من هيئة الغذاء والدواء — مخاطر صحّية وقانونية مكتوبة على الصيدلية.",
        "أصناف منتهية الصلاحية تُكتشف بعد فوات الأوان، وخسائر مخزون متكرّرة في نهاية كل سنة.",
        "بيع أدوية مراقبة بدون توثيق صحيح يُعرّض الصيدلية لمخالفات تنظيمية مكلفة.",
        "أرباح وهمية على الورق بسبب احتساب الإيجار والمصاريف عند الدفع لا عند الاستحقاق.",
        "ضياع وقت الكاشير في البحث عن السعر، البديل، أو رقم دفعة معيّن.",
        "تعدّد الفروع بدون رؤية موحّدة للمخزون والمبيعات يصنع جزراً معلوماتية.",
      ],
    },
    features: {
      eyebrow: "المميزات الأساسية",
      title: "كل ما تحتاجه صيدليتك في نظام واحد",
      description:
        "ميزات مدروسة عملياً، مرتّبة حسب أولويّة استخدامها اليومي على المنضدة، في المخزون، وعلى المستوى الإداري.",
      cols: 3,
      items: [
        {
          icon: ScanLine,
          title: "نقطة بيع سريعة",
          body: "بحث ذكي بالاسم التجاري، العلمي، أو الباركود. شاشة كاشير مهيّأة للسرعة وقابلة للاختصارات.",
        },
        {
          icon: Hash,
          title: "تتبّع أرقام الدفعات",
          body: "كل دفعة لها رقمها، مورّدها، تاريخ صلاحيتها، وكمّيتها المستقلّة. تتبّع كامل من الاستلام حتى الصرف لكل قرص دواء.",
        },
        {
          icon: CalendarClock,
          title: "إدارة الصلاحيات",
          body: "تنبيهات قبل الانتهاء بفترات قابلة للضبط، وأولوية صرف الأقدم تلقائياً (FEFO) على نقطة البيع.",
        },
        {
          icon: Ban,
          title: "حظر الدفعات المسحوبة",
          body: "إدخال أرقام الدفعات المسحوبة من هيئة الغذاء والدواء يمنع بيعها كلياً، ويُنبّه الصيدلي عند مسح الباركود.",
        },
        {
          icon: Pill,
          title: "أدوية مراقبة وتأمينية",
          body: "حقول SFDA، نَرسل، توثيق وصفات الأدوية المراقبة، وضوابط البيع المفروضة على فئات معيّنة.",
        },
        {
          icon: Receipt,
          title: "فوترة إلكترونية ZATCA",
          body: "متوافقة مع متطلبات الفوترة الإلكترونية للمرحلتين، مع QR وقيد محاسبي تلقائي لكل عملية.",
        },
        {
          icon: Boxes,
          title: "مخزون متعدّد الفروع",
          body: "كل فرع بمستودعه. تحويلات بين الفروع موثّقة، ورؤية موحّدة لرصيد الصنف عبر كامل السلسلة.",
        },
        {
          icon: ShieldCheck,
          title: "صلاحيات دقيقة",
          body: "كل دور (كاشير، صيدلي، مدير، محاسب) يرى ما يخصّه فقط. سجل تدقيق يحفظ كل إنشاء وتعديل وحذف.",
        },
        {
          icon: Wallet,
          title: "خزائن ومحاسبة",
          body: "خزينة لكل فرع، قيود تلقائية مع كل عملية بيع/شراء/استحقاق، وتقارير محاسبية جاهزة في أي لحظة.",
        },
      ],
    },
    focus: {
      eyebrow: "ما الذي يميّز ثاني فارما؟",
      title: "تركيزنا على ما يحدث فعلاً داخل الصيدلية",
      description:
        "هذه القرارات التصميمية هي ما يجعل الفرق في الاستخدام اليومي بين نظام صيدلي حقيقي ونظام محاسبي تمّت إضافة وحدة صيدلية إليه.",
      items: [
        {
          title: "تنبيهات نقطة البيع لأرقام الدفعات",
          body: "عند مسح الصنف، النظام يعرض رقم الدفعة، تاريخ صلاحيتها، وحالتها (سارية / قاربت على الانتهاء / محظورة). الكاشير لا يبيع شيئاً بدون أن يراه أمامه واضحاً.",
        },
        {
          title: "ترتيب الصرف من الأقدم إلى الأحدث",
          body: "عند وجود أكثر من دفعة لنفس الصنف، النظام يصرف الدفعة الأقدم تاريخ انتهاء أولاً تلقائياً. خفض حقيقي لخسائر الصلاحية، لا مجرّد تنبيه يُترك للكاشير.",
        },
        {
          title: "حظر دفعات هيئة الغذاء والدواء",
          body: "بمجرّد إدخال رقم دفعة مسحوبة، يمنع النظام بيعها على كل الفروع، ويعرض رسالة واضحة للكاشير، ويسجّل المحاولة في سجلّ التدقيق.",
        },
        {
          title: "أدوية مراقبة بضوابط مدمجة",
          body: "ليست مجرّد خانة «هذا دواء مراقب». النظام يُلزم بإدخال الوصفة، يربطها بالمريض، ويولّد التقرير المطلوب للجهات بشكل دوري.",
        },
        {
          title: "محاسبة استحقاق لا محاسبة دفع",
          body: "الإيجار والرواتب والمصاريف تُسجَّل عند استحقاقها، فلا يتشوّه ربح الشهر بسبب تأخير دفعة. صورة مالية صادقة كل شهر.",
        },
        {
          title: "تجربة كاشير قابلة للتحسين",
          body: "اختصارات لوحة مفاتيح، بحث متعدّد الحقول، عرض البديل والمكافئ، ومنع الأخطاء قبل وقوعها بدل تصحيحها بعد البيع.",
        },
      ],
    },
    cta: {
      productSlug: "thani-pharma",
      sideCard: {
        eyebrow: "تعمّق أكثر",
        title: "اطّلع على دليل المستخدم الكامل",
        description:
          "جميع الموديولات، الشاشات، وسير العمل موثّقة في دليل مستخدم منفصل لثاني فارما — لتفهم النظام قبل أن تجرّبه.",
        cta: "افتح دليل المستخدم",
        href: "https://thanithaninl.netlify.app",
      },
      contact: {
        eyebrow: "اطلب عرضاً",
        title: "هل صيدليتك جاهزة لخطوة جدّية؟",
        description:
          "اترك بياناتك ونتواصل معك خلال أيام عمل لترتيب عرض تقديمي على بياناتك واحتياجاتك.",
      },
    },
  },

  en: {
    variant: "pharma",
    hero: {
      eyebrow: "Pharmacy management system",
      titleAr: "ثاني فارما",
      titleEn: "Thani Pharma",
      tagline:
        "A pharmacy system that understands your daily flow — from receiving a batch to dispensing it to a patient.",
      description:
        "Thani Pharma is a complete pharmacy management system that combines inventory, batch-number tracking, permissions, and ZATCA e-invoicing in one experience. Built around the realities of Saudi pharmacies and the requirements of regulators.",
      primaryCta: { label: "Request a demo", href: "#contact" },
      secondaryCta: { label: "Discover features", href: "#features" },
    },
    problem: {
      eyebrow: "What we solve",
      title: "Problems every pharmacy knows",
      description:
        "We collected the most repeated challenges in pharmacy operations and built the solution around them — not around an abstract feature list.",
      pains: [
        "Selling drugs with batch numbers recalled by the SFDA — a real health and legal exposure for the pharmacy.",
        "Expired stock discovered too late, and recurring inventory losses every year-end.",
        "Selling controlled drugs without proper documentation exposes the pharmacy to costly regulatory violations.",
        "Phantom profits on paper because rent and expenses are recorded on payment instead of accrual.",
        "Cashier time wasted searching for price, alternatives, or a specific batch.",
        "Multi-branch operations without unified visibility create information silos.",
      ],
    },
    features: {
      eyebrow: "Core features",
      title: "Everything your pharmacy needs in one system",
      description:
        "Practical, well-considered features ordered by their daily-use priority — at the counter, in the warehouse, and at the management level.",
      cols: 3,
      items: [
        {
          icon: ScanLine,
          title: "Fast point of sale",
          body: "Smart search by trade name, generic name, or barcode. A cashier screen tuned for speed and keyboard shortcuts.",
        },
        {
          icon: Hash,
          title: "Batch-number tracking",
          body: "Every batch has its own number, supplier, expiry date, and quantity. End-to-end tracking from receipt to dispensing for every pill.",
        },
        {
          icon: CalendarClock,
          title: "Expiry management",
          body: "Configurable pre-expiry alerts and automatic FEFO dispensing of the oldest stock first at the point of sale.",
        },
        {
          icon: Ban,
          title: "Recalled-batch blocking",
          body: "Entering a batch recalled by the SFDA blocks its sale across all branches and notifies the pharmacist when scanned.",
        },
        {
          icon: Pill,
          title: "Controlled & insured drugs",
          body: "SFDA fields, NRSL integration, controlled-drug prescription documentation, and regulatory checks for specific drug categories.",
        },
        {
          icon: Receipt,
          title: "ZATCA e-invoicing",
          body: "Compliant with both phases of e-invoicing, with QR codes and automatic accounting entries on every transaction.",
        },
        {
          icon: Boxes,
          title: "Multi-branch inventory",
          body: "Each branch has its own warehouses. Inter-branch transfers are documented, with unified visibility of an item's balance across the chain.",
        },
        {
          icon: ShieldCheck,
          title: "Granular permissions",
          body: "Each role (cashier, pharmacist, manager, accountant) sees only what they should. An audit log captures every create, edit, and delete.",
        },
        {
          icon: Wallet,
          title: "Cashboxes & accounting",
          body: "A cashbox per branch, automatic accounting entries on every sale/purchase/accrual, and accounting reports ready at any moment.",
        },
      ],
    },
    focus: {
      eyebrow: "What sets Thani Pharma apart",
      title: "Our focus is what actually happens inside the pharmacy",
      description:
        "These design decisions are what make the daily-use difference between a real pharmacy system and an accounting system with a pharmacy module bolted on.",
      items: [
        {
          title: "Point-of-sale alerts on batch numbers",
          body: "When an item is scanned, the system surfaces the batch number, expiry, and status (valid / nearing expiry / recalled). The cashier never sells anything they haven't seen clearly.",
        },
        {
          title: "Automatic oldest-first dispensing",
          body: "When multiple batches exist for the same item, the system dispenses the oldest expiry first — automatically. A real reduction in expiry losses, not just an alert left to the cashier.",
        },
        {
          title: "SFDA recalled-batch blocking",
          body: "The moment a recalled batch is entered, the system blocks its sale across all branches, shows a clear message to the cashier, and logs every attempt in the audit trail.",
        },
        {
          title: "Controlled drugs with built-in compliance",
          body: "Not merely a checkbox flag. The system requires the prescription, links it to the patient, and produces the periodic regulatory report on its own.",
        },
        {
          title: "Accrual accounting, not cash accounting",
          body: "Rent, salaries, and expenses are recorded on accrual, so a delayed payment doesn't distort the month's profit. An honest financial picture every period.",
        },
        {
          title: "A cashier experience worth using",
          body: "Keyboard shortcuts, multi-field search, alternatives and equivalents, and prevention of common mistakes before they reach the receipt.",
        },
      ],
    },
    cta: {
      productSlug: "thani-pharma",
      sideCard: {
        eyebrow: "Go deeper",
        title: "Read the full user manual",
        description:
          "Every module, screen, and workflow is documented in a separate Thani Pharma user manual — so you understand the system before you use it.",
        cta: "Open user manual",
        href: "https://thanithaninl.netlify.app",
      },
      contact: {
        eyebrow: "Request a demo",
        title: "Is your pharmacy ready for a serious step?",
        description:
          "Leave your details and we'll get in touch within business days to set up a demo on your data and needs.",
      },
    },
  },
};

export function pharma(locale: Locale) {
  return PHARMA[locale];
}
