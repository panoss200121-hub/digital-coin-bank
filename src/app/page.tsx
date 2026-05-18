"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navItems = {
  en: [
    { label: "Flow", href: "/how-it-works" },
    { label: "Merchants", href: "/merchants" },
    { label: "Investments", href: "/investments" },
    { label: "Compliance", href: "/compliance" },
    { label: "Pilot", href: "/pilot" },
    { label: "Demo", href: "/#demo-suite" },
  ],
  el: [
    { label: "Ροή", href: "/how-it-works" },
    { label: "Έμποροι", href: "/merchants" },
    { label: "Επενδύσεις", href: "/investments" },
    { label: "Συμμόρφωση", href: "/compliance" },
    { label: "Pilot", href: "/pilot" },
    { label: "Demo", href: "/#demo-suite" },
  ],
};

const copy = {
  en: {
    subtitle: "Coin change infrastructure",
    badge: "MVP concept",
    heroTitle: "Turn coin change into a digital balance.",
    heroText:
      "The customer pays with cash. The merchant calculates the coin change owed. Instead of returning loose coins, the merchant sends the value to the customer's Digital Coin Bank wallet with receipt, merchant and ledger traceability.",
    primary: "See how it works",
    secondary: "Try wallet demo",
    flowTitle: "How the coin-change flow works",
    flowText:
      "Digital Coin Bank starts after a normal cash checkout. It changes the handling of coins, not the payment method.",
    steps: [
      ["01", "Pay with cash", "The purchase stays familiar at the counter."],
      ["02", "Calculate coin change", "Only the spare coin amount enters the flow."],
      ["03", "Send to wallet", "The merchant credits the customer's wallet code."],
      ["04", "Record the ledger", "Balance, receipt and merchant references update together."],
    ],
    customerTitle: "For customers",
    customerText:
      "Spare coins become visible wallet value, with a transaction history, savings goals and a future regulated investment layer.",
    customerPoints: ["Digital piggy bank", "Receipt-backed credits", "Savings goal visibility", "Future regulated layer"],
    merchantTitle: "For merchants",
    merchantText:
      "Cash checkout remains unchanged. The shop digitizes only the coin-change moment and keeps a traceable record.",
    merchantPoints: ["Less coin handling", "Wallet code transfer", "Receipt references", "Pilot-ready controls"],
    trustTitle: "Built for traceability from day one",
    trustText:
      "Designed for a controlled MVP/pilot environment. Any live launch would require regulatory, legal and partner approval.",
    trustItems: [
      "Receipt reference",
      "Merchant ID",
      "Wallet ledger",
      "Timestamp",
      "AML threshold logic",
      "Audit trail",
      "Admin review",
    ],
    investmentTitle: "First collect the coins. Later, make them work.",
    investmentText:
      "Digital Coin Bank starts as a spare-change wallet. In a future regulated stage, users may access bank-guided portfolio options based on suitability checks and risk profile.",
    investmentCta: "Explore investment layer",
    portfolios: [
      ["Conservative", "Lower risk focus", "Illustrative only. Future regulated layer. No guaranteed returns."],
      ["Balanced", "Moderate risk profile", "Bank-guided preview subject to suitability and partner approval."],
      ["Growth", "Higher volatility", "Higher potential range, higher risk. Not active in the MVP."],
    ],
    demoTitle: "Explore the MVP simulation",
    demoText:
      "Three front-end demo layers show how the same coin-change event appears to customers, merchants and compliance reviewers.",
    demoCards: [
      ["Customer Wallet Demo", "Wallet balance, spare coin credits and savings preview.", "Try Customer Demo", "/customer-demo"],
      ["Merchant Console", "Cash sale, change calculation and wallet transfer status.", "Open Merchant Console", "/merchant-demo"],
      ["Admin / Compliance Controls", "Ledger review, thresholds and simulated admin actions.", "View Admin Controls", "/admin-demo"],
    ],
    finalTitle: "Build the first controlled pilot for digital coin change.",
    finalText:
      "Start with selected merchants, simulated wallet credits and receipt-backed ledger records before any live rails or regulated integrations.",
    finalPrimary: "Open merchant console",
    finalSecondary: "Review compliance controls",
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    heroTitle: "Μετατρέψτε τα ρέστα σε ψηφιακό υπόλοιπο.",
    heroText:
      "Ο πελάτης πληρώνει με μετρητά. Ο έμπορος υπολογίζει τα κέρματα που πρέπει να επιστραφούν. Αντί για ψιλά, στέλνει την αξία στο Digital Coin Bank wallet με απόδειξη, merchant ID και ledger traceability.",
    primary: "Δείτε πώς λειτουργεί",
    secondary: "Δοκιμή wallet demo",
    flowTitle: "Πώς λειτουργεί η ροή των ρέστων",
    flowText:
      "Το Digital Coin Bank ξεκινά μετά από μια κανονική πληρωμή με μετρητά. Αλλάζει τη διαχείριση των κερμάτων, όχι τον τρόπο πληρωμής.",
    steps: [
      ["01", "Πληρωμή με μετρητά", "Η αγορά παραμένει οικεία στο ταμείο."],
      ["02", "Υπολογισμός ρέστων", "Μόνο το ποσό των κερμάτων μπαίνει στη ροή."],
      ["03", "Αποστολή στο wallet", "Ο έμπορος πιστώνει τον wallet code του πελάτη."],
      ["04", "Καταγραφή ledger", "Υπόλοιπο, απόδειξη και merchant references ενημερώνονται μαζί."],
    ],
    customerTitle: "Για πελάτες",
    customerText:
      "Τα ψιλά γίνονται ορατή αξία στο wallet, με ιστορικό συναλλαγών, στόχους αποταμίευσης και μελλοντικό ρυθμιζόμενο επενδυτικό layer.",
    customerPoints: ["Ψηφιακός κουμπαράς", "Credits με απόδειξη", "Ορατοί στόχοι", "Μελλοντικό ρυθμιζόμενο layer"],
    merchantTitle: "Για εμπόρους",
    merchantText:
      "Το ταμείο με μετρητά δεν αλλάζει. Το κατάστημα ψηφιοποιεί μόνο τη στιγμή των ρέστων και κρατά traceable record.",
    merchantPoints: ["Λιγότερη διαχείριση κερμάτων", "Μεταφορά με wallet code", "Receipt references", "Pilot-ready controls"],
    trustTitle: "Traceability από την πρώτη μέρα",
    trustText:
      "Σχεδιασμένο για ελεγχόμενο MVP/pilot περιβάλλον. Κάθε live launch θα απαιτούσε ρυθμιστική, νομική και partner έγκριση.",
    trustItems: [
      "Receipt reference",
      "Merchant ID",
      "Wallet ledger",
      "Timestamp",
      "AML threshold logic",
      "Audit trail",
      "Admin review",
    ],
    investmentTitle: "Πρώτα μαζεύεις τα ψιλά. Μετά μπορούν να δουλέψουν.",
    investmentText:
      "Το Digital Coin Bank ξεκινά ως wallet για spare change. Σε μελλοντικό ρυθμιζόμενο στάδιο, οι χρήστες μπορεί να έχουν bank-guided portfolio options με suitability checks και risk profile.",
    investmentCta: "Δείτε το investment layer",
    portfolios: [
      ["Conservative", "Χαμηλότερο risk focus", "Illustrative only. Future regulated layer. Χωρίς εγγυημένες αποδόσεις."],
      ["Balanced", "Μεσαίο risk profile", "Bank-guided preview με suitability και partner approval."],
      ["Growth", "Υψηλότερη μεταβλητότητα", "Μεγαλύτερο potential range, μεγαλύτερος κίνδυνος. Δεν είναι active στο MVP."],
    ],
    demoTitle: "Δοκιμάστε το MVP simulation",
    demoText:
      "Τρία front-end demo layers δείχνουν πώς το ίδιο coin-change event φαίνεται σε πελάτη, έμπορο και compliance reviewer.",
    demoCards: [
      ["Customer Wallet Demo", "Wallet balance, credits από ρέστα και savings preview.", "Try Customer Demo", "/customer-demo"],
      ["Merchant Console", "Cash sale, υπολογισμός ρέστων και wallet transfer status.", "Open Merchant Console", "/merchant-demo"],
      ["Admin / Compliance Controls", "Ledger review, thresholds και simulated admin actions.", "View Admin Controls", "/admin-demo"],
    ],
    finalTitle: "Χτίστε το πρώτο ελεγχόμενο pilot για ψηφιακά ρέστα.",
    finalText:
      "Ξεκινήστε με επιλεγμένους εμπόρους, simulated wallet credits και receipt-backed ledger records πριν από live rails ή regulated integrations.",
    finalPrimary: "Open merchant console",
    finalSecondary: "Review compliance controls",
  },
};

function Header({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const t = copy[language];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08111f]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d7b46a]/30 bg-white text-sm font-semibold text-[#08111f] shadow-sm">
            DCB
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-tight text-white">Digital Coin Bank</span>
            <span className="block text-[11px] text-slate-400">{t.subtitle}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-sm text-slate-300 lg:flex">
          {navItems[language].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 transition hover:bg-white/10 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-[#d7b46a]/30 bg-[#d7b46a]/10 px-3 py-1 text-xs font-medium text-[#e9d59a] sm:inline-flex">
            {t.badge}
          </span>
          <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-semibold text-slate-300">
            {(["en", "el"] as const).map((item) => (
              <button
                key={item}
                onClick={() => setLanguage(item)}
                className={`rounded-full px-3 py-1.5 transition ${
                  language === item ? "bg-white text-[#08111f]" : "hover:text-white"
                }`}
                type="button"
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow?: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2f8cff]">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#08111f] sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative rounded-[28px] border border-white/10 bg-[#101b2c] p-4 shadow-2xl shadow-black/30">
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#2f8cff]/70 to-transparent" />
      <div className="grid gap-4 lg:grid-cols-[1fr_72px_1fr] lg:items-center">
        <div className="rounded-3xl bg-[#f7f4ee] p-5 text-[#08111f] shadow-xl shadow-black/15">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Merchant checkout</p>
              <p className="mt-1 text-lg font-semibold">Fresh Bakery</p>
            </div>
            <span className="rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold text-[#1769d1]">Ready</span>
          </div>
          <div className="mt-5 space-y-3 text-sm">
            {[
              ["Cash paid", "EUR 10.00"],
              ["Purchase total", "EUR 9.42"],
              ["Coin change owed", "EUR 0.58"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-slate-500">{label}</span>
                <span className={label === "Coin change owed" ? "font-semibold text-[#a87922]" : "font-semibold"}>{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-[#08111f] px-4 py-3 text-center text-sm font-semibold text-white">
            Send to wallet
          </div>
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <div className="relative h-px w-full bg-white/15">
            <span className="absolute -top-1 left-1 h-2 w-2 animate-[transferDot_3s_ease-in-out_infinite] rounded-full bg-[#2f8cff] shadow-[0_0_18px_rgba(47,140,255,0.75)]" />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Customer wallet</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight">EUR 12.45</p>
              <p className="mt-1 text-sm text-slate-400">Simulated balance</p>
            </div>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
              Recorded
            </span>
          </div>
          <div className="mt-6 rounded-2xl border border-[#d7b46a]/20 bg-[#d7b46a]/10 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Latest credit</span>
              <span className="text-lg font-semibold text-[#e9d59a]">+EUR 0.58</span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <span className="block text-slate-500">Receipt ID</span>
              <span className="mt-1 block font-semibold text-white">R-2048</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <span className="block text-slate-500">Merchant ID</span>
              <span className="mt-1 block font-semibold text-white">M-1182</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WalletFeedVisual() {
  const rows = [
    ["Fresh Bakery", "+EUR 0.58", "R-2048"],
    ["Coffee Corner", "+EUR 0.30", "R-2049"],
    ["Metro Market", "+EUR 0.75", "R-2051"],
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Wallet feed</p>
          <p className="mt-2 text-3xl font-semibold text-[#08111f]">EUR 12.45</p>
        </div>
        <div className="h-14 w-14 rounded-full border-[7px] border-[#2f8cff] border-r-slate-200" />
      </div>
      <div className="mt-6 space-y-3">
        {rows.map(([merchant, amount, receipt]) => (
          <div key={receipt} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[#08111f]">{merchant}</p>
              <p className="text-xs text-slate-500">{receipt} · Recorded</p>
            </div>
            <span className="font-semibold text-[#a87922]">{amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MerchantMiniVisual() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-[#f7f4ee] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Merchant console</p>
          <p className="mt-2 text-xl font-semibold text-[#08111f]">Cash sale</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1769d1]">Pilot mode</span>
      </div>
      <div className="mt-5 grid gap-3 text-sm">
        {[
          ["Cash paid", "EUR 10.00"],
          ["Purchase", "EUR 9.42"],
          ["Wallet code", "DCB-A1B2"],
          ["Ledger", "Recorded"],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-slate-500">{label}</span>
            <span className="font-semibold text-[#08111f]">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductSplit({ language }: { language: Language }) {
  const t = copy[language];

  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div className="rounded-[32px] border border-slate-200 bg-[#f7f4ee] p-6 sm:p-8">
          <WalletFeedVisual />
          <div className="mt-8">
            <h3 className="text-2xl font-semibold tracking-tight text-[#08111f]">{t.customerTitle}</h3>
            <p className="mt-3 leading-7 text-slate-600">{t.customerText}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.customerPoints.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <MerchantMiniVisual />
          <div className="mt-8">
            <h3 className="text-2xl font-semibold tracking-tight text-[#08111f]">{t.merchantTitle}</h3>
            <p className="mt-3 leading-7 text-slate-600">{t.merchantText}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.merchantPoints.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#08111f]">
      <Header language={language} setLanguage={setLanguage} />

      <section className="relative overflow-hidden px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute left-1/2 top-24 h-px w-[760px] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2f8cff]/30 to-transparent" />
          <svg className="absolute right-0 top-24 h-[520px] w-[760px] text-white/10" viewBox="0 0 760 520" fill="none" aria-hidden="true">
            <path d="M48 320C168 214 258 300 368 206C486 106 560 132 708 78" stroke="currentColor" strokeWidth="1.2" />
            <path d="M114 398C242 300 328 364 448 260C560 164 612 202 718 154" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="368" cy="206" r="8" fill="#2f8cff" fillOpacity="0.24" />
            <circle cx="708" cy="78" r="10" fill="#d7b46a" fillOpacity="0.18" />
            <rect x="506" y="222" width="132" height="84" rx="18" stroke="currentColor" />
            <rect x="126" y="186" width="116" height="70" rx="16" stroke="currentColor" />
          </svg>
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">{t.badge}</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">{t.heroTitle}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.heroText}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/how-it-works" className="rounded-full bg-[#2f8cff] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1f7be8]">
                {t.primary}
              </Link>
              <Link href="/customer-demo" className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10">
                {t.secondary}
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionIntro title={t.flowTitle} text={t.flowText} />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {t.steps.map(([number, title, text]) => (
              <div key={number} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-[#2f8cff]">{number}</span>
                <h3 className="mt-5 text-lg font-semibold text-[#08111f]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductSplit language={language} />

      <section className="bg-[#0b1627] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8fbfff]">Compliance-aware MVP</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.trustTitle}</h2>
            <p className="mt-5 max-w-2xl leading-7 text-slate-300">{t.trustText}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.trustItems.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <SectionIntro title={t.investmentTitle} text={t.investmentText} />
            <div className="flex lg:justify-end">
              <Link href="/investments" className="rounded-full bg-[#08111f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14243b]">
                {t.investmentCta}
              </Link>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.portfolios.map(([name, level, description]) => (
              <div key={name} className="rounded-3xl border border-slate-200 bg-[#f7f4ee] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-[#08111f]">{name}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">{level}</span>
                </div>
                <div className="mt-6 h-2 rounded-full bg-white">
                  <div
                    className={`h-2 rounded-full ${name === "Conservative" ? "w-1/3 bg-[#7ea7d8]" : name === "Balanced" ? "w-2/3 bg-[#2f8cff]" : "w-5/6 bg-[#d7b46a]"}`}
                  />
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="demo-suite" className="bg-[#08111f] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e9d59a]">Product demo suite</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.demoTitle}</h2>
              <p className="mt-5 leading-7 text-slate-300">{t.demoText}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {t.demoCards.map(([title, text, button, href]) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5">
                  <div className="mb-5 h-24 rounded-2xl border border-white/10 bg-[#101b2c] p-3">
                    <div className="h-3 w-16 rounded-full bg-white/20" />
                    <div className="mt-4 h-2 w-full rounded-full bg-white/10" />
                    <div className="mt-2 h-2 w-2/3 rounded-full bg-[#2f8cff]/60" />
                    <div className="mt-4 flex gap-2">
                      <span className="h-6 flex-1 rounded-lg bg-white/10" />
                      <span className="h-6 flex-1 rounded-lg bg-[#d7b46a]/20" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-slate-300">{text}</p>
                  <Link href={href} className="mt-5 inline-flex text-sm font-semibold text-[#8fbfff] transition hover:text-white">
                    {button}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[#08111f] sm:text-5xl">{t.finalTitle}</h2>
          <p className="mx-auto mt-5 max-w-3xl leading-7 text-slate-600">{t.finalText}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/merchant-demo" className="rounded-full bg-[#08111f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14243b]">
              {t.finalPrimary}
            </Link>
            <Link href="/admin-demo" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#08111f] transition hover:bg-white">
              {t.finalSecondary}
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#08111f] px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <span>Digital Coin Bank · {t.subtitle}</span>
          <span>Front-end MVP simulation. No live banking, payments or investment execution.</span>
        </div>
      </footer>
    </main>
  );
}
