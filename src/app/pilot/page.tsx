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
    label: "Controlled demo proposal",
    title: "Pilot-ready cash-to-digital coin infrastructure",
    intro:
      "A serious pilot can test selected merchants, simulated wallet credits, receipt-backed ledger entries and compliance review flows before any real financial integrations.",
    stages: ["Selected merchants", "Simulated POS / manual flow", "Customer wallet demo", "Receipt and ledger tracking", "AML threshold monitoring", "Admin review simulation", "Feedback and validation", "Future bank / EMI integration"],
    audiences: ["Bakeries", "Cafes", "Pharmacies", "Mini markets", "Supermarkets", "Banks / fintech partners"],
    roles: [
      ["Customer", "Views wallet balance, ledger history, savings milestones and future investment previews."],
      ["Merchant", "Submits coin-change transfer with receipt ID, merchant ID, operator reference and wallet ID."],
      ["Admin / Compliance", "Reviews AML alerts, duplicate receipts, threshold breaches and audit logs."],
    ],
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notReal: ["No real money movement", "No actual bank connection", "No real KYC provider", "No real investment execution", "No production payment rails"],
    ctaTitle: "Validate the model before regulated integrations.",
    ctaText:
      "The pilot should prove that customers understand the digital piggy bank, merchants can operate the change flow and compliance teams can review traceable events.",
  },
  el: {
    nav: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    label: "Ελεγχόμενη demo πρόταση",
    title: "Pilot-ready υποδομή για cash-to-digital ρέστα",
    intro:
      "Ένα σοβαρό pilot μπορεί να δοκιμάσει επιλεγμένους εμπόρους, simulated wallet credits, receipt-backed ledger entries και compliance review flows πριν από πραγματικές χρηματοοικονομικές διασυνδέσεις.",
    stages: ["Επιλεγμένοι έμποροι", "Simulated POS / manual flow", "Customer wallet demo", "Receipt and ledger tracking", "AML threshold monitoring", "Admin review simulation", "Feedback and validation", "Μελλοντική bank / EMI integration"],
    audiences: ["Φούρνοι", "Καφέ", "Φαρμακεία", "Mini markets", "Supermarkets", "Τράπεζες / fintech partners"],
    roles: [
      ["Customer", "Βλέπει wallet balance, ledger history, savings milestones και future investment previews."],
      ["Merchant", "Υποβάλλει coin-change transfer με receipt ID, merchant ID, operator reference και wallet ID."],
      ["Admin / Compliance", "Ελέγχει AML alerts, duplicate receipts, threshold breaches και audit logs."],
    ],
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notReal: ["Δεν υπάρχει πραγματική κίνηση χρημάτων", "Δεν υπάρχει πραγματική τραπεζική σύνδεση", "Δεν υπάρχει real KYC provider", "Δεν υπάρχει investment execution", "Δεν υπάρχουν production payment rails"],
    ctaTitle: "Επικύρωση του μοντέλου πριν από regulated integrations.",
    ctaText:
      "Το pilot πρέπει να αποδείξει ότι οι πελάτες κατανοούν τον ψηφιακό κουμπαρά, οι έμποροι μπορούν να λειτουργήσουν τη ροή ρέστων και οι compliance ομάδες μπορούν να ελέγξουν traceable events.",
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
          <Link href="/#demo-suite" className="hover:text-white">Demo</Link>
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

function PilotDashboard() {
  const roadmap = [
    "Selected merchants",
    "Simulated wallet transfer",
    "Ledger tracking",
    "AML review",
    "Partner integration later",
  ];

  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/35 backdrop-blur-xl">
      <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#061326]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Pilot dashboard</p>
          <span className="rounded-full bg-[#dff5ff] px-3 py-1 text-xs font-black text-[#1670a7]">controlled</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ["24", "wallet credits"],
            ["6", "merchants"],
            ["1", "alert"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-3xl font-black">{value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-3xl bg-[#061326] p-5 text-white">
          <p className="text-sm text-slate-400">Latest transfer</p>
          <div className="mt-3 flex items-center justify-between">
            <div><p className="font-black">Fresh Bakery</p><p className="text-xs text-slate-400">Receipt R-2048</p></div>
            <p className="text-2xl font-black text-[#f0cc72]">+EUR 0.58</p>
          </div>
          <div className="mt-4 rounded-2xl border border-[#f0cc72]/25 bg-[#f0cc72]/10 px-4 py-3 text-xs font-black text-[#ffe4a1]">AML threshold OK</div>
        </div>
        <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">
            Pilot roadmap
          </p>
          <div className="relative mt-5 grid gap-3">
            <div className="absolute bottom-3 left-3 top-3 w-px bg-gradient-to-b from-[#2f8cff] via-[#f0cc72] to-slate-200" />
            {roadmap.map((item, index) => (
              <div key={item} className="relative flex items-center gap-3 pl-1">
                <div className={`z-10 h-5 w-5 rounded-full border-4 border-white ${index < 4 ? "bg-[#2f8cff] shadow-lg shadow-[#2f8cff]/25" : "bg-[#f0cc72]"}`} />
                <span className="rounded-2xl bg-[#f4f8fb] px-4 py-3 text-xs font-black text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PilotPage() {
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
          </div>
          <PilotDashboard />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">{language === "en" ? "Pilot stages" : "Στάδια pilot"}</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {t.stages.map((stage, index) => (
              <article key={stage} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-4xl font-black text-[#dceaff]">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-6 font-black leading-6 text-slate-700">{stage}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">{language === "en" ? "Pilot audiences" : "Pilot audiences"}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {t.audiences.map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-bold text-slate-200">{item}</span>)}
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.roles.map(([title, text]) => (
              <article key={title} className="rounded-[2rem] border border-slate-200 bg-[#f7fbff] p-6">
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">
            {language === "en" ? "Pilot demo environment" : "Άνοιγμα pilot demos"}
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Present the pilot through three simulated roles: customer wallet,
            merchant console and admin / compliance controls.
          </p>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {[
              ["/customer-demo", "Customer demo", "Demo wallet and coin-credit history."],
              ["/merchant-demo", "Merchant console", "Cash checkout and coin-change transfer simulation."],
              ["/admin-demo", "Admin controls", "Ledger, AML and review control layer."],
            ].map(([href, title, text]) => (
              <Link key={href} href={href} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" />
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">{language === "en" ? "What is simulated" : "Τι είναι simulated"}</p>
            <div className="mt-6 grid gap-3">
              {t.simulated.map((item) => <div key={item} className="rounded-2xl bg-[#f4f8fb] px-5 py-4 text-sm font-bold text-slate-700">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-[#f0cc72]/40 bg-[#fff8df] p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#8a6416]">{language === "en" ? "What is not real yet" : "Τι δεν είναι πραγματικό ακόμα"}</p>
            <div className="mt-6 grid gap-3">
              {t.notReal.map((item) => <div key={item} className="rounded-2xl bg-white px-5 py-4 text-sm font-bold text-[#6b5420] shadow-sm">{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8 lg:grid-cols-[1fr_0.45fr]">
          <div>
            <h2 className="text-4xl font-black tracking-[-0.04em]">{t.ctaTitle}</h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">{t.ctaText}</p>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <Link href="/customer-demo" className="rounded-full bg-[#f0cc72] px-6 py-4 text-center text-sm font-black text-[#061326]">Test the MVP flow</Link>
            <Link href="/merchant-demo" className="rounded-full border border-white/15 px-6 py-4 text-center text-sm font-black text-white">Open the merchant console</Link>
            <Link href="/admin-demo" className="rounded-full border border-white/15 px-6 py-4 text-center text-sm font-black text-white">Review compliance controls</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
