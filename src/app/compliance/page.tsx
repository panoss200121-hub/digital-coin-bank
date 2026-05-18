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
    title: "Compliance-aware infrastructure for digital coin change",
    intro:
      "Digital Coin Bank is an MVP concept, not a live regulated banking product. The pilot model is designed to make traceability, limits and review workflows visible before any launch.",
    disclaimer: "Any live implementation would require legal, regulatory, tax and partner approval. No real money movement or investment execution is active in this demo.",
    traceTitle: "Traceability framework",
    trace: ["Receipt ID", "Merchant ID", "User ID", "Wallet ID", "Timestamp", "Transaction reference", "Ledger entry", "Review status"],
    controlsTitle: "AML-aware pilot controls",
    controls: ["Maximum change threshold", "Suspicious pattern detection", "Duplicate receipt detection", "Velocity monitoring", "Wallet freeze readiness", "Admin review simulation"],
    taxTitle: "Tax and receipt separation",
    tax: ["Normal receipt remains the purchase record", "Coin-change credit is recorded separately", "No hidden sale revenue", "Audit trail exists for review"],
    investmentTitle: "Investment layer regulatory separation",
    investment:
      "The wallet MVP is separate from any future investment execution. Investment advice, portfolio management, suitability checks, risk disclosure, fee transparency and KYC/AML would require regulated partner and legal review.",
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    title: "Compliance-aware υποδομή για ψηφιακά ρέστα",
    intro:
      "Το Digital Coin Bank είναι MVP concept, όχι live ρυθμιζόμενο τραπεζικό προϊόν. Το pilot model δείχνει traceability, limits και review workflows πριν από οποιοδήποτε launch.",
    disclaimer: "Κάθε live υλοποίηση θα απαιτούσε νομική, ρυθμιστική, φορολογική και partner έγκριση. Δεν υπάρχει real money movement ή investment execution στο demo.",
    traceTitle: "Traceability framework",
    trace: ["Receipt ID", "Merchant ID", "User ID", "Wallet ID", "Timestamp", "Transaction reference", "Ledger entry", "Review status"],
    controlsTitle: "AML-aware pilot controls",
    controls: ["Maximum change threshold", "Suspicious pattern detection", "Duplicate receipt detection", "Velocity monitoring", "Wallet freeze readiness", "Admin review simulation"],
    taxTitle: "Tax και receipt separation",
    tax: ["Η κανονική απόδειξη παραμένει purchase record", "Το coin-change credit καταγράφεται χωριστά", "Δεν δημιουργείται κρυφό sale revenue", "Υπάρχει audit trail για review"],
    investmentTitle: "Ρυθμιστικός διαχωρισμός investment layer",
    investment:
      "Το wallet MVP είναι ξεχωριστό από μελλοντικό investment execution. Investment advice, portfolio management, suitability checks, risk disclosure, fee transparency και KYC/AML θα απαιτούσαν regulated partner και legal review.",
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

function ComplianceVisual() {
  const rows = [["R-2048", "M-1182", "W-DCB-01", "OK"], ["R-2050", "M-4470", "W-DCB-09", "Blocked"], ["R-2051", "M-2201", "W-DCB-04", "Review"]];
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
      <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Audit console</p>
        <div className="mt-5 space-y-3">
          {rows.map(([receipt, merchant, wallet, status]) => (
            <div key={receipt} className="grid grid-cols-4 gap-2 rounded-2xl bg-white p-4 text-sm">
              <span className="font-semibold">{receipt}</span>
              <span className="text-slate-500">{merchant}</span>
              <span className="text-slate-500">{wallet}</span>
              <span className={status === "OK" ? "font-semibold text-emerald-700" : status === "Blocked" ? "font-semibold text-red-600" : "font-semibold text-[#a87922]"}>{status}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Policy check</p>
          <p className="mt-2 font-semibold">Change-only threshold · duplicate receipt · review queue</p>
        </div>
      </div>
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold tracking-tight text-[#08111f]">{title}</h2>
      <div className="mt-6 grid gap-3">
        {items.map((item) => <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">{item}</div>)}
      </div>
    </div>
  );
}

export default function CompliancePage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <path d="M122 144H622V430H122z" stroke="currentColor" />
          <path d="M190 220H554M190 284H554M190 348H554" stroke="currentColor" strokeOpacity=".55" />
          <circle cx="592" cy="220" r="8" fill="#2f8cff" fillOpacity=".25" />
          <circle cx="592" cy="284" r="8" fill="#d7b46a" fillOpacity=".22" />
          <path d="M82 470C232 358 376 450 698 156" stroke="#2f8cff" strokeOpacity=".18" />
        </svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <p className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-sm leading-7 text-slate-300">{t.disclaimer}</p>
          </div>
          <ComplianceVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <ListBlock title={t.traceTitle} items={t.trace} />
          <ListBlock title={t.controlsTitle} items={t.controls} />
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ListBlock title={t.taxTitle} items={t.tax} />
          <div className="rounded-[32px] border border-slate-200 bg-[#08111f] p-8 text-white">
            <h2 className="text-2xl font-semibold">{t.investmentTitle}</h2>
            <p className="mt-5 leading-7 text-slate-300">{t.investment}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
