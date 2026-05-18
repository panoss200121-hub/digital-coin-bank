"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Language = "en" | "el";
type SendStatus = "idle" | "sending" | "recorded";

const nav = {
  en: [["Home", "/"], ["Flow", "/how-it-works"], ["Merchants", "/merchants"], ["Investments", "/investments"], ["Compliance", "/compliance"], ["Pilot", "/pilot"]],
  el: [["Home", "/"], ["Ροή", "/how-it-works"], ["Έμποροι", "/merchants"], ["Επενδύσεις", "/investments"], ["Συμμόρφωση", "/compliance"], ["Pilot", "/pilot"]],
};
const demoLinks = [["Customer Demo", "/customer-demo"], ["Merchant Console", "/merchant-demo"], ["Admin Controls", "/admin-demo"], ["Pilot", "/pilot"]];

const copy = {
  en: {
    subtitle: "Merchant demo",
    badge: "Simulated merchant checkout",
    title: "Merchant Console Demo",
    intro: "Accept cash as usual. Digitize only the coin-change moment.",
    send: "Send coin change to wallet",
    ready: "Ready to send",
    none: "No coin change owed",
    blocked: "Blocked by threshold",
    warning: "This does not look like normal coin change. Review required.",
    recorded: "Recorded",
    sending: "Sending...",
  },
  el: {
    subtitle: "Merchant demo",
    badge: "Simulated merchant checkout",
    title: "Merchant Console Demo",
    intro: "Δέχεστε μετρητά κανονικά. Ψηφιοποιείτε μόνο τη στιγμή των ρέστων.",
    send: "Αποστολή ρέστων στο wallet",
    ready: "Έτοιμο για αποστολή",
    none: "Δεν οφείλονται ρέστα",
    blocked: "Blocked by threshold",
    warning: "Αυτό δεν μοιάζει με κανονικά ρέστα. Απαιτείται review.",
    recorded: "Recorded",
    sending: "Sending...",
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

export default function MerchantDemoPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [purchaseTotal, setPurchaseTotal] = useState("9.42");
  const [cashPaid, setCashPaid] = useState("10.00");
  const [walletCode, setWalletCode] = useState("DCB-A1B2-C3D4");
  const [receiptId, setReceiptId] = useState("R-2048");
  const [merchantId, setMerchantId] = useState("M-1182");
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

  function resetStatus() {
    setStatus("idle");
  }

  function sendToWallet() {
    if (!isReady) return;
    setStatus("sending");
    window.setTimeout(() => setStatus("recorded"), 850);
  }

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />
      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <svg className="pointer-events-none absolute right-0 top-20 h-[560px] w-[780px] text-white/10" viewBox="0 0 780 560" fill="none" aria-hidden="true">
          <rect x="118" y="154" width="190" height="124" rx="24" stroke="currentColor" />
          <rect x="500" y="116" width="148" height="248" rx="30" stroke="currentColor" />
          <path d="M308 216H500" stroke="#2f8cff" strokeOpacity=".26" />
          <circle cx="404" cy="216" r="8" fill="#d7b46a" fillOpacity=".3" />
          <path d="M100 420C246 302 346 388 684 166" stroke="currentColor" />
        </svg>
        <div className="relative mx-auto max-w-7xl">
          <DemoNav />
          <div className="mt-10 grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">{t.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.intro}</p>
              <div className="mt-8 rounded-3xl border border-red-300/20 bg-red-500/10 p-5 text-sm leading-7 text-red-100">Suspicious example: EUR 490.00 as coin change is blocked because this is change-only infrastructure.</div>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30">
              <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
                <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f]">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Cash transaction</p>
                  {[
                    ["Purchase total", purchaseTotal, setPurchaseTotal],
                    ["Cash paid", cashPaid, setCashPaid],
                    ["Customer wallet code", walletCode, setWalletCode],
                    ["Receipt ID", receiptId, setReceiptId],
                    ["Merchant ID", merchantId, setMerchantId],
                  ].map(([label, value, setter]) => (
                    <label key={label as string} className="mt-4 block text-sm font-semibold text-slate-600">
                      {label as string}
                      <input value={value as string} onChange={(event) => { (setter as (value: string) => void)(event.target.value); resetStatus(); }} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none focus:border-[#2f8cff]" />
                    </label>
                  ))}
                </div>
                <div className="rounded-3xl bg-[#0b1627] p-5 text-white">
                  <div className={`rounded-2xl px-5 py-4 text-sm font-semibold ${isBlocked ? "border border-red-300/30 bg-red-500/10 text-red-100" : isReady ? "border border-[#2f8cff]/30 bg-[#2f8cff]/10 text-[#8fbfff]" : "border border-white/10 bg-white/[0.06] text-slate-300"}`}>{statusText}</div>
                  <div className="mt-5 rounded-3xl border border-[#d7b46a]/25 bg-[#d7b46a]/10 p-5">
                    <p className="text-sm text-slate-300">Coin change owed</p>
                    <p className="mt-2 text-4xl font-semibold text-[#e9d59a]">{formatEuro(change)}</p>
                  </div>
                  {isBlocked ? <p className="mt-4 rounded-2xl bg-red-500/10 p-4 text-sm leading-6 text-red-100">{t.warning}</p> : null}
                  <button type="button" onClick={sendToWallet} disabled={!isReady || status === "sending"} className="mt-5 w-full rounded-full bg-[#2f8cff] px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-600">{status === "sending" ? t.sending : t.send}</button>
                  {status === "recorded" ? (
                    <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                      <p className="font-semibold">{t.recorded}</p>
                      <p className="mt-2">Wallet credited {formatEuro(change)} · {receiptId} · {merchantId} · AML threshold OK</p>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#08111f]">Merchant benefits</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">{["Less coin handling", "Faster checkout", "Better cash-customer experience", "Receipt-backed traceability", "Pilot-ready controls"].map((item) => <div key={item} className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">{item}</div>)}</div>
          </div>
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-[#08111f]">Transfer methods</h2>
            <div className="mt-6 space-y-3">{["POS integration", "QR / wallet code", "Manual merchant entry"].map((item) => <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{item}</div>)}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
