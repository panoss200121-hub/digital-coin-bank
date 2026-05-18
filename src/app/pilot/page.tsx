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
    title: "Pilot-ready cash-to-digital coin infrastructure",
    intro:
      "A controlled pilot can test selected merchants, simulated wallet credits, receipt-backed ledger records and compliance review before any production rails.",
    primary: "Test the MVP flow",
    secondary: "Review controls",
    stagesTitle: "Pilot rollout architecture",
    stages: ["Coin-change wallet MVP", "Selected merchant pilot", "Ledger and compliance controls", "Savings goals", "Future bank-guided investment preview", "Regulated investment integration only after approval"],
    rolesTitle: "Three simulated roles",
    roles: [
      ["Customer", "Wallet balance, coin-change feed and savings progress."],
      ["Merchant", "Cash sale, change calculation and wallet transfer."],
      ["Admin / Compliance", "Ledger review, threshold alerts and audit actions."],
    ],
    simulatedTitle: "What the pilot simulates",
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notRealTitle: "What is not live yet",
    notReal: ["No real money movement", "No bank connection", "No real KYC provider", "No investment execution", "No production payment rails"],
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    title: "Pilot-ready υποδομή για cash-to-digital ρέστα",
    intro:
      "Ένα ελεγχόμενο pilot μπορεί να δοκιμάσει επιλεγμένους εμπόρους, simulated wallet credits, receipt-backed ledger records και compliance review πριν από production rails.",
    primary: "Test the MVP flow",
    secondary: "Review controls",
    stagesTitle: "Pilot rollout architecture",
    stages: ["Coin-change wallet MVP", "Selected merchant pilot", "Ledger and compliance controls", "Savings goals", "Future bank-guided investment preview", "Regulated investment integration only after approval"],
    rolesTitle: "Τρεις simulated ρόλοι",
    roles: [
      ["Customer", "Wallet balance, coin-change feed και savings progress."],
      ["Merchant", "Cash sale, change calculation και wallet transfer."],
      ["Admin / Compliance", "Ledger review, threshold alerts και audit actions."],
    ],
    simulatedTitle: "Τι προσομοιώνει το pilot",
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notRealTitle: "Τι δεν είναι live ακόμη",
    notReal: ["No real money movement", "No bank connection", "No real KYC provider", "No investment execution", "No production payment rails"],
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

function PilotVisual() {
  const stages = ["Merchants", "Wallet", "Ledger", "Review", "Partner"];
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
      <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Pilot control panel</p>
        <div className="mt-6 space-y-4">
          {stages.map((stage, index) => (
            <div key={stage} className="flex items-center gap-4 rounded-2xl bg-white p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf3ff] text-sm font-semibold text-[#1769d1]">{index + 1}</span>
              <div className="flex-1">
                <p className="font-semibold">{stage}</p>
                <div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-[#2f8cff]" style={{ width: `${50 + index * 9}%` }} /></div>
              </div>
              <span className="text-xs font-semibold text-emerald-700">Pilot</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PilotPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <path d="M134 158H266V290H134zM334 122H466V254H334zM534 190H666V322H534z" stroke="currentColor" />
          <path d="M266 224H334M466 188H534M200 290V408H600V322" stroke="#2f8cff" strokeOpacity=".22" />
          <circle cx="334" cy="188" r="8" fill="#d7b46a" fillOpacity=".25" />
        </svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/customer-demo" className="rounded-full bg-[#2f8cff] px-6 py-3 text-center text-sm font-semibold text-white">{t.primary}</Link>
              <Link href="/admin-demo" className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white">{t.secondary}</Link>
            </div>
          </div>
          <PilotVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">{t.stagesTitle}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.stages.map((stage, index) => (
              <div key={stage} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-[#2f8cff]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-semibold text-[#08111f]">{stage}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
          {t.roles.map(([title, text], index) => (
            <div key={title} className="rounded-[32px] border border-slate-200 bg-[#f7f4ee] p-8">
              <h2 className="text-2xl font-semibold text-[#08111f]">{title}</h2>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
              <Link href={index === 0 ? "/customer-demo" : index === 1 ? "/merchant-demo" : "/admin-demo"} className="mt-6 inline-flex text-sm font-semibold text-[#1769d1]">Open demo</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0b1627] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div><h2 className="text-3xl font-semibold">{t.simulatedTitle}</h2><div className="mt-6 flex flex-wrap gap-3">{t.simulated.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm">{item}</span>)}</div></div>
          <div><h2 className="text-3xl font-semibold">{t.notRealTitle}</h2><div className="mt-6 flex flex-wrap gap-3">{t.notReal.map((item) => <span key={item} className="rounded-full border border-red-300/20 bg-red-500/10 px-4 py-2 text-sm text-red-100">{item}</span>)}</div></div>
        </div>
      </section>
    </main>
  );
}
