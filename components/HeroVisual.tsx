import {
  Bell,
  Sun,
  ChevronDown,
  Home,
  Monitor,
  ShoppingBag,
  Package,
  Boxes,
  Calculator,
  Wallet,
  Building,
  UserCog,
  Building2,
  MapPin,
  Settings,
  PieChart,
  AlertCircle,
  ShoppingCart,
  FileText,
  UserPlus,
  Users,
  Receipt,
  TrendingUp,
  Banknote,
  CheckSquare,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export type HeroVariant = "home" | "pharma" | "market" | "enterprise" | "telecom";

type Props = {
  locale: Locale;
  variant?: HeroVariant;
};

/**
 * The hero mockup mirrors the real Thani Thanin dashboard: full sidebar
 * navigation, four KPI cards, quick-action buttons, the cash-flow + expenses
 * charts, and two alert tables — purpose-built to communicate the depth of
 * the product. Each `variant` swaps the KPI labels and alert tables so the
 * mockup matches the sector being marketed (pharmacy, retail, enterprise).
 *
 * Hidden below `lg` because at narrow widths the detail becomes noise.
 */
export default function HeroVisual({ locale, variant = "home" }: Props) {
  const t = TEXT[locale];
  const v = t.variants[variant];

  return (
    <div className="relative hidden lg:block">
      {/* Soft glow */}
      <div className="absolute -inset-8 rounded-[2.5rem] bg-accent-500/15 blur-3xl" />
      <div className="absolute -inset-4 rounded-[2rem] bg-brand-600/30 blur-2xl" />

      {/* Browser frame */}
      <div
        dir={locale === "ar" ? "rtl" : "ltr"}
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
      >
        {/* Browser title bar — traffic lights only */}
        <div className="flex items-center gap-2 border-b border-ink-100 bg-canvas px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>

        {/* App top bar */}
        <div className="flex items-center gap-2 border-b border-ink-100 bg-white px-3 py-2">
          <img
            src="/brand/7-07.png"
            alt="ثاني اثنين"
            className="h-7 w-auto opacity-90"
          />
          <div className="ms-auto flex items-center gap-1.5">
            <button className="flex h-6 w-6 items-center justify-center rounded-md text-ink-400">
              <Sun size={12} />
            </button>
            <button className="flex h-6 w-6 items-center justify-center rounded-md text-ink-400">
              <Bell size={12} />
            </button>
            <div className="flex items-center gap-1 rounded-full border border-ink-100 px-1.5 py-0.5 text-[9px] text-ink-500">
              <span className="h-3.5 w-3.5 rounded-full bg-accent-200" />
              <span className="font-bold">{t.username}</span>
              <ChevronDown size={9} />
            </div>
          </div>
        </div>

        {/* App body */}
        <div className="grid grid-cols-[120px_1fr]">
          {/* Sidebar — dark navy, mirrors the real product */}
          <aside className="bg-brand-700 px-2 py-3">
            <SidebarGroup label={t.groups.ops} />
            <SideItem icon={Home} active>
              {t.nav.home}
            </SideItem>
            <SideItem icon={Monitor} caret>
              {t.nav.pos}
            </SideItem>
            <SideItem icon={ShoppingBag} caret>
              {t.nav.sales}
            </SideItem>
            <SideItem icon={Package} caret>
              {t.nav.purchases}
            </SideItem>
            <SideItem icon={Boxes} caret>
              {t.nav.inventory}
            </SideItem>

            <SidebarGroup label={t.groups.finance} top />
            <SideItem icon={Calculator} caret>
              {t.nav.accounting}
            </SideItem>
            <SideItem icon={Wallet} caret>
              {t.nav.cashboxes}
            </SideItem>
            <SideItem icon={Building} caret>
              {t.nav.assets}
            </SideItem>

            <SidebarGroup label={t.groups.hr} top />
            <SideItem icon={UserCog} caret>
              {t.nav.hr}
            </SideItem>

            <SidebarGroup label={t.groups.extras} top />
            <SideItem icon={Building2} caret>
              {t.nav.rentals}
            </SideItem>
            <SideItem icon={MapPin} caret>
              {t.nav.branches}
            </SideItem>

            <SidebarGroup label={t.groups.settings} top />
            <SideItem icon={Settings}>{t.nav.settings}</SideItem>
            <SideItem icon={PieChart} caret>
              {t.nav.reports}
            </SideItem>
          </aside>

          {/* Main panel */}
          <div className="space-y-2.5 bg-canvas p-3">
            {/* KPI row */}
            <div className="grid grid-cols-4 gap-1.5">
              {v.kpis.map((k) => (
                <KpiCard
                  key={k.label}
                  icon={k.icon}
                  tone={k.tone}
                  label={k.label}
                  value={k.value}
                  hint={k.hint}
                />
              ))}
            </div>

            {/* Quick action buttons */}
            <div className="grid grid-cols-5 gap-1.5">
              <QuickAction icon={ShoppingCart} label={t.actions.startSale} />
              <QuickAction icon={FileText} label={t.actions.newInvoice} />
              <QuickAction icon={Users} label={t.actions.customers} />
              <QuickAction icon={Receipt} label={t.actions.invoices} />
              <QuickAction icon={UserPlus} label={t.actions.newCustomer} />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-2 gap-1.5">
              <ChartCard title={t.charts.cashFlow} bars={CASH_BARS} />
              <ChartCard title={t.charts.expenses} bars={EXPENSE_BARS} />
            </div>

            {/* Alert tables row */}
            <div className="grid grid-cols-2 gap-1.5">
              <AlertTable
                title={v.alerts.primary.title}
                tone={v.alerts.primary.tone}
                rows={v.alerts.primary.rows}
              />
              <AlertTable
                title={v.alerts.secondary.title}
                tone={v.alerts.secondary.tone}
                rows={v.alerts.secondary.rows}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative ZATCA pill — concrete, factual */}
      <div className="absolute -top-3 -start-5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 shadow-card backdrop-blur">
        <div className="flex items-center gap-1.5 text-white/85">
          <Receipt size={12} className="text-accent-300" />
          <span className="text-[10px] font-bold">ZATCA</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Sub-components                                                              */
/* -------------------------------------------------------------------------- */

function SidebarGroup({ label, top = false }: { label: string; top?: boolean }) {
  return (
    <div
      className={`${
        top ? "mt-3" : ""
      } mb-2 px-2 text-[8px] font-extrabold uppercase tracking-wider text-white/40`}
    >
      {label}
    </div>
  );
}

function SideItem({
  icon: Icon,
  children,
  active = false,
  caret = false,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  active?: boolean;
  caret?: boolean;
}) {
  return (
    <div
      className={`mb-0.5 flex items-center justify-between rounded-md px-2 py-1.5 text-[10px] ${
        active ? "bg-white/10 font-bold text-white" : "text-white/65"
      }`}
    >
      <span className="flex items-center gap-1.5">
        <Icon
          size={11}
          className={active ? "text-accent-300" : "text-white/55"}
        />
        {children}
      </span>
      {caret && <ChevronDown size={9} className="text-white/30" />}
    </div>
  );
}

const KPI_TONES: Record<KpiTone, { bg: string; text: string }> = {
  rose: { bg: "bg-rose-50", text: "text-rose-600" },
  amber: { bg: "bg-amber-50", text: "text-amber-600" },
  violet: { bg: "bg-violet-50", text: "text-violet-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600" },
};

type KpiTone = "rose" | "amber" | "violet" | "emerald";

function KpiCard({
  icon: Icon,
  tone,
  label,
  value,
  hint,
}: {
  icon: LucideIcon;
  tone: KpiTone;
  label: string;
  value: string;
  hint?: string;
}) {
  const tones = KPI_TONES[tone];
  return (
    <div className="rounded-lg border border-ink-100 bg-white p-2">
      <div className="flex items-center justify-between gap-1">
        <span className="text-[8px] font-bold leading-tight text-ink-500">
          {label}
        </span>
        <div
          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${tones.bg} ${tones.text}`}
        >
          <Icon size={10} />
        </div>
      </div>
      <div className="mt-1 text-base font-extrabold text-brand-500">
        {value}
      </div>
      {hint && (
        <div className="text-[8px] font-medium text-ink-400">{hint}</div>
      )}
    </div>
  );
}

function QuickAction({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-ink-100 bg-white px-1 py-2">
      <div className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-50 text-brand-500">
        <Icon size={12} />
      </div>
      <div className="text-center text-[8px] font-bold leading-tight text-ink-700">
        {label}
      </div>
    </div>
  );
}

const CASH_BARS = [55, 70, 45, 80, 65, 90, 75];
const EXPENSE_BARS = [40, 60, 75, 50, 85, 65, 55];

function ChartCard({ title, bars }: { title: string; bars: number[] }) {
  return (
    <div className="rounded-lg border border-ink-100 bg-white p-2">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[9px] font-bold text-ink-700">{title}</span>
        <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[8px] font-bold text-brand-500">
          ●
        </span>
      </div>
      <div className="flex h-[52px] items-end gap-0.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-500/40 to-accent-300"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

type AlertTone = "rose" | "amber" | "emerald";
const ALERT_TONES: Record<AlertTone, { dot: string; value: string }> = {
  rose: { dot: "bg-rose-500", value: "text-rose-600" },
  amber: { dot: "bg-amber-500", value: "text-amber-600" },
  emerald: { dot: "bg-emerald-500", value: "text-emerald-600" },
};

function AlertTable({
  title,
  tone,
  rows,
}: {
  title: string;
  tone: AlertTone;
  rows: readonly { name: string; meta: string; value: string }[];
}) {
  const tones = ALERT_TONES[tone];
  return (
    <div className="rounded-lg border border-ink-100 bg-white p-2">
      <div className="mb-1.5 flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${tones.dot}`} />
        <span className="text-[9px] font-bold text-ink-700">{title}</span>
      </div>
      <div className="space-y-0.5">
        {rows.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded bg-ink-50 px-1.5 py-1"
          >
            <div className="min-w-0">
              <div className="truncate text-[8.5px] font-bold text-ink-700">
                {r.name}
              </div>
              <div className="truncate text-[7.5px] text-ink-400">{r.meta}</div>
            </div>
            <span
              className={`ms-1 shrink-0 text-[8.5px] font-bold ${tones.value}`}
            >
              {r.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Variant content                                                             */
/* -------------------------------------------------------------------------- */

type Kpi = {
  icon: LucideIcon;
  tone: KpiTone;
  label: string;
  value: string;
  hint?: string;
};

type AlertSection = {
  title: string;
  tone: AlertTone;
  rows: readonly { name: string; meta: string; value: string }[];
};

type VariantContent = {
  kpis: readonly Kpi[];
  alerts: { primary: AlertSection; secondary: AlertSection };
};

/**
 * Default KPI tile set used by home/pharma/market — mirrors the real
 * dashboard screenshot: stock shortage, outstanding invoices, profit, sales.
 */
const DEFAULT_KPIS_AR: readonly Kpi[] = [
  {
    icon: AlertCircle,
    tone: "rose",
    label: "نقص المخزون",
    value: "2",
    hint: "29% من الحدّ الأدنى",
  },
  {
    icon: Receipt,
    tone: "amber",
    label: "الفواتير المتبقية",
    value: "0",
    hint: "0 عملاء",
  },
  { icon: TrendingUp, tone: "violet", label: "صافي الربح", value: "0%" },
  { icon: ShoppingBag, tone: "emerald", label: "مبيعات اليوم", value: "0" },
];
const DEFAULT_KPIS_EN: readonly Kpi[] = [
  {
    icon: AlertCircle,
    tone: "rose",
    label: "Stock shortage",
    value: "2",
    hint: "29% under minimum",
  },
  {
    icon: Receipt,
    tone: "amber",
    label: "Outstanding invoices",
    value: "0",
    hint: "0 customers",
  },
  { icon: TrendingUp, tone: "violet", label: "Net profit", value: "0%" },
  { icon: ShoppingBag, tone: "emerald", label: "Today's sales", value: "0" },
];

const TEXT: Record<
  Locale,
  {
    username: string;
    groups: {
      ops: string;
      finance: string;
      hr: string;
      extras: string;
      settings: string;
    };
    nav: {
      home: string;
      pos: string;
      sales: string;
      purchases: string;
      inventory: string;
      accounting: string;
      cashboxes: string;
      assets: string;
      hr: string;
      rentals: string;
      branches: string;
      settings: string;
      reports: string;
    };
    actions: {
      startSale: string;
      newInvoice: string;
      customers: string;
      invoices: string;
      newCustomer: string;
    };
    charts: { cashFlow: string; expenses: string };
    variants: Record<HeroVariant, VariantContent>;
  }
> = {
  ar: {
    username: "admin",
    groups: {
      ops: "العمليات",
      finance: "المالية",
      hr: "الموارد البشرية",
      extras: "وحدات إضافية",
      settings: "الإعدادات",
    },
    nav: {
      home: "الرئيسية",
      pos: "نقاط البيع",
      sales: "المبيعات",
      purchases: "المشتريات",
      inventory: "المخزون",
      accounting: "المحاسبة",
      cashboxes: "الخزائن والبنوك",
      assets: "الأصول الثابتة",
      hr: "الموارد البشرية",
      rentals: "الإيجارات",
      branches: "الفروع",
      settings: "الإعدادات",
      reports: "التقارير",
    },
    actions: {
      startSale: "جلسة بيع",
      newInvoice: "فاتورة جديدة",
      customers: "العملاء",
      invoices: "الفواتير",
      newCustomer: "عميل جديد",
    },
    charts: { cashFlow: "التدفق النقدي", expenses: "المصروفات" },
    variants: {
      home: {
        kpis: DEFAULT_KPIS_AR,
        alerts: {
          primary: {
            title: "تنبيهات نقص المخزون",
            tone: "rose",
            rows: [
              {
                name: "أصناف عالية الحركة",
                meta: "المستودع الرئيسي",
                value: "12 / 20",
              },
              {
                name: "مستلزمات تشغيل",
                meta: "المستودع الفرعي",
                value: "8 / 15",
              },
            ],
          },
          secondary: {
            title: "الفواتير المتأخرة",
            tone: "amber",
            rows: [
              {
                name: "INV-2026-104",
                meta: "عميل #224 — ٥ أيام",
                value: "1,840",
              },
              {
                name: "INV-2026-118",
                meta: "عميل #102 — ١٢ يوم",
                value: "920",
              },
            ],
          },
        },
      },
      pharma: {
        kpis: DEFAULT_KPIS_AR,
        alerts: {
          primary: {
            title: "تنبيهات نقص المخزون",
            tone: "rose",
            rows: [
              {
                name: "أموكسيسيلين 500mg",
                meta: "مستودع الكشاف الرئيسي",
                value: "10 / 15",
              },
              {
                name: "شراب قياس السكر 50ml",
                meta: "مستودع الكشاف الرئيسي",
                value: "10 / 30",
              },
            ],
          },
          secondary: {
            title: "تنبيهات أرقام الدفعات والصلاحية",
            tone: "amber",
            rows: [
              {
                name: "أموكسيسيلين 500mg",
                meta: "AMX-2024-001 • 2026-06-30",
                value: "56 يوم",
              },
              {
                name: "باراسيتامول 500mg",
                meta: "PCT-2024-001 • 2026-08-15",
                value: "102 يوم",
              },
            ],
          },
        },
      },
      market: {
        kpis: DEFAULT_KPIS_AR,
        alerts: {
          primary: {
            title: "تنبيهات نقص المخزون (تشكيلات)",
            tone: "rose",
            rows: [
              {
                name: "شاحن سريع 30W (أبيض)",
                meta: "المستودع الرئيسي",
                value: "5 / 15",
              },
              {
                name: "كيبل USB-C 1m (أسود)",
                meta: "المستودع الرئيسي",
                value: "3 / 10",
              },
            ],
          },
          secondary: {
            title: "الأكثر مبيعاً (تشكيلات)",
            tone: "emerald",
            rows: [
              {
                name: "شاحن سريع 30W (أبيض)",
                meta: "142 وحدة هذا الأسبوع",
                value: "↑ 23%",
              },
              {
                name: "حامل سيارة (أسود)",
                meta: "98 وحدة هذا الأسبوع",
                value: "↑ 18%",
              },
            ],
          },
        },
      },
      telecom: {
        kpis: [
          {
            icon: Wrench,
            tone: "rose",
            label: "أجهزة في الورشة",
            value: "8",
            hint: "٣ متجاوزة الوقت",
          },
          {
            icon: Package,
            tone: "amber",
            label: "بانتظار الاستلام",
            value: "5",
            hint: "أقدمها ١٢ يوم",
          },
          {
            icon: TrendingUp,
            tone: "violet",
            label: "هامش الصيانة",
            value: "+18.4%",
          },
          {
            icon: ShoppingBag,
            tone: "emerald",
            label: "مبيعات اليوم",
            value: "1,420",
          },
        ],
        alerts: {
          primary: {
            title: "أجهزة في الورشة",
            tone: "rose",
            rows: [
              {
                name: "iPhone 13 Pro — تغيير شاشة",
                meta: "الفني: أحمد • ٢ يوم",
                value: "قيد التركيب",
              },
              {
                name: "Samsung S22 — تغيير بطارية",
                meta: "الفني: محمد • ١ يوم",
                value: "بانتظار قطعة",
              },
            ],
          },
          secondary: {
            title: "أجهزة بانتظار الاستلام",
            tone: "amber",
            rows: [
              {
                name: "iPhone 12 — تم الإصلاح",
                meta: "العميل #224 • ٥ أيام",
                value: "بانتظار",
              },
              {
                name: "Redmi Note 11 — تم الإصلاح",
                meta: "العميل #309 • ١٢ يوم",
                value: "متأخّر",
              },
            ],
          },
        },
      },
      enterprise: {
        kpis: [
          {
            icon: CheckSquare,
            tone: "rose",
            label: "اعتمادات قيد الانتظار",
            value: "5",
            hint: "متجاوز SLA",
          },
          {
            icon: Receipt,
            tone: "amber",
            label: "فواتير متأخرة",
            value: "12",
            hint: "168K ر.س",
          },
          {
            icon: TrendingUp,
            tone: "violet",
            label: "التدفّق النقدي",
            value: "+5.2%",
          },
          {
            icon: Banknote,
            tone: "emerald",
            label: "إيرادات الشهر",
            value: "248K",
          },
        ],
        alerts: {
          primary: {
            title: "الفواتير المتأخرة",
            tone: "rose",
            rows: [
              {
                name: "INV-2026-104",
                meta: "شركة المرونة المحدودة",
                value: "24,500",
              },
              {
                name: "INV-2026-118",
                meta: "مكتب القانون والاستشارات",
                value: "18,200",
              },
            ],
          },
          secondary: {
            title: "اعتمادات بانتظار الموافقة",
            tone: "amber",
            rows: [
              {
                name: "PR-2026-042",
                meta: "طلب شراء — مدير المالية",
                value: "بانتظار",
              },
              {
                name: "TR-2026-018",
                meta: "تحويل بين الفروع — اعتماد",
                value: "بانتظار",
              },
            ],
          },
        },
      },
    },
  },
  en: {
    username: "admin",
    groups: {
      ops: "Operations",
      finance: "Finance",
      hr: "Human Resources",
      extras: "Extras",
      settings: "Settings",
    },
    nav: {
      home: "Home",
      pos: "Point of sale",
      sales: "Sales",
      purchases: "Purchases",
      inventory: "Inventory",
      accounting: "Accounting",
      cashboxes: "Cashboxes & banks",
      assets: "Fixed assets",
      hr: "Human resources",
      rentals: "Rentals",
      branches: "Branches",
      settings: "Settings",
      reports: "Reports",
    },
    actions: {
      startSale: "Start session",
      newInvoice: "New invoice",
      customers: "Customers",
      invoices: "Invoices",
      newCustomer: "New customer",
    },
    charts: { cashFlow: "Cash flow", expenses: "Expenses" },
    variants: {
      home: {
        kpis: DEFAULT_KPIS_EN,
        alerts: {
          primary: {
            title: "Stock shortage alerts",
            tone: "rose",
            rows: [
              {
                name: "Fast-moving items",
                meta: "Main warehouse",
                value: "12 / 20",
              },
              {
                name: "Operating supplies",
                meta: "Secondary warehouse",
                value: "8 / 15",
              },
            ],
          },
          secondary: {
            title: "Overdue invoices",
            tone: "amber",
            rows: [
              {
                name: "INV-2026-104",
                meta: "Customer #224 — 5 days",
                value: "1,840",
              },
              {
                name: "INV-2026-118",
                meta: "Customer #102 — 12 days",
                value: "920",
              },
            ],
          },
        },
      },
      pharma: {
        kpis: DEFAULT_KPIS_EN,
        alerts: {
          primary: {
            title: "Stock shortage alerts",
            tone: "rose",
            rows: [
              {
                name: "Amoxicillin 500mg",
                meta: "Main warehouse",
                value: "10 / 15",
              },
              {
                name: "Glucose syrup 50ml",
                meta: "Main warehouse",
                value: "10 / 30",
              },
            ],
          },
          secondary: {
            title: "Batch number & expiry alerts",
            tone: "amber",
            rows: [
              {
                name: "Amoxicillin 500mg",
                meta: "AMX-2024-001 • 2026-06-30",
                value: "56 days",
              },
              {
                name: "Paracetamol 500mg",
                meta: "PCT-2024-001 • 2026-08-15",
                value: "102 days",
              },
            ],
          },
        },
      },
      market: {
        kpis: DEFAULT_KPIS_EN,
        alerts: {
          primary: {
            title: "Stock alerts (variants)",
            tone: "rose",
            rows: [
              {
                name: "30W fast charger (white)",
                meta: "Main warehouse",
                value: "5 / 15",
              },
              {
                name: "USB-C cable 1m (black)",
                meta: "Main warehouse",
                value: "3 / 10",
              },
            ],
          },
          secondary: {
            title: "Top sellers (variants)",
            tone: "emerald",
            rows: [
              {
                name: "30W fast charger (white)",
                meta: "142 units this week",
                value: "↑ 23%",
              },
              {
                name: "Magnetic car mount (black)",
                meta: "98 units this week",
                value: "↑ 18%",
              },
            ],
          },
        },
      },
      telecom: {
        kpis: [
          {
            icon: Wrench,
            tone: "rose",
            label: "Devices in workshop",
            value: "8",
            hint: "3 over SLA",
          },
          {
            icon: Package,
            tone: "amber",
            label: "Pending pickup",
            value: "5",
            hint: "Oldest 12 days",
          },
          {
            icon: TrendingUp,
            tone: "violet",
            label: "Repair margin",
            value: "+18.4%",
          },
          {
            icon: ShoppingBag,
            tone: "emerald",
            label: "Today's sales",
            value: "1,420",
          },
        ],
        alerts: {
          primary: {
            title: "Devices in workshop",
            tone: "rose",
            rows: [
              {
                name: "iPhone 13 Pro — screen swap",
                meta: "Technician: Ahmad • 2 days",
                value: "Fitting",
              },
              {
                name: "Samsung S22 — battery swap",
                meta: "Technician: Mohammed • 1 day",
                value: "Awaiting part",
              },
            ],
          },
          secondary: {
            title: "Devices pending pickup",
            tone: "amber",
            rows: [
              {
                name: "iPhone 12 — repaired",
                meta: "Customer #224 • 5 days",
                value: "Pending",
              },
              {
                name: "Redmi Note 11 — repaired",
                meta: "Customer #309 • 12 days",
                value: "Overdue",
              },
            ],
          },
        },
      },
      enterprise: {
        kpis: [
          {
            icon: CheckSquare,
            tone: "rose",
            label: "Pending approvals",
            value: "5",
            hint: "Beyond SLA",
          },
          {
            icon: Receipt,
            tone: "amber",
            label: "Overdue invoices",
            value: "12",
            hint: "168K SAR",
          },
          {
            icon: TrendingUp,
            tone: "violet",
            label: "Cash flow",
            value: "+5.2%",
          },
          {
            icon: Banknote,
            tone: "emerald",
            label: "Monthly revenue",
            value: "248K",
          },
        ],
        alerts: {
          primary: {
            title: "Overdue invoices",
            tone: "rose",
            rows: [
              {
                name: "INV-2026-104",
                meta: "Al-Murouna Limited Co.",
                value: "24,500",
              },
              {
                name: "INV-2026-118",
                meta: "Law & Advisory Office",
                value: "18,200",
              },
            ],
          },
          secondary: {
            title: "Pending approvals",
            tone: "amber",
            rows: [
              {
                name: "PR-2026-042",
                meta: "Purchase request — finance",
                value: "Pending",
              },
              {
                name: "TR-2026-018",
                meta: "Inter-branch transfer",
                value: "Pending",
              },
            ],
          },
        },
      },
    },
  },
};
