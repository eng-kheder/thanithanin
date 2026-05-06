import {
  ScanBarcode,
  Tag,
  Boxes,
  Package,
  Receipt,
  TrendingUp,
  Store,
  Layers3,
  CreditCard,
  ArrowRightLeft,
  Building,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { LandingContent } from "@/components/landing/LandingPage";

/**
 * Thani Market landing-page content. Edit this file to change anything
 * about the Market landing page. The Pharma and Enterprise landing pages
 * have their own separate content files and are not affected.
 */
const MARKET: Record<Locale, LandingContent> = {
  ar: {
    variant: "market",
    hero: {
      eyebrow: "نقاط البيع وإدارة المخزون",
      titleAr: "ثاني ماركت",
      titleEn: "Thani Market",
      tagline:
        "نظام بيع وإدارة مخزون لمحلّات التجزئة والماركت — صُمّم للسرعة على الكاشير والدقّة في المخزن.",
      description:
        "ثاني ماركت يدير محلّك من نقطة البيع إلى المستودع بكفاءة عالية. تشكيلات، أسعار، عروض، فروع، وتقارير — في تجربة موحّدة، متوافقة مع الفوترة الإلكترونية ZATCA.",
      primaryCta: { label: "اطلب عرضاً تقديمياً", href: "#contact" },
      secondaryCta: { label: "اكتشف المميزات", href: "#features" },
    },
    problem: {
      eyebrow: "ما الذي نحلّه؟",
      title: "تحدّيات تواجه كل محلّ ماركت",
      description:
        "عرفنا التحدّيات الفعلية على المنضدة وخلف الستائر، وبنينا الحلّ حولها لا حول كومة ميزات.",
      pains: [
        "بضاعة راكدة لا أحد يلاحظها حتى الجرد السنوي، وأموال متجمّدة على الرفوف.",
        "أسعار غير محدّثة على الكاشير تختلف عن أسعار العرض، فيظهر الخلاف عند العميل.",
        "تشكيلات (لون، مقاس، حجم) تُدار في رؤوس الموظفين بدل قاعدة بيانات منظّمة.",
        "ضياع وقت الكاشير في البحث عن الباركود، الترويج، أو سعر بديل.",
        "تعدّد الفروع بدون مزامنة لحظية للمخزون والأسعار يخلق فوضى تشغيلية.",
        "صلاحيات فضفاضة تسمح بخصومات وتعديلات بدون أثر تدقيقي.",
      ],
    },
    features: {
      eyebrow: "المميزات الأساسية",
      title: "كل ما يحتاجه محلّك في نظام واحد",
      description:
        "ميزات مرتّبة بحسب أولويتها العملية على الكاشير، في المستودع، وعلى المستوى الإداري.",
      cols: 3,
      items: [
        {
          icon: ScanBarcode,
          title: "نقطة بيع سريعة",
          body: "بحث بالباركود أو الاسم، اختصارات لوحة مفاتيح، ودعم قارئ باركود ودرَج نقدي وطابعة فواتير.",
        },
        {
          icon: Layers3,
          title: "تشكيلات (Variants)",
          body: "صنف واحد بعدّة خيارات (لون، مقاس، نكهة). كل تشكيلة لها باركودها وسعرها ومخزونها المستقلّ.",
        },
        {
          icon: Tag,
          title: "أسعار وعروض ذكية",
          body: "قوائم أسعار، عروض «اشتر X واحصل على Y»، خصومات الكميّة، وتسعير لحظي مرتبط بالمخزون.",
        },
        {
          icon: Building,
          title: "تعدّد الفروع",
          body: "كل فرع بمستودعاته، خزائنه، موظفيه، وأسعاره. إدارة مركزية مع استقلال تشغيلي لكل فرع.",
        },
        {
          icon: ArrowRightLeft,
          title: "تحويل بضاعة بين الفروع",
          body: "نقل أصناف بين فرعين بعملية موثّقة، طرفي إرسال واستلام، وقيد محاسبي متوازن تلقائي.",
        },
        {
          icon: Boxes,
          title: "مخزون متعدّد المستودعات",
          body: "أكثر من مستودع لكل فرع (عرض، مخازن داخلية)، مع رؤية موحّدة لرصيد الصنف على مستوى المحل.",
        },
        {
          icon: Package,
          title: "إدارة المشتريات",
          body: "أوامر شراء، استلام جزئي، تكلفة محمَّلة (شحن وجمارك)، وتسويات مرتجعات الموردين.",
        },
        {
          icon: Receipt,
          title: "فوترة إلكترونية ZATCA",
          body: "متوافقة مع متطلبات الفوترة الإلكترونية للمرحلتين، مع QR وقيد محاسبي تلقائي.",
        },
        {
          icon: CreditCard,
          title: "وسائل دفع متعدّدة",
          body: "نقد، شبكة (مدى)، تطبيقات الدفع، آجل، وخلط أكثر من وسيلة في نفس الفاتورة.",
        },
      ],
    },
    focus: {
      eyebrow: "ما الذي يميّز ثاني ماركت؟",
      title: "تركيزنا على إيقاع المحلّ الفعلي ومرونة شبكة الفروع",
      description:
        "هذه القرارات التصميمية هي ما يجعل النظام يخدم محلّك سواء كان فرعاً واحداً أو شبكة عشرة فروع.",
      items: [
        {
          title: "مزامنة لحظية بين الفروع",
          body: "أيّ بيع أو استلام أو تحويل في فرع، ينعكس فوراً على رصيد بقيّة الفروع. لا تأخير في تحديث المخزون، ولا حوادث «بعنا ما لم يكن موجوداً».",
        },
        {
          title: "تحويلات بين الفروع موثّقة",
          body: "نقل بضاعة من فرع لآخر يمرّ بطرفَي إرسال واستلام، مع قيد محاسبي متوازن، وأثر تدقيقي كامل لمن أنشأ الحركة ومن استلمها.",
        },
        {
          title: "أسعار وعروض على مستوى الفرع",
          body: "كل فرع يستطيع امتلاك قائمة أسعار خاصّة وعروض ترويجية مستقلّة دون أن تتأثّر بقيّة الفروع — مع إمكانية الإدارة المركزية للأسعار العامّة.",
        },
        {
          title: "تقارير مقارنة بين الفروع",
          body: "قارن الإيرادات، الربحية، أداء الكاشير، وحركة الأصناف بين الفروع في تقرير واحد. اكتشف الفرع الأفضل والفرع الذي يحتاج تدخّلاً.",
        },
        {
          title: "السرعة على الكاشير أولوية أولى",
          body: "كل عملية على نقطة البيع مصمّمة لأقلّ عدد ضغطات. اختصارات قابلة للتخصيص، فاتورة من 5 أصناف بأقلّ من 30 ثانية.",
        },
        {
          title: "تكلفة بضاعة دقيقة لكل دفعة",
          body: "احتساب التكلفة المحمّلة (شحن، جمارك) على مستوى الدفعة، فترى ربحية كل صنف بدقّة لا تقريب.",
        },
      ],
    },
    cta: {
      productSlug: "thani-market",
      sideCard: {
        eyebrow: "تعمّق أكثر",
        title: "اطّلع على دليل المستخدم الكامل",
        description:
          "جميع الموديولات، الشاشات، وسير العمل موثّقة في دليل مستخدم منفصل لثاني ماركت.",
        cta: "افتح دليل المستخدم",
        href: "https://mobilethanithanin.netlify.app/",
      },
      contact: {
        eyebrow: "اطلب عرضاً",
        title: "هل محلّك جاهز لإدارة احترافية؟",
        description:
          "اترك بياناتك ونتواصل معك خلال أيام عمل لترتيب عرض تقديمي على بياناتك واحتياجاتك.",
      },
    },
  },

  en: {
    variant: "market",
    hero: {
      eyebrow: "Point of sale & inventory management",
      titleAr: "ثاني ماركت",
      titleEn: "Thani Market",
      tagline:
        "A point-of-sale and inventory system for retail stores and markets — designed for speed at the counter and precision in the warehouse.",
      description:
        "Thani Market runs your store from the cashier to the warehouse with high efficiency. Variants, pricing, promotions, branches, and reports — in one unified experience, ZATCA-compliant.",
      primaryCta: { label: "Request a demo", href: "#contact" },
      secondaryCta: { label: "Discover features", href: "#features" },
    },
    problem: {
      eyebrow: "What we solve",
      title: "Challenges every market faces",
      description:
        "We mapped the real challenges at the counter and behind the scenes, and built the solution around them — not around a feature checklist.",
      pains: [
        "Dead stock no one notices until the year-end count, with capital frozen on the shelves.",
        "Outdated cashier prices that don't match the shelf labels — and the awkward conversation with the customer that follows.",
        "Variants (colour, size, flavour) tracked in employees' heads instead of an organised database.",
        "Cashier time wasted searching for a barcode, a promotion, or an alternative price.",
        "Multi-branch operations without real-time stock and price sync create operational chaos.",
        "Loose permissions allow discounts and edits with no audit trail.",
      ],
    },
    features: {
      eyebrow: "Core features",
      title: "Everything your store needs in one system",
      description:
        "Features ordered by their practical priority at the cashier, in the warehouse, and at the management level.",
      cols: 3,
      items: [
        {
          icon: ScanBarcode,
          title: "Fast point of sale",
          body: "Search by barcode or name, keyboard shortcuts, with support for barcode scanners, cash drawers, and receipt printers.",
        },
        {
          icon: Layers3,
          title: "Product variants",
          body: "One product with multiple options (colour, size, flavour). Each variant has its own barcode, price, and independent stock.",
        },
        {
          icon: Tag,
          title: "Smart pricing & promotions",
          body: "Price lists, buy-X-get-Y deals, quantity discounts, and real-time pricing tied to inventory.",
        },
        {
          icon: Building,
          title: "Multi-branch operations",
          body: "Each branch has its own warehouses, cashboxes, staff, and price lists. Central management with operational independence per branch.",
        },
        {
          icon: ArrowRightLeft,
          title: "Inter-branch transfers",
          body: "Move stock between branches via a documented send/receive flow, with an automatic balanced accounting entry on each side.",
        },
        {
          icon: Boxes,
          title: "Multi-warehouse inventory",
          body: "Multiple warehouses per branch (showroom, back-store) with unified visibility of an item's balance across the store.",
        },
        {
          icon: Package,
          title: "Procurement management",
          body: "Purchase orders, partial receipts, landed cost (shipping & duties), and supplier-return adjustments.",
        },
        {
          icon: Receipt,
          title: "ZATCA e-invoicing",
          body: "Compliant with both phases of e-invoicing, with QR codes and automatic accounting entries.",
        },
        {
          icon: CreditCard,
          title: "Multiple payment methods",
          body: "Cash, network (mada), payment apps, on-account, and split payments combining methods on the same invoice.",
        },
      ],
    },
    focus: {
      eyebrow: "What sets Thani Market apart",
      title: "Our focus is the store's actual rhythm — and the flexibility a branch network needs",
      description:
        "These design decisions are what make the system serve your store whether it's one branch or a chain of ten.",
      items: [
        {
          title: "Real-time inter-branch sync",
          body: "Any sale, receipt, or transfer in one branch reflects immediately on every other branch's balance. No delayed inventory, no 'we sold what we didn't have' incidents.",
        },
        {
          title: "Documented inter-branch transfers",
          body: "Moving stock from one branch to another goes through a send/receive flow with a balanced accounting entry, and a full audit trail of who created and received the movement.",
        },
        {
          title: "Branch-level pricing & promotions",
          body: "Each branch can hold its own price list and standalone promotions without affecting the others — with central management of company-wide prices when needed.",
        },
        {
          title: "Comparative branch reporting",
          body: "Compare revenues, profitability, cashier performance, and item movement across branches in one view. Spot the best-performing branch and the one that needs attention.",
        },
        {
          title: "Cashier speed is the top priority",
          body: "Every POS action is designed for the fewest keystrokes. Customisable shortcuts. A 5-item invoice in under 30 seconds.",
        },
        {
          title: "Accurate landed cost per batch",
          body: "Landed cost (shipping & duties) is calculated at the batch level, so you see each item's true profitability — no approximations.",
        },
      ],
    },
    cta: {
      productSlug: "thani-market",
      sideCard: {
        eyebrow: "Go deeper",
        title: "Read the full user manual",
        description:
          "Every module, screen, and workflow is documented in a separate Thani Market user manual.",
        cta: "Open user manual",
        href: "https://mobilethanithanin.netlify.app/",
      },
      contact: {
        eyebrow: "Request a demo",
        title: "Is your store ready for professional management?",
        description:
          "Leave your details and we'll get in touch within business days to arrange a demo on your data and needs.",
      },
    },
  },
};

export function market(locale: Locale) {
  return MARKET[locale];
}
