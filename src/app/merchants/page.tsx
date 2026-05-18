"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const nav = {
  en: [["Flow", "/how-it-works"], ["Merchants", "/merchants"], ["Investments", "/investments"], ["Compliance", "/compliance"], ["Pilot", "/pilot"], ["Demo", "/#demo-suite"]],
  el: [["Ροή", "/how-it-works"], ["Έμποροι", "/merchants"], ["Επενδύσεις", "/investments"], ["Συμμόρφωση", "/compliance"], ["Pilot", "/pilot"], ["Demo", "/#demo-suite"]],
};

const copy = {
  en: {
    subtitle: "Coin change infrastructure",
    badge: "MVP concept",
    title: "Accept cash as usual. Digitize only the coin-change moment.",
    intro:
      "Digital Coin Bank gives shops a practical way to reduce loose coin handling without changing the payment flow. Cash remains cash. Only the spare change becomes wallet value.",
    primary: "Open merchant console",
    secondary: "Review pilot plan",
    methodsTitle: "Three ways to route change",
    methods: [
      ["POS integration", "For chains that want change calculation prepared inside checkout."],
      ["QR / wallet code", "For everyday stores where the customer presents a wallet reference."],
      ["Manual entry", "For controlled pilots with receipt, merchant and operator references."],
    ],
    benefitsTitle: "Commercial value for cash-heavy retail",
    benefits: ["Less physical coin handling", "Faster checkout close", "Modern experience for cash customers", "Receipt-backed traceability", "Pilot-ready operating controls", "Future customer engagement through savings goals"],
    controlsTitle: "Operating controls built into the pilot model",
    controls: ["Maximum change threshold", "Receipt ID required", "Merchant ID required", "Operator traceability", "Duplicate receipt detection", "AML alert logic", "Audit trail"],
    segmentsTitle: "Where the flow fits first",
    segments: ["Bakeries", "Cafes", "Pharmacies", "Kiosks", "Mini markets", "Supermarkets", "Retail chains"],
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    title: "Δέχεστε μετρητά κανονικά. Ψηφιοποιείτε μόνο τη στιγμή των ρέστων.",
    intro:
      "Το Digital Coin Bank δίνει στα καταστήματα πρακτικό τρόπο να μειώσουν τη διαχείριση κερμάτων χωρίς να αλλάζει η πληρωμή. Τα μετρητά παραμένουν μετρητά. Μόνο τα ρέστα γίνονται wallet value.",
    primary: "Open merchant console",
    secondary: "Review pilot plan",
    methodsTitle: "Τρεις τρόποι δρομολόγησης",
    methods: [
      ["POS integration", "Για αλυσίδες που θέλουν change calculation μέσα στο checkout."],
      ["QR / wallet code", "Για καθημερινά καταστήματα όπου ο πελάτης δείχνει wallet reference."],
      ["Manual entry", "Για ελεγχόμενα pilots με receipt, merchant και operator references."],
    ],
    benefitsTitle: "Αξία για cash-heavy retail",
    benefits: ["Λιγότερη διαχείριση κερμάτων", "Πιο γρήγορο checkout close", "Σύγχρονη εμπειρία για cash customers", "Traceability με απόδειξη", "Pilot-ready controls", "Μελλοντικό engagement μέσω savings goals"],
    controlsTitle: "Controls στο pilot model",
    controls: ["Maximum change threshold", "Receipt ID required", "Merchant ID required", "Operator traceability", "Duplicate receipt detection", "AML alert logic", "Audit trail"],
    segmentsTitle: "Πού ταιριάζει πρώτα",
    segments: ["Φούρνοι", "Καφέ", "Φαρμακεία", "Περίπτερα", "Mini markets", "Supermarkets", "Αλυσίδες λιανικής"],
  },
};

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08111f]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d7b46a]/30 bg-white text-sm font-semibold text-[#08111f]">DCB</span>
          <span><span className="block text-sm font-semibold text-white">Digital Coin Bank</span><span className="block text-[11px] text-slate-400">{t.subtitle}</span></span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm text-slate-300 lg:flex">
          {nav[language].map(([label, href]) => <Link key={href} href={href} className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-[#d7b46a]/30 bg-[#d7b46a]/10 px-3 py-1 text-xs font-medium text-[#e9d59a] sm:inline-flex">{t.badge}</span>
          <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300">
            {(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 ${language === item ? "bg-white text-[#08111f]" : "hover:text-white"}`}>{item.toUpperCase()}</button>)}
          </div>
        </div>
      </div>
    </header>
  );
}

function MerchantVisual() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
      <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Merchant console</p>
            <p className="mt-1 text-xl font-semibold">Counter checkout</p>
          </div>
          <span className="rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold text-[#1769d1]">Ready</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Cash paid", "EUR 10.00"],
            ["Purchase", "EUR 9.42"],
            ["Change owed", "EUR 0.58"],
            ["Wallet code", "DCB-A1B2"],
            ["Receipt", "R-2048"],
            ["Merchant", "M-1182"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-4">
              <p className="text-xs text-slate-500">{label}</p>
              <p className={label === "Change owed" ? "mt-2 font-semibold text-[#a87922]" : "mt-2 font-semibold"}>{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-[#08111f] px-4 py-3 text-center text-sm font-semibold text-white">Send coin change to wallet</div>
      </div>
    </div>
  );
}

export default function MerchantsPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <rect x="118" y="160" width="180" height="112" rx="22" stroke="currentColor" />
          <rect x="478" y="118" width="146" height="240" rx="28" stroke="currentColor" />
          <path d="M298 216H478" stroke="#2f8cff" strokeOpacity=".28" />
          <circle cx="388" cy="216" r="7" fill="#d7b46a" fillOpacity=".35" />
          <path d="M88 410C204 328 286 388 410 300C518 224 596 232 710 170" stroke="currentColor" />
        </svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/merchant-demo" className="rounded-full bg-[#2f8cff] px-6 py-3 text-center text-sm font-semibold text-white">{t.primary}</Link>
              <Link href="/pilot" className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white">{t.secondary}</Link>
            </div>
          </div>
          <MerchantVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">{t.methodsTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">Designed to start manually, integrate later, and remain traceable through every stage.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {t.methods.map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#08111f]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-slate-200 bg-[#f7f4ee] p-8">
            <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">{t.benefitsTitle}</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.benefits.map((item) => <div key={item} className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">{t.controlsTitle}</h2>
            <div className="mt-8 space-y-3">
              {t.controls.map((item) => <div key={item} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"><span>{item}</span><span className="text-xs font-semibold text-[#1769d1]">Pilot control</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0b1627] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight">{t.segmentsTitle}</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {t.segments.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-slate-200">{item}</span>)}
          </div>
        </div>
      </section>
    </main>
  );
}
