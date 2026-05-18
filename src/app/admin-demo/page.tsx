"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";

type LedgerRow = {
  receipt: string;
  merchant: string;
  wallet: string;
  amount: number;
  time: string;
  status: "Recorded" | "Blocked" | "Review" | "Reviewed" | "Frozen";
  risk: "Low risk" | "Medium risk" | "High risk";
};

const routes = ["/", "/how-it-works", "/merchants", "/compliance", "/pilot"];

const copy = {
  en: {
    nav: ["Home", "Flow", "Merchants", "Compliance", "Pilot"],
    subtitle: "Admin demo",
    badge: "MVP demo",
    title: "Admin & Compliance Demo",
    intro:
      "A simulated control layer for pilot planning. This is not a live regulated banking system.",
    reviewed: "Marked as reviewed",
    frozen: "Wallet freeze simulated",
    exported: "Audit note exported in demo state",
    disclaimer:
      "This is a simulated compliance view for MVP / pilot planning. It is not a live regulated banking system.",
  },
  el: {
    nav: ["Home", "Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Admin demo",
    badge: "MVP demo",
    title: "Admin & Compliance Demo",
    intro:
      "Προσομοιωμένο control layer για pilot planning. Δεν είναι live ρυθμιζόμενο τραπεζικό σύστημα.",
    reviewed: "Σημειώθηκε ως reviewed",
    frozen: "Προσομοιώθηκε wallet freeze",
    exported: "Το audit note εξήχθη σε demo state",
    disclaimer:
      "Αυτή είναι προσομοιωμένη compliance προβολή για MVP / pilot planning. Δεν είναι live ρυθμιζόμενο τραπεζικό σύστημα.",
  },
};

const initialRows: LedgerRow[] = [
  { receipt: "R-2048", merchant: "M-1182", wallet: "W-DCB-01", amount: 0.58, time: "14:32", status: "Recorded", risk: "Low risk" },
  { receipt: "R-2049", merchant: "M-1182", wallet: "W-DCB-02", amount: 0.3, time: "13:10", status: "Recorded", risk: "Low risk" },
  { receipt: "R-2050", merchant: "M-4470", wallet: "W-DCB-09", amount: 490, time: "12:45", status: "Blocked", risk: "High risk" },
  { receipt: "R-2051", merchant: "M-2201", wallet: "W-DCB-04", amount: 0.75, time: "11:28", status: "Review", risk: "Medium risk" },
];

function formatEuro(value: number) {
  return `EUR ${value.toFixed(2)}`;
}

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07172c]/80 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <Link href="/" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f5d98b] to-[#9f7422] text-xs font-black text-[#061326]">DCB</div><div><p className="text-sm font-black text-white">Digital Coin Bank</p><p className="hidden text-xs text-slate-400 sm:block">{t.subtitle}</p></div></Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 lg:flex">{t.nav.map((item, index) => <Link key={item} href={routes[index]} className="hover:text-white">{item}</Link>)}</nav>
        <div className="flex items-center gap-2"><div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">{(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 text-xs font-black uppercase ${language === item ? "bg-[#f0cc72] text-[#061326]" : "text-slate-400"}`}>{item}</button>)}</div><span className="hidden rounded-full border border-[#f0cc72]/30 px-4 py-2 text-xs font-black text-[#f0cc72] sm:inline-flex">{t.badge}</span></div>
      </div>
    </header>
  );
}

export default function AdminDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [rows, setRows] = useState(initialRows);
  const [action, setAction] = useState("");
  const t = copy[language];

  const stats = useMemo(() => {
    const totalCredits = rows.reduce((sum, row) => row.status === "Recorded" || row.status === "Reviewed" ? sum + row.amount : sum, 0);
    return [
      ["Total simulated transfers", String(rows.length)],
      ["Total wallet credits", formatEuro(totalCredits)],
      ["Flagged transactions", String(rows.filter((row) => row.risk !== "Low risk").length)],
      ["Active merchants", String(new Set(rows.map((row) => row.merchant)).size)],
      ["AML threshold alerts", String(rows.filter((row) => row.risk === "High risk").length)],
    ];
  }, [rows]);

  function updateSuspicious(status: LedgerRow["status"], message: string) {
    setRows(rows.map((row) => row.receipt === "R-2050" ? { ...row, status } : row));
    setAction(message);
  }

  const suspicious = rows.find((row) => row.receipt === "R-2050") ?? rows[0];

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.22),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.12),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl">
          <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">Pilot control layer</p>
          <h1 className="mt-8 max-w-5xl text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{t.intro}</p>
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {stats.map(([label, value]) => <div key={label} className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5"><p className="text-2xl font-black text-white">{value}</p><p className="mt-2 text-xs font-bold leading-5 text-slate-400">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-7 gap-2 bg-[#061326] px-5 py-4 text-xs font-black uppercase tracking-[0.14em] text-slate-300">
              {["Receipt", "Merchant", "Wallet", "Amount", "Time", "Status", "Risk"].map((item) => <span key={item}>{item}</span>)}
            </div>
            {rows.map((row) => (
              <div key={row.receipt} className="grid grid-cols-7 gap-2 border-t border-slate-100 px-5 py-4 text-sm font-bold text-slate-700">
                <span>{row.receipt}</span><span>{row.merchant}</span><span>{row.wallet}</span><span>{formatEuro(row.amount)}</span><span>{row.time}</span>
                <span className={row.status === "Blocked" || row.status === "Frozen" ? "text-red-600" : row.status === "Review" ? "text-[#8a6416]" : "text-[#1670a7]"}>{row.status}</span>
                <span className={row.risk === "High risk" ? "text-red-600" : row.risk === "Medium risk" ? "text-[#8a6416]" : "text-[#1670a7]"}>{row.risk}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">Suspicious transaction</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">{formatEuro(suspicious.amount)} blocked</h2>
            <p className="mt-5 leading-8 text-slate-300">This is blocked because Digital Coin Bank is coin-change infrastructure, not a way to convert large cash amounts into wallet balance.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button onClick={() => updateSuspicious("Reviewed", t.reviewed)} className="rounded-full bg-[#f0cc72] px-4 py-3 text-sm font-black text-[#061326]" type="button">Mark as reviewed</button>
              <button onClick={() => updateSuspicious("Frozen", t.frozen)} className="rounded-full border border-white/15 px-4 py-3 text-sm font-black text-white" type="button">Freeze wallet simulation</button>
              <button onClick={() => setAction(t.exported)} className="rounded-full border border-white/15 px-4 py-3 text-sm font-black text-white" type="button">Export audit note</button>
            </div>
            {action ? <p className="mt-5 rounded-2xl border border-[#77d5ff]/25 bg-[#77d5ff]/10 px-5 py-4 text-sm font-black text-[#9de6ff]">{action}</p> : null}
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-[#f4f8fb] p-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">Compliance matrix</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Receipt ID", "Merchant ID", "Wallet reference", "Timestamp", "AML threshold", "Duplicate receipt check", "Audit trail", "Admin review"].map((item) => <div key={item} className="rounded-2xl bg-white px-5 py-4 text-sm font-black text-slate-700 shadow-sm">{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 text-sm font-bold leading-7 text-slate-300">{t.disclaimer}</div>
      </section>
    </main>
  );
}
