import {
  Pill,
  ShoppingBasket,
  Building2,
  Smartphone,
  Compass,
  ShieldCheck,
  Layers,
  Workflow,
  Cpu,
  HeartHandshake,
} from "lucide-react";
import { PRODUCT_ROUTES } from "./shared";
import type { Locale } from "@/lib/i18n";

/**
 * Parent-company home page content. This is the ONLY file you need to edit
 * to change copy on the home page. Each product landing page has its own
 * separate content file (content/thani-pharma.ts, etc.) and is unaffected.
 */
const HOME = {
  ar: {
    hero: {
      eyebrow: "حلول إدارية تقنية متكاملة",
      title: "نُصمّم أنظمة تُدير منشأتك بثقة",
      tagline:
        "ثاني اثنين شركة سعودية تقدّم حلولاً إدارية تقنية متكاملة للمنشآت التجارية والخدمية، مبنيّة وفق رؤية المملكة 2030.",
      primary: { label: "استكشف منتجاتنا", href: "#products" },
      secondary: { label: "تواصل معنا", href: "#contact" },
      pillars: [
        "أنظمة سعودية الصنع",
        "متوافقة مع رؤية 2030",
        "للمنشآت التجارية والخدمية",
      ],
    },
    about: {
      eyebrow: "من نحن",
      title: "شركة حلول، لا مجرّد بائع برامج",
      paragraphs: [
        "ثاني اثنين شركة تقنية سعودية متخصّصة في بناء أنظمة إدارية متكاملة، تجمع بين العمق الوظيفي للقطاعات المختلفة وبين تجربة استخدام تليق بفريق العمل اليومي.",
        "نبني حلولنا داخلياً، ونملك مصادرها الكاملة، ما يمنحنا مرونة في التطوير، وسرعة في الاستجابة لاحتياجات السوق السعودي والخليجي.",
      ],
    },
    vision: {
      eyebrow: "رؤيتنا",
      title:
        "أن نكون الشركة الرائدة في تقديم الحلول الإدارية المتكاملة للمنشآت التجارية والخدمية",
      description:
        "نؤمن أن التحوّل الرقمي للمنشأة لا يبدأ من البرامج، بل من فهم العمليات. لذلك نُصمّم أنظمتنا انطلاقاً من واقع المنشآت السعودية، ونطوّرها بما ينسجم مع المعايير المحلية والمتطلبات النظامية، ضمن مسار رؤية المملكة 2030.",
      pillars: [
        {
          icon: Compass,
          title: "تركيز على القطاعات",
          body: "حلول مبنيّة لقطاعات محدّدة (الصيدليات، الماركت، المنشآت الكبيرة) بدل نظام واحد عام لا يلبّي أحداً.",
        },
        {
          icon: ShieldCheck,
          title: "التوافق التشريعي",
          body: "متوافقة مع متطلبات الفوترة الإلكترونية ZATCA، والاشتراطات التنظيمية للقطاعات الصحية والتجارية.",
        },
        {
          icon: Layers,
          title: "تكامل بين المنتجات",
          body: "حلولنا قابلة للعمل معاً ضمن منظومة موحّدة، فلا تُضطر لإدارة جزر معلوماتية متفرّقة.",
        },
        {
          icon: Workflow,
          title: "كفاءة تشغيلية",
          body: "نختصر الوقت بين العملية والقيد المحاسبي، وبين القرار وبياناته. الأتمتة هدف، لا ميزة إضافية.",
        },
        {
          icon: Cpu,
          title: "بنية تقنية حديثة",
          body: "نبني على معماريات قابلة للتوسّع، متعدّدة المستأجرين، تخدم منشأة بفرع واحد وشبكة بعشرات الفروع.",
        },
        {
          icon: HeartHandshake,
          title: "شراكة طويلة الأمد",
          body: "العميل عندنا ليس عقد تركيب، بل علاقة دعم ومراجعة وتحسين مستمرّ على مدى سنوات.",
        },
      ],
    },
    products: {
      eyebrow: "منتجاتنا",
      title: "أنظمة مصمّمة لقطاعك تحديداً",
      description:
        "بدل نظام عام نحاول تطويعه، نُقدّم لكل قطاع منتجاً مبنيّاً لاحتياجاته من اليوم الأول.",
      items: [
        {
          icon: Pill,
          slug: PRODUCT_ROUTES.pharma,
          nameAr: "ثاني فارما",
          nameEn: "Thani Pharma",
          target: "للصيدليات",
          body: "نظام متكامل لإدارة الصيدليات يعالج المخزون، تتبّع أرقام الدفعات، الصلاحيات، والفوترة الإلكترونية، ضمن تجربة مصمّمة لإيقاع عمل الصيدلية اليومي.",
          available: true,
        },
        {
          icon: ShoppingBasket,
          slug: PRODUCT_ROUTES.market,
          nameAr: "ثاني ماركت",
          nameEn: "Thani Market",
          target: "للماركت ومحلات التجزئة",
          body: "نظام نقاط بيع وإدارة مخزون لمحلّات التجزئة والماركت، يتعامل مع التشكيلات، الأسعار، العروض، وفروع المحلّ بكفاءة.",
          available: true,
        },
        {
          icon: Building2,
          slug: PRODUCT_ROUTES.enterprise,
          nameAr: "ثاني اثنين للشركات",
          nameEn: "Thani Thanin Enterprise",
          target: "للشركات الكبيرة والمنشآت الخدمية",
          body: "نظام ERP متعدّد الشركات والفروع، يدير المحاسبة، الموارد البشرية، الأصول، وسير العمل لمنشآت بحجم تشغيلي كبير وتعقيد إداري عالٍ.",
          available: true,
        },
        {
          icon: Smartphone,
          slug: PRODUCT_ROUTES.telecom,
          nameAr: "ثاني اثنين اتصالات",
          nameEn: "Thani Telecom",
          target: "لمحلّات الجوال وورش الصيانة",
          body: "منصّة متكاملة لمحلّات إكسسوارات الموبايل وورش الصيانة. تربط المبيعات بالصيانة، الفنيّين بالأرباح، والمخزون بالعملاء — كل جهاز له قصّة من الاستلام حتى التسليم.",
          available: true,
        },
      ],
    },
    cta: {
      eyebrow: "تواصل معنا",
      title: "هل أنت جاهز لخطوة جدّية في إدارة منشأتك؟",
      description:
        "اترك لنا بياناتك ونتواصل معك لفهم احتياجاتك ومشاركتك المنتج الأنسب لقطاعك.",
    },
  },
  en: {
    hero: {
      eyebrow: "Integrated business & technology solutions",
      title: "We build the systems that run your business with confidence",
      tagline:
        "Thani Thanin is a Saudi company delivering integrated administrative and technical solutions for commercial and service enterprises — built in line with Saudi Vision 2030.",
      primary: { label: "Explore our products", href: "#products" },
      secondary: { label: "Get in touch", href: "#contact" },
      pillars: [
        "Saudi-built software",
        "Aligned with Vision 2030",
        "For commercial & service enterprises",
      ],
    },
    about: {
      eyebrow: "About us",
      title: "A solutions company — not just a software vendor",
      paragraphs: [
        "Thani Thanin is a Saudi technology company specialising in building integrated administrative systems that combine deep domain understanding with a daily-use experience teams actually enjoy.",
        "We build everything in-house and own the full source. That gives us the flexibility to evolve quickly and respond to the real needs of the Saudi and Gulf markets.",
      ],
    },
    vision: {
      eyebrow: "Our vision",
      title:
        "To be the leading provider of integrated administrative solutions for commercial and service enterprises",
      description:
        "Digital transformation does not start with software — it starts with understanding operations. Our products are designed around how Saudi enterprises actually work, and engineered to meet local standards and regulatory requirements, in alignment with Saudi Vision 2030.",
      pillars: [
        {
          icon: Compass,
          title: "Industry-focused",
          body: "Solutions purpose-built for specific sectors (pharmacies, retail, large enterprises) rather than one generic system that fits no one well.",
        },
        {
          icon: ShieldCheck,
          title: "Regulatory alignment",
          body: "Compliant with ZATCA e-invoicing and the regulatory requirements of the healthcare and commercial sectors.",
        },
        {
          icon: Layers,
          title: "Cross-product integration",
          body: "Our products work together as one ecosystem, so you don't have to manage disconnected information silos.",
        },
        {
          icon: Workflow,
          title: "Operational efficiency",
          body: "We close the gap between transactions and accounting entries, and between decisions and the data behind them. Automation is a goal, not a feature.",
        },
        {
          icon: Cpu,
          title: "Modern architecture",
          body: "Built on scalable, multi-tenant architectures that serve a single-branch business and a 50-branch chain on the same foundation.",
        },
        {
          icon: HeartHandshake,
          title: "Long-term partnership",
          body: "We treat each client as a long-term relationship — continuous support, review, and improvement, not a one-off install.",
        },
      ],
    },
    products: {
      eyebrow: "Our products",
      title: "Systems designed for your sector specifically",
      description:
        "Instead of a generic system we try to bend, we deliver a purpose-built product to each sector from day one.",
      items: [
        {
          icon: Pill,
          slug: PRODUCT_ROUTES.pharma,
          nameAr: "ثاني فارما",
          nameEn: "Thani Pharma",
          target: "For pharmacies",
          body: "A complete pharmacy management system covering inventory, batch-number tracking, expiry, and ZATCA e-invoicing — in an experience designed for the daily rhythm of a pharmacy.",
          available: true,
        },
        {
          icon: ShoppingBasket,
          slug: PRODUCT_ROUTES.market,
          nameAr: "ثاني ماركت",
          nameEn: "Thani Market",
          target: "For markets & retail",
          body: "Point-of-sale and inventory management for markets and retail stores — handles variants, pricing, promotions, and multi-branch operations efficiently.",
          available: true,
        },
        {
          icon: Building2,
          slug: PRODUCT_ROUTES.enterprise,
          nameAr: "ثاني اثنين للشركات",
          nameEn: "Thani Thanin Enterprise",
          target: "For large companies & service enterprises",
          body: "A multi-company, multi-branch ERP for accounting, HR, fixed assets, and workflow — built for organisations with high operational scale and administrative complexity.",
          available: true,
        },
        {
          icon: Smartphone,
          slug: PRODUCT_ROUTES.telecom,
          nameAr: "ثاني اثنين اتصالات",
          nameEn: "Thani Telecom",
          target: "For mobile shops & repair workshops",
          body: "An integrated platform for mobile-accessory shops and repair workshops. It links sales to repairs, technicians to profitability, and inventory to customers — every device has a story from intake to delivery.",
          available: true,
        },
      ],
    },
    cta: {
      eyebrow: "Contact us",
      title: "Ready to take a serious step in running your business?",
      description:
        "Leave your details and we'll get in touch to understand your needs and walk you through the right product for your sector.",
    },
  },
} as const;

export function home(locale: Locale) {
  return HOME[locale];
}
