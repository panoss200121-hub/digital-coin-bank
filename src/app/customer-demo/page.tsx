"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";
type RiskProfile = "Conservative" | "Balanced" | "Growth";
type Transaction = { id: string; merchant: string; category: string; amount: number; receipt: string; time: string };

const nav = {
  en: [["Home", "/"], ["Flow", "/how-it-works"], ["Merchants", "/merchants"], ["Investments", "/investments"], ["Compliance", "/compliance"], ["Pilot", "/pilot"]],
  el: [["Home", "/"], ["Ροή", "/how-it-works"], ["Έμποροι", "/merchants"], ["Επενδύσεις", "/investments"], ["Συμμόρφωση", "/compliance"], ["Pilot", "/pilot"]],
};

const demoLinks = [["Customer Demo", "/customer-demo"], ["Merchant Console", "/merchant-demo"], ["Admin Controls", "/admin-demo"], ["Pilot", "/pilot"]];

const copy = {
  en: {
    subtitle: "Wallet demo",
    badge: "Simulated MVP wallet",
    title: "Customer Wallet Demo",
    intro: "See how spare coin change becomes visible wallet value after normal cash purchases.",
    simulate: "Simulate new coin change",
    success: "+EUR 0.58 credited to wallet",
    balance: "Available balance",
    month: "This month",
    transactions: "Coin-change credits",
    goal: "Savings goal",
    feed: "Transaction feed",
    piggyTitle: "Coins that normally disappear become a visible savings habit.",
    piggyText: "Small cash-change amounts are organized with merchant, receipt and ledger context. This is a front-end MVP simulation only.",
    futureTitle: "Future regulated layer",
    futureText: "Your spare coin wallet may later support bank-guided portfolio options, subject to regulation, partner approval and suitability checks.",
  },
  el: {
    subtitle: "Wallet demo",
    badge: "Simulated MVP wallet",
    title: "Customer Wallet Demo",
    intro: "Δείτε πώς τα μικρά ρέστα γίνονται ορατή αξία στο wallet μετά από κανονικές αγορές με μετρητά.",
    simulate: "Προσομοίωση νέων ρέστων",
    success: "+EUR 0.58 πιστώθηκε στο wallet",
    balance: "Διαθέσιμο υπόλοιπο",
    month: "Αυτόν τον μήνα",
    transactions: "Coin-change credits",
    goal: "Savings goal",
    feed: "Transaction feed",
    piggyTitle: "Τα κέρματα που χάνονται γίνονται ορατή συνήθεια αποταμίευσης.",
    piggyText: "Μικρά ποσά από ρέστα οργανώνονται με merchant, receipt και ledger context. Αυτό είναι μόνο front-end MVP simulation.",
    futureTitle: "Future regulated layer",
    futureText: "Το spare coin wallet μπορεί μελλοντικά να υποστηρίζει bank-guided portfolio options, με regulation, partner approval και suitability checks.",
  },
};

const initialTransactions: Transaction[] = [
  { id: "t-1", merchant: "Fresh Bakery", category: "Bakery", amount: 0.58, receipt: "R-2048", time: "14:32" },
  { id: "t-2", merchant: "Coffee Corner", category: "Coffee", amount: 0.3, receipt: "R-2049", time: "12:18" },
  { id: "t-3", merchant: "Metro Market", category: "Market", amount: 0.75, receipt: "R-2050", time: "10:44" },
  { id: "t-4", merchant: "Pharmacy Plus", category: "Pharmacy", amount: 0.42, receipt: "R-2051", time: "09:15" },
];

function formatEuro(value: number) {
  return `EUR ${value.toFixed(2)}`;
}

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
          <span className="hidden rounded-full border border-[#d7b46a]/30 bg-[#d7b46a]/10 px-3 py-1 text-xs font-medium text-[#e9d59a] sm:inline-flex">MVP demo</span>
          <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300">
            {(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 ${language === item ? "bg-white text-[#08111f]" : "hover:text-white"}`}>{item.toUpperCase()}</button>)}
          </div>
        </div>
      </div>
    </header>
  );
}

function DemoNav() {
  return <div className="flex flex-wrap gap-2">{demoLinks.map(([label, href]) => <Link key={href} href={href} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white">{label}</Link>)}</div>;
}

export default function CustomerDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [success, setSuccess] = useState(false);
  const [risk, setRisk] = useState<RiskProfile>("Balanced");
  const t = copy[language];

  const totalCollected = useMemo(() => transactions.reduce((sum, tx) => sum + tx.amount, 0), [transactions]);
  const balance = 12.45 + (transactions.length - initialTransactions.length) * 0.58;
  const progress = Math.min((balance / 25) * 100, 100);

  function simulate() {
    const next: Transaction = { id: `t-${Date.now()}`, merchant: "Mini Market Athens", category: "Market", amount: 0.58, receipt: `R-${2052 + transactions.length}`, time: "Now" };
    setTransactions([next, ...transactions]);
    setSuccess(true);
    window.setTimeout(() => setSuccess(false), 1800);
  }

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <rect x="498" y="92" width="150" height="292" rx="32" stroke="currentColor" />
          <path d="M130 390C244 288 344 356 498 226" stroke="#2f8cff" strokeOpacity=".24" />
          <circle cx="498" cy="226" r="8" fill="#d7b46a" fillOpacity=".3" />
          <path d="M536 170H610M536 224H610M536 278H610" stroke="currentColor" />
        </svg>
        <div className="relative mx-auto max-w-7xl">
          <DemoNav />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
              <button type="button" onClick={simulate} className="mt-9 rounded-full bg-[#2f8cff] px-6 py-3 text-sm font-semibold text-white">{t.simulate}</button>
              {success ? <p className="mt-4 text-sm font-semibold text-[#e9d59a]">{t.success}</p> : null}
            </div>
            <div className={`rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 ${success ? "dcb-balance-pop" : ""}`}>
              <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Demo wallet</p>
                <p className="mt-4 text-5xl font-semibold tracking-tight">{formatEuro(balance)}</p>
                <p className="mt-2 text-sm text-slate-500">Simulated balance</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[[t.month, formatEuro(totalCollected)], [t.transactions, String(transactions.length)], [t.goal, "EUR 25.00"]].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-white p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 font-semibold">{value}</p></div>
                  ))}
                </div>
                <div className="mt-5 h-2 rounded-full bg-white"><div className="h-2 rounded-full bg-[#2f8cff]" style={{ width: `${progress}%` }} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#08111f]">{t.feed}</h2>
            <div className="mt-6 space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div><p className="font-semibold text-[#08111f]">{tx.merchant}</p><p className="mt-1 text-xs text-slate-500">{tx.category} · {tx.receipt} · {tx.time} · Recorded</p></div>
                  <span className="font-semibold text-[#a87922]">+{formatEuro(tx.amount)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#08111f]">{t.piggyTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">{t.piggyText}</p>
            <div className="mt-8 rounded-2xl bg-[#f7f4ee] p-5">
              <p className="text-sm font-semibold text-[#08111f]">Wallet milestone</p>
              <p className="mt-2 text-3xl font-semibold text-[#a87922]">{Math.round(progress)}%</p>
              <p className="mt-2 text-sm text-slate-500">Progress toward EUR 25.00 goal</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-[#08111f] p-8 text-white">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div><h2 className="text-3xl font-semibold">{t.futureTitle}</h2><p className="mt-5 leading-7 text-slate-300">{t.futureText}</p><Link href="/investments" className="mt-7 inline-flex rounded-full bg-[#2f8cff] px-5 py-3 text-sm font-semibold text-white">Explore future investment layer</Link></div>
            <div className="grid gap-3 sm:grid-cols-3">
              {(["Conservative", "Balanced", "Growth"] as const).map((item) => (
                <button key={item} type="button" onClick={() => setRisk(item)} className={`rounded-2xl border p-5 text-left ${risk === item ? "border-[#2f8cff] bg-[#2f8cff]/15" : "border-white/10 bg-white/[0.05]"}`}>
                  <p className="font-semibold">{item}</p>
                  <p className="mt-3 text-xs leading-5 text-slate-300">Locked · future regulated layer · not active in MVP</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
