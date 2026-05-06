"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";
import type { Locale } from "@/lib/i18n";

/**
 * All contact-form submissions go to this address. Edit this single
 * constant if it ever needs to change — every form on the site picks it up.
 *
 * Delivery is handled by Formsubmit.co (no backend needed for static export).
 * IMPORTANT: the very first submission triggers a one-time confirmation
 * email to this inbox; the recipient must click the activation link there
 * before subsequent submissions are forwarded.
 */
const CONTACT_EMAIL = "thanithaninn@gmail.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const TEXT = {
  ar: {
    name: "الاسم",
    org: "المنشأة",
    email: "البريد الإلكتروني",
    phone: "رقم الجوال",
    message: "كيف يمكننا مساعدتك؟",
    submit: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    success: "وصلتنا رسالتك. سنتواصل معك قريباً.",
    error: "تعذّر إرسال الرسالة. حاول مرّة أخرى أو راسلنا مباشرة.",
  },
  en: {
    name: "Name",
    org: "Company",
    email: "Email",
    phone: "Phone",
    message: "How can we help?",
    submit: "Send message",
    sending: "Sending…",
    success: "Got it. We'll be in touch shortly.",
    error: "Couldn't send the message. Please try again or email us directly.",
  },
} as const;

type Status = "idle" | "sending" | "sent" | "error";

type Props = {
  locale: Locale;
  /** Tag indicating which page the form was submitted from (e.g. "thani-pharma"). */
  productSlug?: string;
};

export default function ContactForm({ locale, productSlug }: Props) {
  const t = TEXT[locale];
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    // Formsubmit.co directives — these tune the email Formsubmit sends out
    // to the inbox. They are stripped from the message body itself.
    const subjectTag = productSlug ? `[${productSlug}]` : "[ثاني اثنين]";
    data.append("_subject", `${subjectTag} رسالة جديدة من الموقع`);
    data.append("_template", "table");
    data.append("_captcha", "false");

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("submission failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-accent-200 bg-accent-50/60 p-6">
        <CheckCircle2 className="mt-0.5 shrink-0 text-accent-600" size={22} />
        <p className="text-[15px] font-medium text-brand-600">{t.success}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      {productSlug && <input type="hidden" name="product" value={productSlug} />}

      <Field label={t.name} name="name" required />
      <Field label={t.org} name="organization" />
      <Field label={t.email} name="email" type="email" required />
      <Field label={t.phone} name="phone" type="tel" />

      <div className="sm:col-span-2">
        <label className="mb-1.5 block text-sm font-bold text-brand-500">
          {t.message} <span className="text-accent-600">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-700 outline-none transition focus:border-accent-400 focus:ring-2 focus:ring-accent-100"
        />
      </div>

      {status === "error" && (
        <div className="sm:col-span-2 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-[13px] text-rose-700">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <span>{t.error}</span>
        </div>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-7 text-sm font-bold text-white shadow-card transition hover:bg-brand-600 disabled:opacity-60 focus-ring"
        >
          <Send size={16} />
          {status === "sending" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-bold text-brand-500">
        {label}
        {required && <span className="ms-1 text-accent-600">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-700 outline-none transition focus:border-accent-400 focus:ring-2 focus:ring-accent-100"
      />
    </div>
  );
}
