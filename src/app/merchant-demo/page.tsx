"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";
type SendStatus = "idle" | "sending" | "recorded";

const routes = ["/", "/how-it-works", "/merchants", "/compliance", "/pilot"];

const copy = {
  en: {
    nav: ["Home", "Flow", "Merchants", "Compliance", "Pilot"],
    subtitle: "Merchant demo",
    badge: "MVP demo",
    title: "Merchant Console Demo",
    intro:
      "The merchant accepts cash as usual. Digital Coin Bank starts only when the merchant owes coin change.",
    send: "Send coin change to wallet",
    ready: "Ready to send",
    none: "No coin change owed",
    blocked: "Blocked by threshold",
    warning: "This does not look like normal coin change. Review required.",
    recorded: "Ledger entry created",
    methods: ["POS integration", "QR / wallet code", "Manual merchant entry"],
    benefits: ["Less coin handling", "Faster checkout", "Better experience for cash customers", "Receipt-backed traceability", "Pilot-ready controls"],
    controls: ["Maximum change threshold", "Receipt ID required", "Merchant ID required", "Duplicate receipt detection", "Operator traceability", "AML alert logic", "Audit trail"],
  },
  el: {
    nav: ["Home", "Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    subtitle: "Merchant demo",
    badge: "MVP demo",
    title: "Merchant Console Demo",
    intro:
      "Ο έμπορος δέχεται μετρητά κανονικά. Το Digital Coin Bank ξεκινά μόνο όταν ο έμπορος οφείλει ρέστα.",
    send: "Αποστολή ρέστων στο wallet",
    ready: "Έτοιμο για αποστολή",
    none: "Δεν οφείλονται ρέστα",
    blocked: "Μπλοκαρισμένο από threshold",
    warning: "Αυτό δεν μοιάζει με κανονικά ρέστα. Απαιτείται review.",
    recorded: "Δημιουργήθηκε ledger entry",
    methods: ["POS integration", "QR / wallet code", "Manual merchant entry"],
    benefits: ["Λιγότερη διαχείριση κερμάτων", "Πιο γρήγορο checkout", "Καλύτερη εμπειρία για cash customers", "Receipt-backed traceability", "Pilot-ready controls"],
    controls: ["Maximum change threshold", "Receipt ID required", "Merchant ID required", "Duplicate receipt detection", "Operator traceability", "AML alert logic", "Audit trail"],
  },
};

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

export default function MerchantDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [purchaseTotal, setPurchaseTotal] = useState("9.42");
  const [cashPaid, setCashPaid] = useState("10.00");
  const [status, setStatus] = useState<SendStatus>("idle");
  const t = copy[language];

  const change = useMemo(() => {
    const purchase = Number(purchaseTotal);
    const paid = Number(cashPaid);
    if (Number.isNaN(purchase) || Number.isNaN(paid)) return 0;
    return Math.max(paid - purchase, 0);
  }, [cashPaid, purchaseTotal]);

  const isBlocked = change > 10;
  const isReady = change > 0 && !isBlocked;
  const statusText = isBlocked ? t.blocked : isReady ? t.ready : t.none;

  function sendToWallet() {
    if (!isReady) return;
    setStatus("sending");
    window.setTimeout(() => setStatus("recorded"), 700);
  }

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(47,140,255,0.25),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(240,204,114,0.14),transparent_24%),linear-gradient(180deg,#07172c,#061326)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">Pilot mode</p>
            <h1 className="mt-8 text-6xl font-black tracking-[-0.06em] sm:text-7xl">{t.title}</h1>
            <p className="mt-7 text-lg leading-8 text-slate-300">{t.intro}</p>
          </div>

          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/30">
            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[2rem] bg-white p-6 text-[#061326]">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Merchant checkout</p>
                <label className="mt-5 block text-sm font-bold text-slate-600">Purchase total</label>
                <input value={purchaseTotal} onChange={(event) => { setPurchaseTotal(event.target.value); setStatus("idle"); }} className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#f7fbff] px-4 py-3 text-lg font-black outline-none focus:border-[#2f8cff]" />
                <label className="mt-4 block text-sm font-bold text-slate-600">Cash paid</label>
                <input value={cashPaid} onChange={(event) => { setCashPaid(event.target.value); setStatus("idle"); }} className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#f7fbff] px-4 py-3 text-lg font-black outline-none focus:border-[#2f8cff]" />
                <div className="mt-5 rounded-3xl border border-[#f0cc72]/60 bg-[#fff8df] p-5">
                  <p className="text-sm font-black text-[#8a6416]">Coin change owed</p>
                  <p className="mt-2 text-4xl font-black">{formatEuro(change)}</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-[#07172c] p-6">
                <div className="grid gap-3 text-sm">
                  {["Wallet code: DCB-A1B2-C3D4", "Receipt ID: R-2048", "Merchant ID: M-1182"].map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.07] px-4 py-3 font-bold text-slate-200">{item}</div>)}
                </div>
                <div className={`mt-5 rounded-2xl px-5 py-4 text-sm font-black ${isBlocked ? "border border-red-300/30 bg-red-500/10 text-red-100" : isReady ? "border border-[#77d5ff]/25 bg-[#77d5ff]/10 text-[#9de6ff]" : "border border-white/10 bg-white/[0.06] text-slate-300"}`}>{statusText}</div>
                {isBlocked ? <p className="mt-3 text-sm leading-6 text-red-100">{t.warning}</p> : null}
                <button onClick={sendToWallet} disabled={!isReady || status === "sending"} className="mt-5 w-full rounded-full bg-[#f0cc72] px-5 py-4 text-sm font-black text-[#061326] disabled:cursor-not-allowed disabled:opacity-45" type="button">{status === "sending" ? "Sending..." : t.send}</button>
                {status === "recorded" ? <div className="mt-5 rounded-3xl border border-[#77d5ff]/25 bg-[#77d5ff]/10 p-5 text-sm font-bold text-[#9de6ff]"><p>{t.recorded}</p><p className="mt-2 text-[#f0cc72]">Wallet credited +{formatEuro(change)}</p><p className="mt-2 text-slate-300">Timestamp {new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</p></div> : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {t.methods.map((item) => <div key={item} className="rounded-[2rem] bg-white p-7 shadow-sm"><div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" /><h3 className="text-2xl font-black">{item}</h3></div>)}
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] bg-[#061326] p-8 text-white"><p className="text-xs font-black uppercase tracking-[0.24em] text-[#f0cc72]">Merchant benefits</p><div className="mt-6 grid gap-3">{t.benefits.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 text-sm font-bold text-slate-200">{item}</div>)}</div></div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-[#f4f8fb] p-8"><p className="text-xs font-black uppercase tracking-[0.24em] text-[#2f8cff]">Operational controls</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{t.controls.map((item) => <div key={item} className="rounded-2xl bg-white px-5 py-4 text-sm font-bold text-slate-700 shadow-sm">{item}</div>)}</div></div>
        </div>
      </section>
    </main>
  );
}
