// ===== أصولك website interactions =====

// قائمة الموبايل
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
mobileMenu?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ظل النافبار عند التمرير
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 8) navbar?.classList.add('scrolled');
  else navbar?.classList.remove('scrolled');
});

// ظهور تدريجي للأقسام
const revealEls = document.querySelectorAll('section > div, .reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
revealEls.forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ============= الفورم — إرسال HTML أصلي عبر FormSubmit =============
// ما نستخدم AJAX لأنه يفشل في Safari بسبب CORS.
// الفورم يرسل بشكل عادي، FormSubmit يرجع المستخدم لنفس الصفحة مع ?sent=1

const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = form?.querySelector('button[type="submit"]');
const formNext = document.getElementById('formNext');

function setStatus(msg, type) {
  if (!formStatus) return;
  const colors = {
    info:    'text-slate-600',
    success: 'text-emerald-700 font-bold',
    error:   'text-rose-600',
  };
  formStatus.textContent = msg;
  formStatus.className = `text-sm text-center ${colors[type] || colors.info}`;
  formStatus.classList.remove('hidden');
}

// عيّن قيمة _next ديناميكياً لتعود لنفس الصفحة الحالية مع علامة نجاح
if (formNext) {
  const u = new URL(window.location.href);
  u.searchParams.set('sent', '1');
  u.hash = 'contact';
  formNext.value = u.toString();
}

// تحقق إن جينا راجعين من إرسال ناجح
(function checkSentParam() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('sent') === '1') {
    // أظهر بانر نجاح ثابت في أعلى الصفحة
    const banner = document.createElement('div');
    banner.className =
      'fixed top-20 inset-x-4 sm:inset-x-auto sm:end-6 sm:start-auto sm:max-w-md z-[60] bg-emerald-600 text-white rounded-xl shadow-2xl p-4 flex items-start gap-3';
    banner.innerHTML = `
      <div class="shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
      </div>
      <div class="flex-1">
        <div class="font-extrabold">تم استلام طلبك بنجاح</div>
        <div class="text-sm text-white/90 mt-1">سنتواصل معك خلال 24 ساعة.</div>
      </div>
      <button class="text-white/80 hover:text-white" aria-label="إغلاق">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    `;
    document.body.appendChild(banner);
    banner.querySelector('button').addEventListener('click', () => banner.remove());
    setTimeout(() => banner.remove(), 8000);

    // نظّف رابط الصفحة من ?sent=1
    const cleanUrl = window.location.pathname + window.location.hash;
    window.history.replaceState({}, '', cleanUrl);
  }
})();

// تحقّق بسيط قبل الإرسال — إذا الحقول فاضية امنع الإرسال
form?.addEventListener('submit', (e) => {
  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  const org = (data.get('organization') || '').toString().trim();
  const email = (data.get('email') || '').toString().trim();

  if (!name || !org || !email) {
    e.preventDefault();
    setStatus('الرجاء تعبئة الحقول المطلوبة.', 'error');
    return;
  }

  setStatus('جاري الإرسال...', 'info');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري الإرسال...';
    submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
  }
  // لا نمنع الإرسال — يكمل بشكل طبيعي إلى FormSubmit
});
