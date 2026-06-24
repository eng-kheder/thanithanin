import {
  Smartphone,
  Wrench,
  ClipboardList,
  Boxes,
  Users,
  ShieldCheck,
  Receipt,
  PackageSearch,
  Tag,
  Truck,
  BellRing,
  BadgePercent,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { LandingContent } from "@/components/landing/LandingPage";

/**
 * Thani Telecom landing-page content. Edit this file to change anything
 * about the Telecom landing page. The Pharma / Market / Enterprise landing
 * pages have their own separate content files and are not affected.
 */
const TELECOM: Record<Locale, LandingContent> = {
  ar: {
    variant: "telecom",
    hero: {
      eyebrow: "محلّات الجوال وورش الصيانة",
      titleAr: "ثاني اثنين اتصالات",
      titleEn: "Thani Telecom",
      tagline:
        "منصّة متكاملة لإدارة محلّات إكسسوارات الموبايل وورش الصيانة — كل جهاز له قصّة، وكل قطعة لها حركة، وكل ريال تعرف أين ذهب.",
      description:
        "ليست مجرّد نقطة بيع. ثاني اثنين اتصالات يربط المبيعات بالصيانة، الفنيّين بالأرباح، والمخزون بالعملاء — في نظام واحد متوافق مع الفوترة الإلكترونية ZATCA.",
      primaryCta: { label: "اطلب عرضاً تقديمياً", href: "#contact" },
      secondaryCta: { label: "اكتشف المميزات", href: "#features" },
    },
    problem: {
      eyebrow: "ما الذي نحلّه؟",
      title: "هل تعرف أين يضيع ربح محلّك؟",
      description:
        "ركّزنا على نقاط الألم الفعلية اللي تخسّر صاحب المحلّ ريالات يومياً دون أن يشعر — وبنينا الحلّ حولها.",
      pains: [
        "أجهزة دخلت الورشة ولا أحد يعرف أين هي الآن — كم جهاز عندنا اليوم؟ مع من؟ منذ متى؟",
        "أجهزة تم إصلاحها ولم يستلمها صاحبها منذ أسابيع — لا تنبيه، لا متابعة.",
        "فاتورة صيانة واحدة بدون معرفة ربحها الحقيقي — شاشة + بطارية + لاصق + وقت فني = كم ربحنا فعلاً؟",
        "إكسسوارات صغيرة (كيابل، لواصق، براغي، عدسات، سماعات) تختفي بدون أثر بين الجرد والآخر.",
        "موظفون يبيعون بأسعار مختلفة، وخصومات بدون تسجيل، فيظهر الخلاف على الفاتورة لا قبلها.",
        "ضمانات شاشة وبطارية وصيانة بلا تنبيه — فيتحمّل المحلّ تكلفة كان يجب أن تذهب للمورد.",
        "موديل انتهى وأنت لا زلت تملك ٥٠٠ كفر له — مخزون راكد لا أحد يلاحظه.",
        "موردون أرخص سعراً لكن أعلى مرتجعات، وأنت لا تعرف من يربحك فعلاً.",
      ],
    },
    features: {
      eyebrow: "المميزات الأساسية",
      title: "كل ما يحتاجه محلّك في نظام واحد",
      description:
        "ميزات مرتّبة بحسب أولويتها العملية على الكاشير، في الورشة، وفي إدارة المحلّ.",
      cols: 3,
      items: [
        {
          icon: ClipboardList,
          title: "أوامر صيانة بدورة كاملة",
          body: "استلام الجهاز برقم تتبّع، توصيف العطل، الموافقة على التكلفة، إسناد لفني، تسليم العميل — بأثر تدقيقي على كل خطوة.",
        },
        {
          icon: Smartphone,
          title: "متابعة كل جهاز في الورشة",
          body: "في أي لحظة تعرف كم جهاز عندك، مع أيّ فنيّ، في أيّ مرحلة، ومنذ كم يوم. لا اعتماد على ذاكرة ولا دفتر.",
        },
        {
          icon: Wrench,
          title: "ربح كل عملية صيانة",
          body: "تكلفة القطع، أجر الفني، الضريبة، الخصومات — يُحسب الربح الفعلي لكل أمر صيانة تلقائياً، لا قيمة الفاتورة فقط.",
        },
        {
          icon: Users,
          title: "أداء الفنيين",
          body: "سرعة الإنجاز، نسبة العودة (إعادة الإصلاح)، قيمة الصيانة، ورضا العميل — لكل فنيّ لوحة أداء واضحة.",
        },
        {
          icon: PackageSearch,
          title: "مخزون الإكسسوارات الدقيق",
          body: "تشكيلات (لون، موديل، حجم) لكل صنف، كيابل ولواصق وبراغي وسماعات — كل قطعة لها حركة ولها تكلفة ولها ربح.",
        },
        {
          icon: ShieldCheck,
          title: "إدارة الضمانات",
          body: "ضمان شاشة، بطارية، عملية صيانة — مع تنبيه قبل انتهاء الضمان وربط مباشر بفاتورة المورد للاسترداد.",
        },
        {
          icon: BellRing,
          title: "تنبيهات الأجهزة المهملة",
          body: "أجهزة تم إصلاحها ولم تُستلم منذ X يوم — تنبيه تلقائي للموظف لمتابعة العميل قبل أن يُنسى الجهاز.",
        },
        {
          icon: Tag,
          title: "تسعير موحّد وعروض ذكية",
          body: "قوائم أسعار محكمة، صلاحيات خصم محدّدة، عروض «اشتر X واحصل على Y»، وأسعار ثابتة لا تتغيّر بتغيّر الموظف.",
        },
        {
          icon: Truck,
          title: "تقييم الموردين",
          body: "قارن الموردين بسرعة التوريد، نسبة المرتجعات، الجودة، والأسعار — اعرف من يربحك فعلاً، لا الأرخص دائماً.",
        },
        {
          icon: BadgePercent,
          title: "أكثر خدمة تربحك",
          body: "تقارير ربحية لكل نوع خدمة: تغيير شاشة، بطارية، برمجة، إكسسوارات، بيع أجهزة — اعرف أين تُركّز.",
        },
        {
          icon: Boxes,
          title: "تنبيه الراكد",
          body: "كفر لموديل انتهى، شاحن لجهاز لم يعد يُباع — تنبيه آلي للمخزون الراكد قبل أن يتحوّل لخسارة.",
        },
        {
          icon: Receipt,
          title: "فوترة إلكترونية ZATCA",
          body: "متوافقة مع متطلبات الفوترة الإلكترونية للمرحلتين، مع QR وقيد محاسبي تلقائي لكل عملية بيع أو صيانة.",
        },
      ],
    },
    focus: {
      eyebrow: "ما الذي يميّز ثاني اثنين اتصالات؟",
      title: "تركيزنا على إيقاع المحلّ والورشة معاً — لا واحدة فقط",
      description:
        "قرارات تصميمية جعلت النظام يخدم محلّ إكسسوارات صغير وورشة صيانة بنفس الكفاءة — ضمن منصّة واحدة.",
      items: [
        {
          title: "كل جهاز له قصّة كاملة",
          body: "من لحظة استلام الجهاز حتى تسليمه: من استلمه، أي عطل، أي قطع رُكّبت، أي فنيّ عمل عليه، كم استغرق، كم ربحنا — كله موثّق ومتاح بضغطة.",
        },
        {
          title: "تكلفة وربح كل عملية صيانة",
          body: "بدل فاتورة بإجمالي واحد، تُحسب تكلفة القطع، أجر الفني، الضريبة، والخصومات تلقائياً — فترى الربح الحقيقي لكل أمر صيانة، لا تقدير.",
        },
        {
          title: "تتبّع الإكسسوارات الصغيرة",
          body: "أكثر ما يضيع هو الأصغر: كيابل، لواصق، براغي، عدسات. تشكيلات منظّمة، باركودات مستقلّة، ومخزون لحظي يكشف الفاقد قبل الجرد بشهور.",
        },
        {
          title: "لوحة أداء لكل فنيّ",
          body: "ليس بعدد الأجهزة فقط — بل سرعة الإنجاز، نسبة العودة، قيمة الصيانة، ورضا العملاء. تكافئ الفنيّ الفعلي، لا الأعلى ضجيجاً.",
        },
        {
          title: "تنبيهات قبل خسارة الضمان",
          body: "شاشة عليها ضمان مورد، بطارية عليها ضمان، صيانة عليها ضمان — النظام يُذكّرك قبل انتهاء أيّ ضمان حتى لا تتحمّل ما يجب أن يتحمّله غيرك.",
        },
        {
          title: "السرعة على الكاشير أولوية أولى",
          body: "بحث بالباركود أو اسم الجهاز، اختصارات قابلة للتخصيص، فاتورة من ٥ أصناف بأقلّ من ٣٠ ثانية — لأن وقت الكاشير تكلفة.",
        },
      ],
    },
    cta: {
      productSlug: "thani-telecom",
      sideCard: {
        eyebrow: "تواصل معنا",
        title: "هل محلّك أو ورشتك جاهزة لإدارة احترافية؟",
        description:
          "اترك بياناتك وسنتواصل معك خلال أيام عمل لترتيب عرض تقديمي على بياناتك واحتياجات محلّك الفعلية.",
        cta: "اطلب عرضاً تقديمياً",
        href: "#contact",
      },
      contact: {
        eyebrow: "اطلب عرضاً",
        title: "اجعل الورشة تعمل بنظام، لا بالاجتهاد",
        description:
          "اترك بياناتك ونتواصل معك لفهم احتياجات محلّك وعرض النظام على بياناتك.",
      },
    },
  },

  en: {
    variant: "telecom",
    hero: {
      eyebrow: "Mobile accessories & repair shops",
      titleAr: "ثاني اثنين اتصالات",
      titleEn: "Thani Telecom",
      tagline:
        "An integrated platform for mobile-accessory shops and repair workshops — every device has a story, every part has a movement, and every riyal has a destination.",
      description:
        "Not just a POS. Thani Telecom connects sales with repairs, technicians with profitability, and inventory with customers — in one ZATCA-compliant system.",
      primaryCta: { label: "Request a demo", href: "#contact" },
      secondaryCta: { label: "Discover features", href: "#features" },
    },
    problem: {
      eyebrow: "What we solve",
      title: "Do you know where your shop's profit is leaking?",
      description:
        "We focused on the real pain points that quietly cost shop owners money every day — and built the solution around them.",
      pains: [
        "Devices entered the workshop and no one knows where they are now — how many do we have? With whom? For how long?",
        "Repaired devices uncollected for weeks — no alert, no follow-up.",
        "One repair invoice with no idea of the true profit — screen + battery + adhesive + technician time = what did we actually earn?",
        "Small accessories (cables, protectors, screws, lenses, earphones) disappear without a trace between one count and the next.",
        "Employees selling at different prices, undocumented discounts — disputes appear on the invoice instead of before it.",
        "Screen, battery, and repair warranties with no alerts — the shop absorbs costs the supplier should have covered.",
        "A model is discontinued but you still hold 500 cases for it — dead stock no one noticed.",
        "Cheaper suppliers but higher return rates — you don't know who actually makes you money.",
      ],
    },
    features: {
      eyebrow: "Core features",
      title: "Everything your shop needs in one system",
      description:
        "Features ordered by practical priority at the cashier, in the workshop, and at the management level.",
      cols: 3,
      items: [
        {
          icon: ClipboardList,
          title: "Full repair-order lifecycle",
          body: "Device intake with a tracking number, fault description, cost approval, technician assignment, customer delivery — with a full audit trail on every step.",
        },
        {
          icon: Smartphone,
          title: "Live workshop tracking",
          body: "At any moment know how many devices you have, with which technician, in which stage, for how many days. No reliance on memory or paper.",
        },
        {
          icon: Wrench,
          title: "Profit per repair",
          body: "Parts cost, technician fee, tax, discounts — the real profit of every repair order is calculated automatically, not just the invoice total.",
        },
        {
          icon: Users,
          title: "Technician performance",
          body: "Speed of completion, return rate (rework), service value, and customer satisfaction — every technician has a clear performance dashboard.",
        },
        {
          icon: PackageSearch,
          title: "Granular accessory inventory",
          body: "Variants (colour, model, size) for every item — cables, protectors, screws, earphones. Every piece has a movement, a cost, and a profit.",
        },
        {
          icon: ShieldCheck,
          title: "Warranty management",
          body: "Screen, battery, repair warranties — with alerts before warranty expires and direct linkage to supplier invoices for reimbursement.",
        },
        {
          icon: BellRing,
          title: "Idle-device alerts",
          body: "Devices repaired but uncollected for X days — automatic alert to the employee to follow up with the customer before the device is forgotten.",
        },
        {
          icon: Tag,
          title: "Unified pricing & smart promotions",
          body: "Tight price lists, defined discount permissions, buy-X-get-Y deals — stable prices that don't change with the employee.",
        },
        {
          icon: Truck,
          title: "Supplier scoring",
          body: "Compare suppliers by delivery speed, return rate, quality, and price — know who actually makes you money, not just the cheapest.",
        },
        {
          icon: BadgePercent,
          title: "Most profitable service",
          body: "Profitability reports per service type: screen replacement, battery, software, accessories, device sales — know where to focus.",
        },
        {
          icon: Boxes,
          title: "Dead-stock alerts",
          body: "A case for a discontinued model, a charger for a phone no longer sold — automatic dead-stock alert before it turns into a loss.",
        },
        {
          icon: Receipt,
          title: "ZATCA e-invoicing",
          body: "Compliant with both phases of e-invoicing, with QR codes and automatic accounting entries for every sale or repair.",
        },
      ],
    },
    focus: {
      eyebrow: "What sets Thani Telecom apart",
      title: "Our focus is the rhythm of the shop and the workshop — not one alone",
      description:
        "Design decisions that make the system serve a small accessories shop and a busy repair workshop with the same efficiency — in one platform.",
      items: [
        {
          title: "Every device has a full story",
          body: "From intake to delivery: who received it, what fault, what parts were fitted, which technician worked on it, how long it took, how much we earned — all documented and one click away.",
        },
        {
          title: "Cost and profit per repair",
          body: "Instead of one invoice total, parts cost, technician fee, tax, and discounts are calculated automatically — you see the real profit of each repair order, not an estimate.",
        },
        {
          title: "Tracking the smallest accessories",
          body: "What disappears most is the smallest: cables, protectors, screws, lenses. Organised variants, independent barcodes, and live stock that exposes loss months before the count.",
        },
        {
          title: "A dashboard for every technician",
          body: "Not just by device count — but by completion speed, return rate, service value, and customer satisfaction. Reward the technician who actually performs, not the loudest.",
        },
        {
          title: "Alerts before warranty is lost",
          body: "A screen under supplier warranty, a battery under warranty, a repair under warranty — the system reminds you before any warranty expires so you don't absorb someone else's cost.",
        },
        {
          title: "Cashier speed is the top priority",
          body: "Search by barcode or device name, customisable shortcuts, a 5-item invoice in under 30 seconds — because cashier time is a cost.",
        },
      ],
    },
    cta: {
      productSlug: "thani-telecom",
      sideCard: {
        eyebrow: "Get in touch",
        title: "Is your shop or workshop ready for professional management?",
        description:
          "Leave your details and we'll get in touch within business days to arrange a demo on your data and your shop's real needs.",
        cta: "Request a demo",
        href: "#contact",
      },
      contact: {
        eyebrow: "Request a demo",
        title: "Run the workshop with a system — not improvisation",
        description:
          "Leave your details and we'll get in touch to understand your shop's needs and show the system on your data.",
      },
    },
  },
};

export function telecom(locale: Locale) {
  return TELECOM[locale];
}
