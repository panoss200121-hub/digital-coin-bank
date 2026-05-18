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
    label: "Institutional trust layer",
    title: "Compliance-aware infrastructure for digital coin change",
    intro:
      "Digital Coin Bank is an MVP concept, not a live regulated banking product yet. Legal, regulatory, tax and partner review would be required before launch.",
    disclaimer: ["MVP concept only", "Not licensed or approved as a banking product", "Bank, EMI or payment provider partnership may be required", "No real money movement or investment execution in this demo"],
    trace: ["Receipt ID", "Merchant ID", "User ID", "Wallet ID", "Timestamp", "Transaction reference", "Ledger entry", "Review status"],
    aml: ["Maximum change threshold", "Suspicious pattern detection", "Duplicate receipt detection", "Velocity monitoring", "Wallet freeze readiness", "Admin review simulation"],
    tax: ["Normal receipt still issued for the purchase", "Coin-change wallet credit separately recorded", "No hidden sale revenue", "Audit trail exists for pilot review"],
    investment:
      "Future investment features require separate regulatory review. The MVP provides no investment advice and does not execute investments.",
    riskTitle: "Compliance-aware does not mean approved.",
    riskText:
      "The purpose of this front-end MVP is to make traceability, limits and review flows visible before regulated providers, production rails or investment services are introduced.",
  },
  el: {
    nav: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    label: "Institutional trust layer",
    title: "Compliance-aware υποδομή για ψηφιακά ρέστα",
    intro:
      "Το Digital Coin Bank είναι MVP concept, όχι live ρυθμιζόμενο τραπεζικό προϊόν. Πριν από launch θα απαιτηθεί νομικός, ρυθμιστικός, φορολογικός και συνεργατικός έλεγχος.",
    disclaimer: ["Μόνο MVP concept", "Δεν είναι αδειοδοτημένο ή εγκεκριμένο τραπεζικό προϊόν", "Μπορεί να απαιτηθεί συνεργασία με τράπεζα, EMI ή payment provider", "Δεν υπάρχει πραγματική κίνηση χρημάτων ή investment execution στο demo"],
    trace: ["Receipt ID", "Merchant ID", "User ID", "Wallet ID", "Timestamp", "Transaction reference", "Ledger entry", "Review status"],
    aml: ["Maximum change threshold", "Suspicious pattern detection", "Duplicate receipt detection", "Velocity monitoring", "Wallet freeze readiness", "Admin review simulation"],
    tax: ["Η κανονική απόδειξη εκδίδεται για την αγορά", "Το coin-change wallet credit καταγράφεται ξεχωριστά", "Δεν δημιουργείται κρυφό έσοδο πώλησης", "Υπάρχει audit trail για pilot review"],
    investment:
      "Μελλοντικές επενδυτικές λειτουργίες απαιτούν ξεχωριστή ρυθμιστική αξιολόγηση. Το MVP δεν παρέχει επενδυτική συμβουλή και δεν εκτελεί επενδύσεις.",
    riskTitle: "Compliance-aware δεν σημαίνει εγκεκριμένο.",
    riskText:
      "Σκοπός αυτού του front-end MVP είναι να κάνει ορατά το traceability, τα όρια και τα review flows πριν προστεθούν regulated providers, production rails ή investment services.",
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

function AuditVisual() {
  const matrix = [
    ["Receipt ID", "R-2048", "verified"],
    ["Merchant ID", "M-1182", "linked"],
    ["Wallet ID", "W-8841", "matched"],
    ["Timestamp", "14:32", "sealed"],
    ["AML threshold", "OK", "passed"],
    ["Audit trail", "active", "recorded"],
    ["Admin review", "standby", "ready"],
  ];

  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/35 backdrop-blur-xl">
      <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#061326]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Compliance matrix</p>
          <span className="rounded-full bg-[#fff0bd] px-3 py-1 text-xs font-black text-[#8a6416]">review ready</span>
        </div>
        <div className="mt-5 grid gap-2">
          {matrix.map(([field, value, status]) => (
            <div key={field} className="grid grid-cols-[1fr_0.7fr_0.7fr] gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-xs">
              <span className="font-black text-slate-500">{field}</span>
              <span className="font-black text-[#061326]">{value}</span>
              <span className="rounded-full bg-[#eaf7ff] px-2 py-1 text-center font-black text-[#1670a7]">{status}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-[#061326] p-4 text-white">
          <div className="flex items-center justify-between text-xs font-black">
            <span className="text-slate-400">audit trail</span>
            <span className="text-[#9de6ff]">Recorded</span>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-white/10">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72] dcb-flow-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompliancePage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />

      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.22),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.12),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">{t.label}</p>
            <h1 className="mt-8 max-w-5xl text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
          </div>
          <AuditVisual />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">{language === "en" ? "MVP disclaimer" : "MVP disclaimer"}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.disclaimer.map((item) => <div key={item} className="rounded-[2rem] border border-slate-200 bg-white p-6 text-sm font-bold leading-6 text-slate-700 shadow-sm">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">Traceability framework</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">Records before claims.</h2>
            <p className="mt-5 leading-8 text-slate-300">Every future wallet credit should be explainable, reviewable and linked to the original purchase context.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.trace.map((item) => <div key={item} className="rounded-2xl border border-slate-200 bg-[#f7fbff] px-5 py-4 text-sm font-black text-slate-700">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">AML-aware controls</p>
            <div className="mt-6 grid gap-3">
              {t.aml.map((item) => <div key={item} className="rounded-2xl bg-[#f4f8fb] px-5 py-4 text-sm font-bold text-slate-700">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">Tax / AADE traceability logic</p>
            <div className="mt-6 grid gap-3">
              {t.tax.map((item) => <div key={item} className="rounded-2xl bg-[#f4f8fb] px-5 py-4 text-sm font-bold text-slate-700">{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] border border-[#f0cc72]/25 bg-[#f0cc72]/10 p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">Future investment compliance</p>
            <p className="mt-5 text-2xl font-black leading-9">{t.investment}</p>
          </div>
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9de6ff]">Risk clarity</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">{t.riskTitle}</h2>
            <p className="mt-5 leading-8 text-slate-300">{t.riskText}</p>
            <Link href="/pilot" className="mt-8 inline-flex rounded-full bg-[#f0cc72] px-6 py-4 text-sm font-black text-[#061326]">Pilot</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
