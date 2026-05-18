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
    heroLabel: "Starts after cash checkout",
    title: "How Digital Coin Bank works",
    intro:
      "The process begins only after a normal cash purchase, when coin change is owed. Digital Coin Bank routes that change to a wallet and records the transaction context.",
    methodsTitle: "Transfer methods",
    methods: [
      ["POS integration", "For chains and mature deployments where change can be prepared inside the POS after a cash sale."],
      ["QR / wallet code", "The customer shows a wallet code so the merchant can credit the correct wallet."],
      ["Manual merchant entry", "Best for MVP pilots: enter receipt ID, wallet reference and change amount."],
    ],
    timeline: [
      ["Customer pays cash", "EUR 10.00 is handed to the cashier."],
      ["Merchant calculates change", "The purchase total is EUR 9.42, so coin change is EUR 0.58."],
      ["Customer chooses Coin Bank", "The customer asks to send the spare coins digitally."],
      ["Merchant sends value", "POS, QR or manual entry routes only the change amount."],
      ["Wallet updates", "The customer sees +EUR 0.58 in the Coin Bank wallet."],
      ["Ledger trace is created", "Receipt, merchant, user, timestamp and AML threshold status are recorded."],
    ],
    traceTitle: "Ledger trace",
    blockedTitle: "Blocked suspicious scenario",
    blockedText:
      "If someone tries to convert EUR 490 as change from a EUR 500 cash payment, the system should flag or block it. This is change-only infrastructure, not a way to digitize arbitrary cash.",
    differenceTitle: "Different from Apple Pay or card payments",
    differenceText:
      "The customer does not pay through the app. Cash remains the payment method. Digital Coin Bank only handles the post-purchase coin-change value.",
    cta: "Merchant use case",
  },
  el: {
    nav: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    heroLabel: "Ξεκινά μετά το cash checkout",
    title: "Πώς λειτουργεί το Digital Coin Bank",
    intro:
      "Η διαδικασία ξεκινά μόνο μετά από μια κανονική αγορά με μετρητά, όταν οφείλονται ρέστα. Το Digital Coin Bank δρομολογεί αυτή την αξία στο wallet και καταγράφει το transaction context.",
    methodsTitle: "Τρόποι μεταφοράς",
    methods: [
      ["POS integration", "Για αλυσίδες και ώριμες υλοποιήσεις όπου τα ρέστα μπορούν να ετοιμάζονται μέσα στο POS μετά από cash sale."],
      ["QR / wallet code", "Ο πελάτης δείχνει wallet code ώστε ο έμπορος να πιστώσει το σωστό wallet."],
      ["Manual merchant entry", "Ιδανικό για MVP pilots: εισαγωγή receipt ID, wallet reference και ποσού ρέστων."],
    ],
    timeline: [
      ["Ο πελάτης πληρώνει με μετρητά", "EUR 10.00 δίνονται στο ταμείο."],
      ["Ο έμπορος υπολογίζει τα ρέστα", "Η αγορά είναι EUR 9.42, άρα τα κέρματα είναι EUR 0.58."],
      ["Ο πελάτης επιλέγει Coin Bank", "Ζητά να σταλούν τα ψιλά ψηφιακά."],
      ["Ο έμπορος στέλνει την αξία", "POS, QR ή manual entry δρομολογεί μόνο το ποσό των ρέστων."],
      ["Το wallet ενημερώνεται", "Ο πελάτης βλέπει +EUR 0.58 στο Coin Bank wallet."],
      ["Δημιουργείται ledger trace", "Απόδειξη, merchant, χρήστης, timestamp και AML threshold status καταγράφονται."],
    ],
    traceTitle: "Ledger trace",
    blockedTitle: "Μπλοκαρισμένο ύποπτο σενάριο",
    blockedText:
      "Αν κάποιος προσπαθήσει να μετατρέψει EUR 490 ως ρέστα από πληρωμή EUR 500, το σύστημα πρέπει να το επισημάνει ή να το μπλοκάρει. Αυτή είναι υποδομή μόνο για ρέστα, όχι τρόπος ψηφιοποίησης οποιουδήποτε cash.",
    differenceTitle: "Διαφορετικό από Apple Pay ή κάρτες",
    differenceText:
      "Ο πελάτης δεν πληρώνει μέσα από την εφαρμογή. Τα μετρητά παραμένουν ο τρόπος πληρωμής. Το Digital Coin Bank χειρίζεται μόνο την αξία των κερμάτων μετά την αγορά.",
    cta: "Merchant use case",
  },
};

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07172c]/80 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f5d98b] to-[#9f7422] text-xs font-black text-[#061326]">DCB</div>
          <div>
            <p className="text-sm font-black text-white">Digital Coin Bank</p>
            <p className="hidden text-xs text-slate-400 sm:block">{t.subtitle}</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 lg:flex">
          {t.nav.map((item, index) => (
            <Link key={item} href={routes[index]} className="transition hover:text-white">{item}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
            {(["en", "el"] as const).map((item) => (
              <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 text-xs font-black uppercase ${language === item ? "bg-[#f0cc72] text-[#061326]" : "text-slate-400"}`}>{item}</button>
            ))}
          </div>
          <span className="hidden rounded-full border border-[#f0cc72]/30 px-4 py-2 text-xs font-black text-[#f0cc72] sm:inline-flex">{t.badge}</span>
        </div>
      </div>
    </header>
  );
}

function TransactionVisual() {
  return (
    <div className="rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/35 backdrop-blur-xl">
      <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#061326]">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Transaction example</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Cash paid</p><p className="mt-2 text-2xl font-black">EUR 10.00</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">Purchase total</p><p className="mt-2 text-2xl font-black">EUR 9.42</p></div>
        </div>
        <div className="mt-3 rounded-3xl border border-[#f0cc72]/60 bg-[#fff8df] p-5">
          <p className="text-sm font-black text-[#8a6416]">Coin change owed</p>
          <p className="mt-2 text-4xl font-black">EUR 0.58</p>
        </div>
        <div className="mt-3 rounded-3xl bg-[#061326] p-5 text-white">
          <p className="text-sm text-slate-400">Coin Bank wallet</p>
          <p className="mt-2 text-4xl font-black text-[#f0cc72]">+EUR 0.58</p>
          <div className="mt-4 h-1.5 rounded-full bg-white/10"><div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72] dcb-flow-line" /></div>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];
  const trace = ["Receipt ID R-2048", "Merchant ID M-1182", "User ID U-3921", "Timestamp 14:32", "AML threshold OK", "Wallet ledger WL-8841"];

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />

      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.25),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.14),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">{t.heroLabel}</p>
            <h1 className="mt-8 max-w-4xl text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
          </div>
          <TransactionVisual />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">Cash purchase to wallet ledger</h2>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {t.timeline.map(([title, text], index) => (
              <article key={title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-5xl font-black text-[#dceaff]">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-8 text-2xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {t.methods.map(([title, text]) => (
            <article key={title} className="rounded-[2rem] border border-slate-200 bg-[#f7fbff] p-7">
              <div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" />
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">{t.traceTitle}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {trace.map((item) => <div key={item} className="rounded-2xl bg-white/[0.07] px-5 py-4 text-sm font-bold text-slate-200">{item}</div>)}
            </div>
          </div>
          <div className="rounded-[2.5rem] border border-[#f0cc72]/25 bg-[#f0cc72]/10 p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">Change-only control</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">{t.blockedTitle}</h2>
            <p className="mt-5 leading-8 text-slate-300">{t.blockedText}</p>
            <div className="mt-6 rounded-2xl border border-red-300/30 bg-red-500/10 px-5 py-4 text-sm font-black text-red-100">EUR 490.00 change request flagged</div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-white p-8 shadow-sm lg:grid-cols-[1fr_0.4fr]">
          <div>
            <h2 className="text-4xl font-black tracking-[-0.04em]">{t.differenceTitle}</h2>
            <p className="mt-5 max-w-4xl leading-8 text-slate-600">{t.differenceText}</p>
          </div>
          <Link href="/merchants" className="self-end rounded-full bg-[#061326] px-6 py-4 text-center text-sm font-black text-white">{t.cta}</Link>
        </div>
      </section>
    </main>
  );
}
