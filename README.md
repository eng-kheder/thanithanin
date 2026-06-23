# thani-thanin-site

موقع شركة ثاني اثنين الأم — يعرض الشركة، رؤيتها، ومنتجاتها (ثاني فارما، ثاني ماركت، ثاني اثنين انتربرايز، ثاني اثنين اتصالات)، مع صفحات هبوط مستقلّة لأبرز المنتجات.

## التقنيات

- **Next.js 16** (App Router, static export)
- **TypeScript** + **Tailwind CSS 3**
- **lucide-react** للأيقونات
- خطّ Tajawal (عربي) + Plus Jakarta Sans (إنجليزي)

## التشغيل

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # ينتج out/ جاهزاً للنشر على Netlify
```

## بنية متعدّدة اللغات

- اللغة الافتراضية: العربية (`/`) → إعادة توجيه إلى `/ar`
- المسار الإنجليزي: `/en`
- زرّ تبديل اللغة في الهيدر يُبقي المستخدم على نفس الصفحة بعد التبديل

## كيف أعدّل محتوى صفحة معيّنة؟

كل صفحة هبوط مرتبطة بملف محتوى **مستقلّ تماماً** — تعديلك على ملف ثاني فارما لا يؤثّر على ملفات ثاني ماركت أو ثاني اثنين انتربرايز.

| الصفحة                        | ملف المحتوى الذي تعدّله            | الكود (Page)                                    |
| ----------------------------- | ---------------------------------- | ----------------------------------------------- |
| الرئيسية (الشركة الأم)         | `content/home.ts`                  | `app/[locale]/page.tsx`                         |
| ثاني فارما                    | `content/thani-pharma.ts`          | `app/[locale]/thani-pharma/page.tsx`            |
| ثاني ماركت                    | `content/thani-market.ts`          | `app/[locale]/thani-market/page.tsx`            |
| ثاني اثنين انتربرايز         | `content/thani-enterprise.ts`      | `app/[locale]/thani-enterprise/page.tsx`        |
| ثاني اثنين اتصالات          | `content/thani-telecom.ts`         | `app/[locale]/thani-telecom/page.tsx`           |
| نصوص الهيدر/الفوتر/التواصل   | `content/shared.ts`                | يُستهلك في `components/Header.tsx` و `Footer.tsx` |

كل ملف محتوى يصدّر كائناً يحتوي على `ar` و `en` — تعدّل النصّ بالعربي والإنجليزي في نفس الملف.

## شجرة المشروع

```
app/
  layout.tsx                ← الـ root layout (الخطوط، الـ icons)
  page.tsx                  ← يعيد توجيه / إلى /ar
  globals.css
  [locale]/
    layout.tsx              ← يضبط dir/lang، ويلفّ كل الصفحات بالـ Header/Footer
    page.tsx                ← الصفحة الرئيسية
    thani-pharma/page.tsx
    thani-market/page.tsx
    thani-enterprise/page.tsx
    thani-telecom/page.tsx
components/
  Header.tsx, Footer.tsx, LanguageSwitcher.tsx, ContactForm.tsx
  Section.tsx, SectionHeader.tsx, Container.tsx
  FeatureCard.tsx, FeatureGrid.tsx
  home/                     ← أقسام الصفحة الرئيسية
    HomeHero.tsx, HomeAbout.tsx, HomeVision.tsx, HomeProducts.tsx, HomeContact.tsx
  landing/                  ← قطع تركيب صفحات الهبوط (مشترَكة بين المنتجات)
    LandingPage.tsx         ← المُركّب العام، يأخذ كائن محتوى ويُكوّن الصفحة
    LandingHero.tsx, LandingProblem.tsx, LandingFeatures.tsx,
    LandingFocus.tsx, LandingCTA.tsx
content/
  shared.ts                 ← نصوص الهيدر/الفوتر/التنقّل بالعربي والإنجليزي
  home.ts                   ← محتوى الصفحة الرئيسية
  thani-pharma.ts           ← محتوى صفحة ثاني فارما
  thani-market.ts           ← محتوى صفحة ثاني ماركت
  thani-enterprise.ts       ← محتوى صفحة ثاني اثنين انتربرايز
  thani-telecom.ts          ← محتوى صفحة ثاني اثنين اتصالات
lib/
  i18n.ts                   ← تعريف اللغات، أداة withLocale لاستبدال الجزء اللغوي في المسار
public/
  brand/                    ← شعارات ثاني اثنين
  favicon.png
```

## نموذج التواصل

`components/ContactForm.tsx` حالياً يحاكي الإرسال محلّياً (لتجربة سلاسة الواجهة). للتشغيل الفعلي اربطه بـ:

- **Netlify Forms** عبر إضافة `data-netlify="true"` و `name="contact"` في وسم `<form>`
- أو **Formspree** عبر تغيير `action` إلى عنوان النموذج
- أو endpoint API خاص بك

## النشر على Netlify

`netlify.toml` مُهيّأ مسبقاً (`build = "npm run build"`, `publish = "out"`). فقط اربط الريبو وانطلق.
