"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";
type LedgerRow = { receipt: string; merchant: string; wallet: string; amount: number; time: string; status: "Recorded" | "Blocked" | "Review" | "Reviewed" | "Frozen"; risk: "Low" | "Medium" | "High" };

const nav = {
  en: [["Home", "/"], ["Flow", "/how-it-works"], ["Merchants", "/merchants"], ["Investments", "/investments"], ["Compliance", "/compliance"], ["Pilot", "/pilot"]],
  el: [["Home", "/"], ["Ροή", "/how-it-works"], ["Έμποροι", "/merchants"], ["Επενδύσεις", "/investments"], ["Συμμόρφωση", "/compliance"], ["Pilot", "/pilot"]],
};
const demoLinks = [["Customer Demo", "/customer-demo"], ["Merchant Console", "/merchant-demo"], ["Admin Controls", "/admin-demo"], ["Pilot", "/pilot"]];

const copy = {
  en: {
    subtitle: "Admin demo",
    badge: "Pilot control layer",
    title: "Admin & Compliance Demo",
    intro: "Review simulated wallet credits, merchant traceability, threshold alerts and audit records.",
    reviewed: "Marked as reviewed",
    frozen: "Wallet freeze simulated",
    exported: "Audit note exported in demo state",
    disclaimer: "This is a simulated compliance view for MVP/pilot planning. It is not a live regulated banking system.",
  },
  el: {
    subtitle: "Admin demo",
    badge: "Pilot control layer",
    title: "Admin & Compliance Demo",
    intro: "Έλεγχος simulated wallet credits, merchant traceability, threshold alerts και audit records.",
    reviewed: "Σημειώθηκε ως reviewed",
    frozen: "Προσομοιώθηκε wallet freeze",
    exported: "Το audit note εξήχθη σε demo state",
    disclaimer: "Αυτό είναι simulated compliance view για MVP/pilot planning. Δεν είναι live ρυθμιζόμενο τραπεζικό σύστημα.",
  },
};

const initialRows: LedgerRow[] = [
  { receipt: "R-2048", merchant: "M-1182", wallet: "W-DCB-01", amount: 0.58, time: "14:32", status: "Recorded", risk: "Low" },
  { receipt: "R-2049", merchant: "M-1182", wallet: "W-DCB-02", amount: 0.3, time: "13:10", status: "Recorded", risk: "Low" },
  { receipt: "R-2050", merchant: "M-4470", wallet: "W-DCB-09", amount: 490, time: "12:45", status: "Blocked", risk: "High" },
  { receipt: "R-2051", merchant: "M-2201", wallet: "W-DCB-04", amount: 0.75, time: "11:28", status: "Review", risk: "Medium" },
];

function formatEuro(value: number) {
  return `EUR ${value.toFixed(2)}`;
}

function Header({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  const t = copy[language];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08111f]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d7b46a]/30 bg-white text-sm font-semibold text-[#08111f]">DCB</span><span><span className="block text-sm font-semibold text-white">Digital Coin Bank</span><span className="block text-[11px] text-slate-400">{t.subtitle}</span></span></Link>
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm text-slate-300 lg:flex">{nav[language].map(([label, href]) => <Link key={href} href={href} className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white">{label}</Link>)}</nav>
        <div className="flex items-center gap-2"><span className="hidden rounded-full border border-[#d7b46a]/30 bg-[#d7b46a]/10 px-3 py-1 text-xs font-medium text-[#e9d59a] sm:inline-flex">MVP demo</span><div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300">{(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 ${language === item ? "bg-white text-[#08111f]" : "hover:text-white"}`}>{item.toUpperCase()}</button>)}</div></div>
      </div>
    </header>
  );
}

function DemoNav() {
  return <div className="flex flex-wrap gap-2">{demoLinks.map(([label, href]) => <Link key={href} href={href} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white">{label}</Link>)}</div>;
}

function riskClass(risk: LedgerRow["risk"]) {
  if (risk === "High") return "bg-red-50 text-red-700";
  if (risk === "Medium") return "bg-[#fff8df] text-[#8a6416]";
  return "bg-[#eaf3ff] text-[#1769d1]";
}

export default function AdminDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [rows, setRows] = useState(initialRows);
  const [action, setAction] = useState("");
  const t = copy[language];

  const stats = useMemo(() => {
    const totalCredits = rows.reduce((sum, row) => row.status === "Recorded" || row.status === "Reviewed" ? sum + row.amount : sum, 0);
    return [["Total simulated transfers", String(rows.length)], ["Total wallet credits", formatEuro(totalCredits)], ["Flagged transactions", String(rows.filter((row) => row.risk !== "Low").length)], ["Active merchants", String(new Set(rows.map((row) => row.merchant)).size)], ["AML threshold alerts", String(rows.filter((row) => row.risk === "High").length)]];
  }, [rows]);

  const suspicious = rows.find((row) => row.receipt === "R-2050") ?? rows[0];

  function updateSuspicious(status: LedgerRow["status"], message: string) {
    setRows(rows.map((row) => row.receipt === "R-2050" ? { ...row, status } : row));
    setAction(message);
  }

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <path d="M136 134H642V408H136z" stroke="currentColor" />
          <path d="M190 212H586M190 284H586M190 356H586" stroke="currentColor" strokeOpacity=".55" />
          <circle cx="586" cy="284" r="10" fill="#d7b46a" fillOpacity=".3" />
          <path d="M96 464C254 348 388 444 690 152" stroke="#2f8cff" strokeOpacity=".2" />
        </svg>
        <div className="relative mx-auto max-w-7xl">
          <DemoNav />
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
              <p className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-sm leading-7 text-slate-300">{t.disclaimer}</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                {stats.map(([label, value]) => <div key={label} className="rounded-2xl bg-[#f7f4ee] p-4 text-[#08111f]"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-xl font-semibold">{value}</p></div>)}
              </div>
              <div className="mt-5 rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Suspicious flag</p>
                <p className="mt-3 text-3xl font-semibold">{formatEuro(suspicious.amount)}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">Blocked because Digital Coin Bank is coin-change infrastructure, not a tool for converting large cash amounts into wallet balance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-[#08111f]">Ledger table</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.16em] text-slate-400"><tr>{["Receipt", "Merchant", "Wallet", "Amount", "Time", "Status", "Risk"].map((head) => <th key={head} className="px-4 py-3">{head}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.receipt} className="border-t border-slate-100">
                    <td className="px-4 py-4 font-semibold text-[#08111f]">{row.receipt}</td><td className="px-4 py-4 text-slate-600">{row.merchant}</td><td className="px-4 py-4 text-slate-600">{row.wallet}</td><td className="px-4 py-4 font-semibold text-[#a87922]">{formatEuro(row.amount)}</td><td className="px-4 py-4 text-slate-600">{row.time}</td><td className="px-4 py-4 text-slate-600">{row.status}</td><td className="px-4 py-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${riskClass(row.risk)}`}>{row.risk}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[32px] border border-slate-200 bg-[#08111f] p-8 text-white">
            <h2 className="text-2xl font-semibold">Simulated admin actions</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => updateSuspicious("Reviewed", t.reviewed)} className="rounded-full bg-[#2f8cff] px-5 py-3 text-sm font-semibold">Mark as reviewed</button>
              <button type="button" onClick={() => updateSuspicious("Frozen", t.frozen)} className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold">Freeze wallet simulation</button>
              <button type="button" onClick={() => setAction(t.exported)} className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold">Export audit note</button>
            </div>
            {action ? <p className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">{action}</p> : null}
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-[#f7f4ee] p-8">
            <h2 className="text-2xl font-semibold text-[#08111f]">Future investment compliance checks</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">{["Suitability check required", "Risk profile required", "Product disclosure required", "KYC/AML required", "Regulated partner required", "Fee transparency required", "No investment execution in MVP"].map((item) => <div key={item} className="rounded-2xl bg-white p-4 text-sm font-semibold text-slate-700">{item}</div>)}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
