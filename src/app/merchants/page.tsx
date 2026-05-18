"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const routes = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const copy = {
  en: {
    nav: ["Flow", "Merchants", "Compliance", "Pilot"],
    subtitle: "Coin change infrastructure",
    badge: "MVP concept",
    label: "For shops, cafes, pharmacies and chains",
    title: "Accept cash as usual. Digitize only the coin-change moment.",
    intro:
      "Digital Coin Bank gives merchants a modern way to return spare coins without changing how customers pay. Cash remains cash. Only the change becomes wallet value.",
    primary: "Open pilot plan",
    secondary: "View controls",
    methods: [
      ["POS integration", "For larger chains that want change calculation and wallet credit preparation inside the checkout system."],
      ["QR / wallet code", "For shops where the customer shows a wallet code and the merchant routes only the change amount."],
      ["Manual entry", "For MVP pilots with receipt ID, merchant ID, operator reference and change amount."],
    ],
    benefits: ["Less physical coin handling", "Faster cash checkout", "Modern experience for cash customers", "Traceable transaction references", "Pilot-ready operating model"],
    controls: ["Maximum change threshold", "Receipt ID required", "Merchant ID required", "Operator traceability", "Duplicate receipt detection", "AML alert logic", "Audit trail"],
    segments: ["Bakeries", "Cafes", "Pharmacies", "Kiosks", "Mini markets", "Supermarkets", "Retail chains"],
    ctaTitle: "A practical upgrade for cash-heavy retail.",
    ctaText:
      "Start with selected merchants, strict change limits and simulated wallet credits. Prove the workflow before POS integrations or production rails.",
  },
  el: {
    nav: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    label: "Για καταστήματα, καφέ, φαρμακεία και αλυσίδες",
    title: "Δέχεστε μετρητά κανονικά. Ψηφιοποιείτε μόνο τη στιγμή των ρέστων.",
    intro:
      "Το Digital Coin Bank δίνει στους εμπόρους έναν σύγχρονο τρόπο επιστροφής μικρών κερμάτων χωρίς να αλλάζει ο τρόπος πληρωμής. Τα μετρητά παραμένουν μετρητά. Μόνο τα ρέστα γίνονται wallet value.",
    primary: "Άνοιγμα pilot plan",
    secondary: "Δες τους ελέγχους",
    methods: [
      ["POS integration", "Για μεγαλύτερες αλυσίδες που θέλουν υπολογισμό ρέστων και wallet credit μέσα στο checkout system."],
      ["QR / wallet code", "Για καταστήματα όπου ο πελάτης δείχνει wallet code και ο έμπορος στέλνει μόνο το ποσό των ρέστων."],
      ["Manual entry", "Για MVP pilots με receipt ID, merchant ID, operator reference και ποσό ρέστων."],
    ],
    benefits: ["Λιγότερη διαχείριση κερμάτων", "Πιο γρήγορο cash checkout", "Σύγχρονη εμπειρία για cash customers", "Traceable transaction references", "Pilot-ready operating model"],
    controls: ["Maximum change threshold", "Υποχρεωτικό receipt ID", "Υποχρεωτικό merchant ID", "Operator traceability", "Duplicate receipt detection", "AML alert logic", "Audit trail"],
    segments: ["Φούρνοι", "Καφέ", "Φαρμακεία", "Περίπτερα", "Mini markets", "Supermarkets", "Αλυσίδες λιανικής"],
    ctaTitle: "Πρακτική αναβάθμιση για cash-heavy retail.",
    ctaText:
      "Ξεκινήστε με επιλεγμένους εμπόρους, αυστηρά όρια ρέστων και simulated wallet credits. Αποδείξτε τη ροή πριν από POS integrations ή production rails.",
  },
};

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07172c]/80 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f5d98b] to-[#9f7422] text-xs font-black text-[#061326]">DCB</div>
          <div><p className="text-sm font-black text-white">Digital Coin Bank</p><p className="hidden text-xs text-slate-400 sm:block">{t.subtitle}</p></div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 lg:flex">
          {t.nav.map((item, index) => <Link key={item} href={routes[index]} className="hover:text-white">{item}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
            {(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 text-xs font-black uppercase ${language === item ? "bg-[#f0cc72] text-[#061326]" : "text-slate-400"}`}>{item}</button>)}
          </div>
          <span className="hidden rounded-full border border-[#f0cc72]/30 px-4 py-2 text-xs font-black text-[#f0cc72] sm:inline-flex">{t.badge}</span>
        </div>
      </div>
    </header>
  );
}

function MerchantConsole() {
  return (
    <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/35 backdrop-blur-xl">
      <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#2f8cff]/30 blur-3xl" />
      <div className="absolute left-8 right-8 top-[52%] hidden h-px bg-gradient-to-r from-[#f0cc72] via-[#2f8cff] to-transparent dcb-flow-line sm:block" />
      <div className="absolute left-1/2 top-[52%] hidden h-7 w-7 -translate-y-1/2 rounded-full bg-[#f0cc72] shadow-2xl shadow-[#f0cc72]/40 dcb-transfer-dot sm:block" />
      <div className="relative rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#061326]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Merchant console</p>
          <span className="rounded-full bg-[#dff5ff] px-3 py-1 text-xs font-black text-[#1670a7]">pilot mode</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Cash sale</p><p className="mt-2 text-2xl font-black">EUR 9.42</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Cash paid</p><p className="mt-2 text-2xl font-black">EUR 10.00</p></div>
        </div>
        <div className="mt-3 rounded-3xl border border-[#f0cc72]/60 bg-[#fff8df] p-5">
          <p className="text-sm font-black text-[#8a6416]">Coin change to send</p>
          <p className="mt-2 text-4xl font-black">EUR 0.58</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-black text-[#8a6416]">
            <span className="h-2 w-2 rounded-full bg-[#2f8cff] dcb-pulse" />
            active transfer pulse
          </div>
        </div>
        <div className="mt-3 rounded-3xl bg-[#061326] p-5 text-white">
          <p className="text-sm text-slate-400">Customer wallet code</p>
          <div className="mt-3 grid grid-cols-5 gap-1">
            {Array.from({ length: 25 }).map((_, index) => <div key={index} className={`h-4 rounded ${index % 3 === 0 ? "bg-white" : "bg-white/20"}`} />)}
          </div>
          <button className="mt-5 w-full rounded-full bg-[#f0cc72] px-5 py-3 text-sm font-black text-[#061326] shadow-lg shadow-[#f0cc72]/20" type="button">Send to Coin Bank wallet</button>
          <div className="mt-3 rounded-2xl border border-[#77d5ff]/25 bg-[#77d5ff]/10 px-4 py-3 text-xs font-black text-[#9de6ff]">
            Ledger recorded
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MerchantsPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />

      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.25),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.14),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">{t.label}</p>
            <h1 className="mt-8 max-w-5xl text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/pilot" className="rounded-full bg-[#f0cc72] px-7 py-4 text-center text-sm font-black text-[#061326]">{t.primary}</Link>
              <a href="#controls" className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-center text-sm font-black text-white">{t.secondary}</a>
            </div>
          </div>
          <MerchantConsole />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">{language === "en" ? "Three ways to send coin change." : "Τρεις τρόποι αποστολής ρέστων."}</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {t.methods.map(([title, text]) => (
              <article key={title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" />
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="controls" className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">{language === "en" ? "Merchant benefits" : "Οφέλη εμπόρων"}</p>
            <div className="mt-6 grid gap-3">
              {t.benefits.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 text-sm font-bold text-slate-200">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-[#f4f8fb] p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">{language === "en" ? "Operational controls" : "Λειτουργικοί έλεγχοι"}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.controls.map((item) => <div key={item} className="rounded-2xl bg-white px-5 py-4 text-sm font-bold text-slate-700 shadow-sm">{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">{language === "en" ? "Ideal merchant segments" : "Ιδανικά merchant segments"}</h2>
          <div className="mt-10 flex flex-wrap gap-3">
            {t.segments.map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 shadow-sm">{item}</span>)}
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 lg:grid-cols-[1fr_0.45fr]">
          <div>
            <h2 className="text-4xl font-black tracking-[-0.04em]">{t.ctaTitle}</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">{t.ctaText}</p>
          </div>
          <Link href="/pilot" className="self-end rounded-full bg-[#f0cc72] px-6 py-4 text-center text-sm font-black text-[#061326]">Pilot</Link>
        </div>
      </section>
    </main>
  );
}
