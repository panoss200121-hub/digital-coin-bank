"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";
type RiskProfile = "conservative" | "balanced" | "growth";
type Horizon = "1" | "3" | "5";

const nav = {
  en: [["Flow", "/how-it-works"], ["Merchants", "/merchants"], ["Investments", "/investments"], ["Compliance", "/compliance"], ["Pilot", "/pilot"], ["Demo", "/#demo-suite"]],
  el: [["Ροή", "/how-it-works"], ["Έμποροι", "/merchants"], ["Επενδύσεις", "/investments"], ["Συμμόρφωση", "/compliance"], ["Pilot", "/pilot"], ["Demo", "/#demo-suite"]],
};

const profiles = {
  conservative: { name: "Conservative", label: "Lower risk focus", range: [0.5, 2] as [number, number], text: "Capital preservation focus with lower volatility. Illustrative only, not risk-free." },
  balanced: { name: "Balanced", label: "Moderate risk", range: [1.5, 4.5] as [number, number], text: "Diversified future portfolio preview with controlled volatility. Subject to suitability." },
  growth: { name: "Growth", label: "Higher volatility", range: [3, 8] as [number, number], text: "Higher potential range with higher risk. Optional high-risk assets would require partner approval." },
};

const copy = {
  en: {
    subtitle: "Investment roadmap",
    badge: "Future regulated layer",
    title: "First save the coins. Later, make them work.",
    intro:
      "Digital Coin Bank starts as a digital piggy bank for spare change. In a future regulated stage, wallet balances may connect to bank-guided savings and investment options based on suitability checks and risk profile.",
    disclaimer:
      "Investment features are not active in the MVP. This page is illustrative only and is not investment advice.",
    journey: ["Collect coin change", "Build wallet balance", "Select goal", "Choose risk level", "Bank-guided preview"],
    guidedTitle: "Bank-guided, not self-random",
    guidedText:
      "Future portfolios should be suggested by regulated banking or investment partners, based on user suitability, transparent fees, risk disclosures and ongoing reporting.",
    simulatorTitle: "Illustrative simulator",
    compliance:
      "Any investment launch would require licensing assessment, regulated partners, KYC/AML, suitability checks, risk disclosures, fee transparency and legal approval. Returns may be negative.",
  },
  el: {
    subtitle: "Investment roadmap",
    badge: "Future regulated layer",
    title: "Πρώτα μαζεύεις τα ψιλά. Μετά, ίσως δουλέψουν.",
    intro:
      "Το Digital Coin Bank ξεκινά ως ψηφιακός κουμπαράς για ρέστα. Σε μελλοντικό ρυθμιζόμενο στάδιο, τα wallet balances μπορεί να συνδεθούν με bank-guided savings και investment options με suitability checks και risk profile.",
    disclaimer:
      "Οι επενδυτικές λειτουργίες δεν είναι ενεργές στο MVP. Η σελίδα είναι illustrative only και δεν αποτελεί investment advice.",
    journey: ["Collect coin change", "Build wallet balance", "Select goal", "Choose risk level", "Bank-guided preview"],
    guidedTitle: "Bank-guided, όχι τυχαίο",
    guidedText:
      "Τα μελλοντικά portfolios πρέπει να προτείνονται από regulated banking ή investment partners, με suitability, transparent fees, risk disclosures και reporting.",
    simulatorTitle: "Illustrative simulator",
    compliance:
      "Κάθε investment launch θα απαιτούσε licensing assessment, regulated partners, KYC/AML, suitability checks, risk disclosures, fee transparency και legal approval. Οι αποδόσεις μπορεί να είναι αρνητικές.",
  },
};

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
          <span className="hidden rounded-full border border-[#d7b46a]/30 bg-[#d7b46a]/10 px-3 py-1 text-xs font-medium text-[#e9d59a] sm:inline-flex">MVP concept</span>
          <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300">
            {(["en", "el"] as const).map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 ${language === item ? "bg-white text-[#08111f]" : "hover:text-white"}`}>{item.toUpperCase()}</button>)}
          </div>
        </div>
      </div>
    </header>
  );
}

function PortfolioVisual() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
      <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Future portfolio preview</p>
        <div className="mt-6 space-y-4">
          {Object.values(profiles).map((profile, index) => (
            <div key={profile.name} className="rounded-2xl bg-white p-4">
              <div className="flex justify-between"><span className="font-semibold">{profile.name}</span><span className="text-xs font-semibold text-slate-500">{profile.label}</span></div>
              <div className="mt-3 h-2 rounded-full bg-slate-100"><div className={index === 0 ? "h-2 w-1/3 rounded-full bg-[#7ea7d8]" : index === 1 ? "h-2 w-2/3 rounded-full bg-[#2f8cff]" : "h-2 w-5/6 rounded-full bg-[#d7b46a]"} /></div>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">Locked in MVP · regulated partner required · no guaranteed returns</p>
      </div>
    </div>
  );
}

export default function InvestmentsPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [monthly, setMonthly] = useState(12);
  const [risk, setRisk] = useState<RiskProfile>("balanced");
  const [horizon, setHorizon] = useState<Horizon>("3");
  const t = copy[language];

  const projection = useMemo(() => {
    const years = Number(horizon);
    const principal = monthly * 12 * years;
    const selected = profiles[risk];
    return {
      low: principal * (1 + selected.range[0] / 100) ** years,
      high: principal * (1 + selected.range[1] / 100) ** years,
      principal,
    };
  }, [horizon, monthly, risk]);

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <path d="M120 404L260 322L390 354L548 214L664 168" stroke="#2f8cff" strokeOpacity=".25" />
          <path d="M120 404H664" stroke="currentColor" strokeOpacity=".35" />
          <rect x="154" y="158" width="118" height="154" rx="22" stroke="currentColor" />
          <rect x="330" y="196" width="118" height="116" rx="22" stroke="currentColor" />
          <rect x="506" y="118" width="118" height="194" rx="22" stroke="currentColor" />
          <circle cx="548" cy="214" r="8" fill="#d7b46a" fillOpacity=".28" />
        </svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
            <p className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-5 text-sm leading-7 text-slate-300">{t.disclaimer}</p>
          </div>
          <PortfolioVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-5">
            {t.journey.map((item, index) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-[#2f8cff]">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-5 text-lg font-semibold text-[#08111f]">{item}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {Object.entries(profiles).map(([key, profile]) => (
            <button key={key} type="button" onClick={() => setRisk(key as RiskProfile)} className={`rounded-[32px] border p-8 text-left transition ${risk === key ? "border-[#2f8cff] bg-[#eaf3ff]" : "border-slate-200 bg-[#f7f4ee] hover:bg-white"}`}>
              <h2 className="text-2xl font-semibold text-[#08111f]">{profile.name}</h2>
              <p className="mt-2 text-sm font-semibold text-[#1769d1]">{profile.label}</p>
              <p className="mt-5 leading-7 text-slate-600">{profile.text}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[#0b1627] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-8">
            <h2 className="text-3xl font-semibold">{t.guidedTitle}</h2>
            <p className="mt-5 leading-7 text-slate-300">{t.guidedText}</p>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-8">
            <h2 className="text-3xl font-semibold">{t.simulatorTitle}</h2>
            <label className="mt-6 block text-sm font-semibold text-slate-300">Monthly spare change</label>
            <input value={monthly} onChange={(event) => setMonthly(Number(event.target.value) || 0)} type="number" className="mt-2 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 font-semibold text-[#08111f]" />
            <div className="mt-5 flex flex-wrap gap-2">
              {(["1", "3", "5"] as const).map((item) => <button key={item} type="button" onClick={() => setHorizon(item)} className={`rounded-full px-4 py-2 text-sm font-semibold ${horizon === item ? "bg-[#2f8cff] text-white" : "bg-white/10 text-slate-300"}`}>{item} year{item === "1" ? "" : "s"}</button>)}
            </div>
            <div className="mt-6 rounded-2xl bg-white p-5 text-[#08111f]">
              <p className="text-sm text-slate-500">Illustrative range</p>
              <p className="mt-2 text-3xl font-semibold">{formatEuro(projection.low)} - {formatEuro(projection.high)}</p>
              <p className="mt-3 text-xs text-slate-500">Principal saved: {formatEuro(projection.principal)} · not guaranteed · returns may be negative</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-3xl font-semibold tracking-tight text-[#08111f]">Compliance first</h2>
          <p className="mx-auto mt-5 max-w-3xl leading-7 text-slate-600">{t.compliance}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/customer-demo" className="rounded-full bg-[#08111f] px-6 py-3 text-sm font-semibold text-white">Back to wallet demo</Link>
            <Link href="/compliance" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#08111f]">Review compliance model</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
