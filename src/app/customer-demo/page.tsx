"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";

type Transaction = {
  id: string;
  merchant: string;
  amount: number;
  receipt: string;
  time: string;
};

const routes = ["/", "/how-it-works", "/merchants", "/compliance", "/pilot"];

const copy = {
  en: {
    nav: ["Home", "Flow", "Merchants", "Compliance", "Pilot"],
    subtitle: "Demo wallet",
    badge: "MVP demo",
    title: "Customer Wallet Demo",
    intro:
      "A front-end simulation of what a customer sees after paying cash and receiving coin change digitally in the Digital Coin Bank wallet.",
    simulate: "Simulate new coin change",
    credited: "credited",
    wallet: "Demo wallet",
    balance: "Available balance",
    monthly: "Monthly spare coins collected",
    transactions: "Transactions",
    goal: "Savings goal",
    feed: "Transaction feed",
    piggyTitle: "Small coins become visible wallet value.",
    piggyText:
      "Coins that usually disappear in pockets, cars, jars or drawers become a clear demo wallet balance with receipt-backed history.",
    futureTitle: "Future regulated layer",
    future: ["Auto-save rules", "Savings milestones", "Guided micro-investment preview", "Bank-connected future roadmap"],
    locked: "Locked / coming later",
  },
  el: {
    nav: ["Home", "Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Demo wallet",
    badge: "MVP demo",
    title: "Customer Wallet Demo",
    intro:
      "Front-end προσομοίωση της εμπειρίας πελάτη μετά από πληρωμή με μετρητά και ψηφιακή πίστωση των ρέστων στο Digital Coin Bank wallet.",
    simulate: "Προσομοίωση νέων ρέστων",
    credited: "πιστώθηκε",
    wallet: "Demo wallet",
    balance: "Διαθέσιμο υπόλοιπο",
    monthly: "Μηνιαία ψιλά που συλλέχθηκαν",
    transactions: "Συναλλαγές",
    goal: "Στόχος αποταμίευσης",
    feed: "Transaction feed",
    piggyTitle: "Τα μικρά κέρματα γίνονται ορατή αξία στο wallet.",
    piggyText:
      "Τα κέρματα που συνήθως χάνονται σε τσέπες, αυτοκίνητα, βάζα ή συρτάρια γίνονται καθαρό demo wallet balance με receipt-backed ιστορικό.",
    futureTitle: "Μελλοντικό regulated layer",
    future: ["Auto-save κανόνες", "Savings milestones", "Guided micro-investment preview", "Bank-connected future roadmap"],
    locked: "Κλειδωμένο / έρχεται αργότερα",
  },
};

const initialTransactions: Transaction[] = [
  { id: "t-1", merchant: "Fresh Bakery", amount: 0.58, receipt: "R-2048", time: "14:32" },
  { id: "t-2", merchant: "Coffee Corner", amount: 0.3, receipt: "R-2049", time: "12:18" },
  { id: "t-3", merchant: "Metro Market", amount: 0.75, receipt: "R-2050", time: "10:44" },
  { id: "t-4", merchant: "Pharmacy Plus", amount: 0.42, receipt: "R-2051", time: "09:15" },
];

function formatEuro(value: number) {
  return `EUR ${value.toFixed(2)}`;
}

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07172c]/80 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f5d98b] to-[#9f7422] text-xs font-black text-[#061326]">DCB</div>
          <div><p className="text-sm font-black text-white">Digital Coin Bank</p><p className="hidden text-xs text-slate-400 sm:block">{t.subtitle}</p></div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 lg:flex">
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

export default function CustomerDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [success, setSuccess] = useState("");
  const t = copy[language];

  const simulatedStartingBalance = 10.4;
  const addedTotal = useMemo(() => transactions.reduce((sum, item) => sum + item.amount, 0), [transactions]);
  const balance = simulatedStartingBalance + addedTotal;
  const monthly = 6.05 + (transactions.length - initialTransactions.length) * 0.58;
  const progress = Math.min((balance / 25) * 100, 100);

  function simulateCredit() {
    const nextIndex = transactions.length + 2048;
    const next: Transaction = {
      id: `t-${Date.now()}`,
      merchant: "Corner Market",
      amount: 0.58,
      receipt: `R-${nextIndex}`,
      time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    };
    setTransactions([next, ...transactions]);
    setSuccess(`+EUR 0.58 ${t.credited}`);
  }

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.25),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.14),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">Pilot mode</p>
            <h1 className="mt-8 text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
            <p className="mt-7 text-lg leading-8 text-slate-300">{t.intro}</p>
            <button onClick={simulateCredit} className="mt-8 rounded-full bg-[#f0cc72] px-7 py-4 text-sm font-black text-[#061326] shadow-2xl shadow-[#f0cc72]/20" type="button">{t.simulate}</button>
            {success ? <p className="mt-4 rounded-2xl border border-[#77d5ff]/25 bg-[#77d5ff]/10 px-5 py-3 text-sm font-black text-[#9de6ff]">{success}</p> : null}
          </div>

          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/30">
            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] bg-white p-6 text-[#061326]">
                <p className="text-sm font-bold text-slate-500">{t.wallet}</p>
                <p className="mt-2 text-xs font-black uppercase tracking-[0.2em] text-[#2f8cff]">{t.balance}</p>
                <p className="mt-3 text-5xl font-black dcb-balance-pop">{formatEuro(balance)}</p>
                <div className="mt-6 grid gap-3 text-sm font-bold text-slate-700">
                  <div className="flex justify-between"><span>{t.monthly}</span><span>{formatEuro(monthly)}</span></div>
                  <div className="flex justify-between"><span>{t.transactions}</span><span>{transactions.length}</span></div>
                  <div className="flex justify-between"><span>{t.goal}</span><span>EUR 25.00</span></div>
                </div>
                <div className="mt-5 h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72] dcb-flow-line" style={{ width: `${progress}%` }} /></div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#07172c] p-5">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9de6ff]">{t.feed}</p>
                <div className="mt-5 grid max-h-[420px] gap-3 overflow-auto">
                  {transactions.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4">
                      <div className="flex items-center justify-between gap-4">
                        <div><p className="font-black">{item.merchant}</p><p className="mt-1 text-xs text-slate-400">{item.receipt} · {item.time}</p></div>
                        <p className="font-black text-[#f0cc72]">+{formatEuro(item.amount)}</p>
                      </div>
                      <p className="mt-3 inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-3 py-1 text-[11px] font-black text-[#9de6ff]">recorded</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] bg-white p-8 shadow-sm">
            <h2 className="text-4xl font-black tracking-[-0.04em]">{t.piggyTitle}</h2>
            <p className="mt-5 leading-8 text-slate-600">{t.piggyText}</p>
          </div>
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">{t.futureTitle}</p>
            <div className="mt-6 grid gap-3">
              {t.future.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 text-sm font-bold text-slate-200">{item}<span className="ml-3 text-xs text-[#9de6ff]">{t.locked}</span></div>)}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
