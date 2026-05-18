"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const nav = {
  en: [
    ["Flow", "/how-it-works"],
    ["Merchants", "/merchants"],
    ["Investments", "/investments"],
    ["Compliance", "/compliance"],
    ["Pilot", "/pilot"],
    ["Demo", "/#demo-suite"],
  ],
  el: [
    ["Ροή", "/how-it-works"],
    ["Έμποροι", "/merchants"],
    ["Επενδύσεις", "/investments"],
    ["Συμμόρφωση", "/compliance"],
    ["Pilot", "/pilot"],
    ["Demo", "/#demo-suite"],
  ],
};

const copy = {
  en: {
    subtitle: "Coin change infrastructure",
    badge: "MVP concept",
    title: "How Digital Coin Bank works",
    intro:
      "The flow starts after a normal cash checkout, when coin change is owed. Digital Coin Bank routes only that change to a wallet and records the context around it.",
    primary: "Open merchant console",
    secondary: "Try wallet demo",
    steps: [
      ["Pay cash", "The customer pays EUR 10.00 at the counter."],
      ["Calculate change", "The purchase total is EUR 9.42, so coin change is EUR 0.58."],
      ["Choose wallet", "The customer shares a wallet code or QR reference."],
      ["Send value", "The merchant sends only the change amount."],
      ["Update balance", "The wallet receives +EUR 0.58."],
      ["Record trace", "Receipt, merchant, wallet, timestamp and threshold status are stored."],
    ],
    methodsTitle: "Transfer methods for a controlled pilot",
    methods: [
      ["POS integration", "For retail chains where checkout logic can prepare the change credit."],
      ["QR / wallet code", "For shops where the customer presents a wallet reference."],
      ["Manual entry", "For early pilots with receipt ID, merchant ID and amount controls."],
    ],
    blockTitle: "Change-only infrastructure",
    blockText:
      "A EUR 490 transfer presented as coin change should be blocked or sent to review. The product is not a way to convert arbitrary cash into wallet value.",
    finalTitle: "Different from Apple Pay or cards",
    finalText:
      "The customer does not pay through Digital Coin Bank. Cash remains the payment method. The product handles the post-purchase coin-change moment.",
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    title: "Πώς λειτουργεί το Digital Coin Bank",
    intro:
      "Η ροή ξεκινά μετά από κανονική πληρωμή με μετρητά, όταν οφείλονται ρέστα. Το Digital Coin Bank δρομολογεί μόνο αυτή την αξία στο wallet και καταγράφει το σχετικό context.",
    primary: "Open merchant console",
    secondary: "Try wallet demo",
    steps: [
      ["Πληρωμή μετρητών", "Ο πελάτης πληρώνει EUR 10.00 στο ταμείο."],
      ["Υπολογισμός ρέστων", "Η αγορά είναι EUR 9.42, άρα τα ρέστα είναι EUR 0.58."],
      ["Επιλογή wallet", "Ο πελάτης δείχνει wallet code ή QR reference."],
      ["Αποστολή αξίας", "Ο έμπορος στέλνει μόνο το ποσό των ρέστων."],
      ["Ενημέρωση υπολοίπου", "Το wallet λαμβάνει +EUR 0.58."],
      ["Καταγραφή trace", "Απόδειξη, merchant, wallet, timestamp και threshold status αποθηκεύονται."],
    ],
    methodsTitle: "Τρόποι μεταφοράς για ελεγχόμενο pilot",
    methods: [
      ["POS integration", "Για αλυσίδες όπου το checkout μπορεί να προετοιμάσει το change credit."],
      ["QR / wallet code", "Για καταστήματα όπου ο πελάτης δείχνει wallet reference."],
      ["Manual entry", "Για πρώιμα pilots με receipt ID, merchant ID και amount controls."],
    ],
    blockTitle: "Υποδομή μόνο για ρέστα",
    blockText:
      "Μια μεταφορά EUR 490 ως ρέστα πρέπει να μπλοκάρεται ή να πηγαίνει σε review. Το προϊόν δεν είναι τρόπος μετατροπής οποιουδήποτε cash σε wallet value.",
    finalTitle: "Διαφορετικό από Apple Pay ή κάρτες",
    finalText:
      "Ο πελάτης δεν πληρώνει μέσω Digital Coin Bank. Τα μετρητά παραμένουν ο τρόπος πληρωμής. Το προϊόν χειρίζεται τη στιγμή των ρέστων μετά την αγορά.",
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

function FlowVisual() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
      <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Cash paid", "EUR 10.00"],
            ["Purchase", "EUR 9.42"],
            ["Change", "EUR 0.58"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-4">
              <p className="text-xs text-slate-500">{label}</p>
              <p className={label === "Change" ? "mt-2 text-xl font-semibold text-[#a87922]" : "mt-2 text-xl font-semibold"}>{value}</p>
            </div>
          ))}
        </div>
        <div className="relative my-8 h-px bg-slate-200">
          <span className="absolute -top-1 left-1 h-2 w-2 animate-[transferDot_3s_ease-in-out_infinite] rounded-full bg-[#2f8cff]" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#08111f] p-4 text-white">
            <p className="text-xs text-slate-400">Wallet credit</p>
            <p className="mt-2 text-2xl font-semibold text-[#e9d59a]">+EUR 0.58</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Ledger</p>
            <p className="mt-2 text-sm font-semibold">R-2048 · M-1182 · Recorded</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-24 h-[520px] w-[760px] text-white/10" viewBox="0 0 760 520" fill="none" aria-hidden="true">
          <path d="M70 370C182 236 304 342 410 202C492 94 610 134 708 72" stroke="currentColor" />
          <path d="M128 170H284M284 170V278H448M448 278H630" stroke="#2f8cff" strokeOpacity=".22" />
          <circle cx="284" cy="170" r="8" fill="#d7b46a" fillOpacity=".25" />
          <circle cx="448" cy="278" r="8" fill="#2f8cff" fillOpacity=".28" />
        </svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/merchant-demo" className="rounded-full bg-[#2f8cff] px-6 py-3 text-center text-sm font-semibold text-white">{t.primary}</Link>
              <Link href="/customer-demo" className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white">{t.secondary}</Link>
            </div>
          </div>
          <FlowVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {t.steps.map(([title, text], index) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="text-sm font-semibold text-[#2f8cff]">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-5 text-lg font-semibold text-[#08111f]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">{t.methodsTitle}</h2>
            <p className="mt-5 leading-7 text-slate-600">{t.finalText}</p>
          </div>
          <div className="grid gap-4">
            {t.methods.map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-[#f7f4ee] p-6">
                <h3 className="text-lg font-semibold text-[#08111f]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1627] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-red-300/20 bg-red-500/10 p-8">
            <h2 className="text-2xl font-semibold">{t.blockTitle}</h2>
            <p className="mt-4 leading-7 text-red-100">{t.blockText}</p>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-8">
            <h2 className="text-2xl font-semibold">{t.finalTitle}</h2>
            <p className="mt-4 leading-7 text-slate-300">{t.finalText}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
