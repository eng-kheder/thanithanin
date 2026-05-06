import {
  Building2,
  Briefcase,
  Calculator,
  Users,
  Workflow,
  ShieldCheck,
  Network,
  Receipt,
  TrendingUp,
  Sparkles,
  Scale,
  Factory,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { LandingContent } from "@/components/landing/LandingPage";

/**
 * Thani Thanin Enterprise (ثاني اثنين للشركات) landing-page content.
 * Edit this file to change anything about the Enterprise landing page.
 * The Pharma and Market landing pages have their own separate content
 * files and are not affected.
 */
const ENTERPRISE: Record<Locale, LandingContent> = {
  ar: {
    variant: "enterprise",
    hero: {
      eyebrow: "ERP للشركات الكبيرة والمنشآت الخدمية",
      titleAr: "ثاني اثنين للشركات",
      titleEn: "Thani Thanin Enterprise",
      tagline:
        "نظام تخطيط موارد مؤسّسي لمكاتب المحاماة، الشركات التجارية الكبيرة، والمنشآت الخدمية ذات الفواتير المرتفعة والعمليات المعقّدة.",
      description:
        "ثاني اثنين للشركات هو الحلّ المتقدّم للمنشآت ذات الحجم التشغيلي العالي. محاسبة، موارد بشرية، أصول، عقود، مشتريات، ومخزون — مع سير عمل اعتماد، صلاحيات معقّدة، وتقارير تنفيذية مبنيّة على بيانات لحظية.",
      primaryCta: { label: "تواصل مع فريق المبيعات", href: "#contact" },
      secondaryCta: { label: "اكتشف المميزات", href: "#features" },
    },
    problem: {
      eyebrow: "ما الذي نحلّه؟",
      title: "تحدّيات المنشآت متعدّدة الشركات والفروع",
      description:
        "كلّما كبرت المنشأة، تضاعفت تعقيدات الإدارة. ثاني اثنين للشركات مبنيّ من الأساس لهذه التعقيدات — سواء كنت مكتب محاماة بمئات القضايا الشهرية، أو شركة تجارية تُصدر آلاف الفواتير، أو منشأة خدمية بعدّة قطاعات أعمال.",
      pains: [
        "أنظمة منفصلة للمحاسبة، للموارد البشرية، وللمخزون — وبيانات لا تتطابق بينها بنهاية الشهر.",
        "آلاف الفواتير الشهرية تُدار بأدوات لم تُصمَّم لهذا الحجم، فتظهر اختناقات وتأخّر إقفال شهري.",
        "سير عمل اعتماد يُدار بالبريد والواتساب، فيضيع الأثر التدقيقي ويتأخّر القرار.",
        "صلاحيات لا تواكب التعقيد المؤسّسي (دور × فرع × شركة × مركز تكلفة).",
        "تقارير مؤسّسية تُجمّع يدوياً من شيتات إكسل، فتأتي متأخّرة ومعرّضة للأخطاء.",
        "اندماج شركات أو إضافة فرع جديد يستلزم إعادة تطبيق قاعدة بيانات بالكامل.",
      ],
    },
    features: {
      eyebrow: "المميزات الأساسية",
      title: "منظومة إدارية مؤسّسية متكاملة",
      description:
        "كل ما تحتاجه إدارة منشأة متوسطة أو كبيرة لتعمل كنظام واحد متماسك بدل عدّة أنظمة متفرّقة.",
      cols: 3,
      items: [
        {
          icon: Building2,
          title: "تعدّد الشركات والفروع",
          body: "إدارة عدّة كيانات قانونية بفصل محاسبي كامل، مع إمكانية تقارير مجمّعة على مستوى المجموعة.",
        },
        {
          icon: Calculator,
          title: "محاسبة كاملة",
          body: "دفتر أستاذ، قيود، تسويات، إقفال شهري وسنوي، تقارير مالية معيارية، ودعم لمراكز التكلفة والمشاريع.",
        },
        {
          icon: Users,
          title: "موارد بشرية",
          body: "بطاقات موظفين، عقود، رواتب، مكافآت، إجازات، تأمينات، وحضور وانصراف مرتبطة بالمحاسبة.",
        },
        {
          icon: Briefcase,
          title: "أصول ثابتة",
          body: "تسجيل أصل، استهلاك مؤتمت، إعادة تقييم، استبعاد، وتقارير ضريبية جاهزة للجهات.",
        },
        {
          icon: Workflow,
          title: "سير عمل وموافقات",
          body: "اعتمادات متعدّدة المراحل (مدير → مالي → مدير عام). كل خطوة موثّقة بزمنها وصاحبها.",
        },
        {
          icon: ShieldCheck,
          title: "صلاحيات مؤسّسية",
          body: "دور × فرع × شركة × مركز تكلفة. نموذج صلاحيات يلائم تعقيد المنشآت الكبيرة بدقّة.",
        },
        {
          icon: Receipt,
          title: "ضرائب وفوترة ZATCA",
          body: "متوافق مع الفوترة الإلكترونية للمرحلتين، إقرارات ضريبية تلقائية، وتقارير لجهات الرقابة.",
        },
        {
          icon: TrendingUp,
          title: "تقارير تنفيذية",
          body: "لوحات تحكّم للقيادة العليا، مؤشّرات أداء (KPI)، ومقارنات على مستوى الفرع، الشركة، أو المجموعة.",
        },
        {
          icon: Network,
          title: "تكاملات مؤسّسية",
          body: "تكامل مع أنظمة بنوك، شركات الشحن، بوابات الدفع، وبروتوكولات API مفتوحة لتكاملاتك الخاصّة.",
        },
      ],
    },
    focus: {
      eyebrow: "ما الذي يميّز ثاني اثنين للشركات؟",
      title: "تركيزنا على ما يفصل ERP حقيقيّاً عن مجرّد محاسبة كبيرة",
      description:
        "هذه القرارات التصميمية هي ما يجعل النظام صالحاً لإدارة منشأة بحجم تشغيلي فعلي — مكاتب محاماة، شركات تجارية بفواتير ضخمة، ومنشآت خدمية متعدّدة القطاعات.",
      items: [
        {
          title: "صُمِّم لقطاعات بحجم عملي عالٍ",
          body: "فواتير شهرية بالآلاف، محاسبة قضايا في مكاتب المحاماة، أو عقود خدمات بعشرات البنود — النظام يستوعب هذه الأحجام دون تباطؤ، لأنه مبنيّ من البداية لها.",
        },
        {
          title: "نموذج بيانات متعدّد الأبعاد",
          body: "كل عملية مرتبطة بشركة وفرع ومركز تكلفة ومشروع. التقارير لا تحتاج إلى إعادة بناء بيانات في إكسل، تخرج جاهزة من النظام بأي تقاطع تريده.",
        },
        {
          title: "سير عمل بدل بريد إلكتروني",
          body: "كل اعتماد له مساره داخل النظام، بزمن مرور وتنبيهات للمتأخّرين. تتلاشى ذرائع «النسيت أو لم يصلني».",
        },
        {
          title: "إقفال شهري حقيقي لا تجميلي",
          body: "ضوابط قبل الإقفال (لا قيود مفتوحة، لا حركات بدون مرجع)، بحيث الإقفال يعكس واقعاً ماليّاً يمكن البناء عليه.",
        },
        {
          title: "قابلية التوسّع التشغيلي",
          body: "إضافة شركة أو فرع لا تحتاج إلى مشروع تنفيذي جديد. النظام يتمدّد أفقياً بدون انكسار في البيانات أو الصلاحيات.",
        },
        {
          title: "تخصيص يبدأ من اليوم الأول",
          body: "كل تطبيق يبدأ بفهم تفصيلي لطبيعة عمل المنشأة. لا قوالب جامدة — نُكيّف الموديولات وسير العمل لما يلائم نشاطك فعلاً.",
        },
      ],
    },
    cta: {
      productSlug: "thani-enterprise",
      sideCard: {
        icon: Sparkles,
        eyebrow: "تجربة مخصّصة",
        title: "تواصل معنا لنخصّص تجربتك",
        description:
          "هذا النظام مصمَّم للمنشآت الكبيرة، وكل تطبيق يبدأ بفهم تفصيلي لاحتياجاتك. اترك لنا بياناتك ليتواصل معك مستشار حلول، ونصمّم تجربة تطبيق مخصّصة لمنشأتك من اليوم الأول.",
        cta: "احجز جلسة استكشاف",
        href: "#contact",
      },
      contact: {
        eyebrow: "تواصل مع فريق المبيعات",
        title: "هل منشأتك جاهزة لانتقال جدّي إلى ERP؟",
        description:
          "اترك بياناتك ليتواصل معك مستشار حلول لفهم احتياجاتك المؤسّسية ومناقشة سيناريو التطبيق المناسب.",
      },
    },
  },

  en: {
    variant: "enterprise",
    hero: {
      eyebrow: "ERP for large companies & service enterprises",
      titleAr: "ثاني اثنين للشركات",
      titleEn: "Thani Thanin Enterprise",
      tagline:
        "An enterprise resource planning system for law firms, large commercial companies, and service enterprises with high invoice volumes and complex operations.",
      description:
        "Thani Thanin Enterprise is the advanced solution for organisations operating at scale. Accounting, HR, fixed assets, contracts, procurement, and inventory — with approval workflows, complex permissions, and executive reporting built on real-time data.",
      primaryCta: { label: "Talk to sales", href: "#contact" },
      secondaryCta: { label: "Discover features", href: "#features" },
    },
    problem: {
      eyebrow: "What we solve",
      title: "Challenges of multi-company, multi-branch organisations",
      description:
        "The bigger the organisation, the more complex its management. Thani Thanin Enterprise is built from the ground up for that complexity — whether you are a law firm with hundreds of monthly cases, a commercial company issuing thousands of invoices, or a service enterprise with multiple business units.",
      pains: [
        "Separate systems for accounting, HR, and inventory — with data that doesn't reconcile by month-end.",
        "Thousands of monthly invoices managed in tools never designed for that scale, creating bottlenecks and delayed monthly close.",
        "Approval workflows run over email and WhatsApp, losing audit trail and delaying decisions.",
        "Permission models that don't match enterprise complexity (role × branch × company × cost center).",
        "Enterprise reports manually compiled from spreadsheets — late and prone to error.",
        "Mergers or new branches require re-implementing the database from scratch.",
      ],
    },
    features: {
      eyebrow: "Core features",
      title: "An integrated enterprise management ecosystem",
      description:
        "Everything a mid-to-large enterprise needs to operate as one coherent system, instead of several disjointed ones.",
      cols: 3,
      items: [
        {
          icon: Building2,
          title: "Multi-company & multi-branch",
          body: "Manage multiple legal entities with full accounting separation, plus consolidated reporting at the group level.",
        },
        {
          icon: Calculator,
          title: "Full accounting",
          body: "General ledger, journals, adjustments, monthly and yearly closing, standard financial reports, and support for cost centers and projects.",
        },
        {
          icon: Users,
          title: "Human resources",
          body: "Employee profiles, contracts, payroll, bonuses, leaves, insurance, and attendance — fully integrated with accounting.",
        },
        {
          icon: Briefcase,
          title: "Fixed assets",
          body: "Asset registration, automated depreciation, revaluation, disposal, and tax-ready reports for regulators.",
        },
        {
          icon: Workflow,
          title: "Workflows & approvals",
          body: "Multi-stage approvals (manager → finance → GM). Every step is timestamped and attributed.",
        },
        {
          icon: ShieldCheck,
          title: "Enterprise permissions",
          body: "Role × branch × company × cost center. A permission model that mirrors enterprise complexity precisely.",
        },
        {
          icon: Receipt,
          title: "Tax & ZATCA invoicing",
          body: "Compliant with both phases of e-invoicing, automated tax filings, and regulator-ready reports.",
        },
        {
          icon: TrendingUp,
          title: "Executive reporting",
          body: "Leadership dashboards, KPIs, and comparisons across branch, company, or group levels.",
        },
        {
          icon: Network,
          title: "Enterprise integrations",
          body: "Integrations with banking systems, shipping carriers, payment gateways, and open APIs for your custom integrations.",
        },
      ],
    },
    focus: {
      eyebrow: "What sets Thani Thanin Enterprise apart",
      title: "What separates a real ERP from oversized accounting",
      description:
        "These design decisions are what make the system fit a real-scale enterprise — law firms, commercial companies with massive invoice volumes, and service enterprises across multiple sectors.",
      items: [
        {
          title: "Built for high-volume sectors",
          body: "Thousands of monthly invoices, case-based accounting in law firms, service contracts with dozens of line items — the system handles those volumes without slowdown, because it was designed for them from the start.",
        },
        {
          title: "Multi-dimensional data model",
          body: "Every transaction is tied to a company, branch, cost center, and project. Reports don't need spreadsheet rebuilds — they emerge from the system at any cross-section you need.",
        },
        {
          title: "Workflows instead of email",
          body: "Every approval has its in-system path, with elapsed time and reminders for late steps. The 'I forgot' or 'it never reached me' excuses fade.",
        },
        {
          title: "Real, not cosmetic month-end close",
          body: "Pre-close controls (no open entries, no unreferenced movements) ensure the close reflects a financial reality you can build on.",
        },
        {
          title: "Operational scalability",
          body: "Adding a company or branch doesn't need a new implementation project. The system scales horizontally without breaking data or permissions.",
        },
        {
          title: "Customisation from day one",
          body: "Every implementation starts with a detailed understanding of how your business actually operates. No rigid templates — we tailor modules and workflows to fit your real activity.",
        },
      ],
    },
    cta: {
      productSlug: "thani-enterprise",
      sideCard: {
        icon: Sparkles,
        eyebrow: "Tailored experience",
        title: "Contact us to customise your experience",
        description:
          "This system is built for large enterprises, and every implementation starts with a detailed understanding of your needs. Leave your details and a solutions advisor will reach out to design a custom implementation experience for your organisation from day one.",
        cta: "Book a discovery session",
        href: "#contact",
      },
      contact: {
        eyebrow: "Talk to sales",
        title: "Is your enterprise ready for a serious move to ERP?",
        description:
          "Leave your details and a solutions advisor will reach out to understand your needs and discuss the right deployment scenario.",
      },
    },
  },
};

export function enterprise(locale: Locale) {
  return ENTERPRISE[locale];
}
