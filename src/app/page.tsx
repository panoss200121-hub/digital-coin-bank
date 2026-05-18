"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const nav = {
  en: ["Flow", "Merchants", "Compliance", "Pilot"],
  el: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
};

const routes = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const copy = {
  en: {
    subtitle: "Coin change infrastructure",
    badge: "MVP concept",
    cta: "Join pilot",
    heroKicker: "The future of spare change",
    heroTitle: "Cash stays. Coins go digital.",
    heroText:
      "Digital Coin Bank upgrades only the coin-change moment after a normal cash purchase. The customer pays with cash, the merchant calculates the spare coins owed, and the value is credited to the customer's Coin Bank wallet with receipt, merchant and ledger traceability.",
    primary: "Explore the coin flow",
    secondary: "Review pilot infrastructure",
    clarity: [
      ["Not Apple Pay", "The MVP does not replace the cash payment."],
      ["Not a card payment", "The flow starts after checkout, when coin change is owed."],
      ["Digital piggy bank", "Spare coins become visible wallet value."],
      ["Compliance-aware MVP", "Built around traceable records, thresholds and audit events."],
    ],
    flowTitle: "A simple new habit for cash payments.",
    flowText:
      "Cash checkout remains familiar. The change layer becomes digital, structured and ready for future regulated infrastructure.",
    flow: [
      ["01", "Customer pays cash", "The purchase still happens at the counter with physical cash."],
      ["02", "Merchant calculates change", "Only the spare coin amount is prepared for Digital Coin Bank."],
      ["03", "Value is sent digitally", "POS, QR code or manual entry routes the change to the wallet."],
      ["04", "Wallet balance increases", "The customer sees the coin change become saved digital value."],
      ["05", "Ledger trace is recorded", "Receipt, merchant, user, timestamp and AML status are retained."],
    ],
    piggyTitle: "The coins people lose become a financial habit.",
    piggyText:
      "Spare coins usually disappear in pockets, cars, jars and drawers. Digital Coin Bank turns those tiny amounts into a modern wallet balance with transaction history and future savings potential.",
    customerTitle: "For customers",
    customerItems: ["Save spare change automatically", "Build a wallet habit", "See transaction history", "Prepare future micro-savings and investment previews"],
    merchantTitle: "For merchants",
    merchantItems: ["Keep cash checkout", "Reduce coin handling", "Offer a modern customer moment", "Use traceable coin-change transfers"],
    partnerTitle: "For banks, EMI and pilot partners",
    partnerItems: ["Controlled infrastructure test", "Merchant wallet funding logic", "Audit trail by design", "Future regulated integration path"],
    identityTitle: "Clear MVP boundaries.",
    is: ["Cash-to-digital coin-change infrastructure", "Digital piggy bank for spare coins", "Merchant-enabled wallet crediting", "Compliance-aware pilot concept"],
    isNot: ["Apple Pay", "A card payment product", "A live regulated bank product", "Investment advice or real money movement"],
    complianceTitle: "Trust starts with records.",
    complianceText:
      "The current platform is a front-end MVP. It shows how a future implementation can record receipt IDs, merchant IDs, user references, timestamps, thresholds, wallet freeze readiness and audit logs without claiming regulatory approval.",
    futureTitle: "Future banking layer",
    futureText:
      "After spare change becomes visible wallet value, future regulated stages can explore auto-save rules, wallet milestones, bank-guided portfolios and micro-investment previews.",
    finalTitle: "Build the first controlled merchant pilot.",
    finalText:
      "Start with selected merchants, simulated wallet credits, receipt-backed ledger entries and compliance-aware controls before any live payment rails or regulated integrations.",
  },
  el: {
    subtitle: "Υποδομή για ψηφιακά ρέστα",
    badge: "MVP concept",
    cta: "Join pilot",
    heroKicker: "Το μέλλον των μικρών ρέστων",
    heroTitle: "Τα μετρητά μένουν. Τα κέρματα γίνονται ψηφιακά.",
    heroText:
      "Το Digital Coin Bank αναβαθμίζει μόνο τη στιγμή των ρέστων μετά από μια κανονική αγορά με μετρητά. Ο πελάτης πληρώνει με μετρητά, ο έμπορος υπολογίζει τα κέρματα που πρέπει να επιστραφούν και η αξία πιστώνεται στο Coin Bank wallet με απόδειξη, merchant ID και ledger traceability.",
    primary: "Δες τη ροή",
    secondary: "Δες το pilot",
    clarity: [
      ["Όχι Apple Pay", "Το MVP δεν αντικαθιστά την πληρωμή με μετρητά."],
      ["Όχι πληρωμή με κάρτα", "Η ροή ξεκινά μετά το ταμείο, όταν υπάρχουν ρέστα."],
      ["Ψηφιακός κουμπαράς", "Τα μικρά κέρματα γίνονται ορατή αξία στο wallet."],
      ["Compliance-aware MVP", "Με traceable records, όρια και audit events."],
    ],
    flowTitle: "Μια απλή νέα συνήθεια για πληρωμές με μετρητά.",
    flowText:
      "Το ταμείο με μετρητά παραμένει οικείο. Το κομμάτι των ρέστων γίνεται ψηφιακό, οργανωμένο και έτοιμο για μελλοντική ρυθμιζόμενη υποδομή.",
    flow: [
      ["01", "Ο πελάτης πληρώνει με μετρητά", "Η αγορά γίνεται κανονικά στο φυσικό κατάστημα."],
      ["02", "Ο έμπορος υπολογίζει τα ρέστα", "Μόνο το ποσό των κερμάτων ετοιμάζεται για το Digital Coin Bank."],
      ["03", "Η αξία στέλνεται ψηφιακά", "POS, QR code ή manual entry δρομολογεί τα ρέστα στο wallet."],
      ["04", "Το wallet αυξάνεται", "Ο πελάτης βλέπει τα ρέστα ως αποταμιευμένη ψηφιακή αξία."],
      ["05", "Καταγράφεται ledger trace", "Απόδειξη, merchant, χρήστης, ώρα και AML status διατηρούνται."],
    ],
    piggyTitle: "Τα κέρματα που χάνονται γίνονται οικονομική συνήθεια.",
    piggyText:
      "Τα ψιλά συχνά χάνονται σε τσέπες, αυτοκίνητα, βάζα και συρτάρια. Το Digital Coin Bank μετατρέπει αυτά τα μικρά ποσά σε σύγχρονο wallet balance με ιστορικό συναλλαγών και μελλοντική δυνατότητα αποταμίευσης.",
    customerTitle: "Για πελάτες",
    customerItems: ["Αποταμίευση μικρών ρέστων", "Χτίσιμο wallet habit", "Ορατό ιστορικό συναλλαγών", "Βάση για μελλοντικά micro-savings και investment previews"],
    merchantTitle: "Για εμπόρους",
    merchantItems: ["Διατήρηση του cash checkout", "Λιγότερη διαχείριση κερμάτων", "Σύγχρονη εμπειρία πελάτη", "Traceable μεταφορές ρέστων"],
    partnerTitle: "Για τράπεζες, EMI και pilot partners",
    partnerItems: ["Ελεγχόμενη δοκιμή υποδομής", "Merchant wallet funding logic", "Audit trail από τον σχεδιασμό", "Μελλοντική ρυθμιζόμενη διασύνδεση"],
    identityTitle: "Καθαρά όρια MVP.",
    is: ["Cash-to-digital υποδομή για ρέστα", "Ψηφιακός κουμπαράς για μικρά κέρματα", "Merchant-enabled wallet crediting", "Compliance-aware pilot concept"],
    isNot: ["Apple Pay", "Προϊόν πληρωμής με κάρτα", "Live ρυθμιζόμενο τραπεζικό προϊόν", "Επενδυτική συμβουλή ή πραγματική κίνηση χρημάτων"],
    complianceTitle: "Η εμπιστοσύνη ξεκινά από τα records.",
    complianceText:
      "Η σημερινή πλατφόρμα είναι front-end MVP. Δείχνει πώς μια μελλοντική υλοποίηση μπορεί να καταγράφει receipt IDs, merchant IDs, user references, timestamps, thresholds, wallet freeze readiness και audit logs χωρίς να ισχυρίζεται ρυθμιστική έγκριση.",
    futureTitle: "Μελλοντικό banking layer",
    futureText:
      "Αφού τα ψιλά γίνουν ορατή αξία στο wallet, μελλοντικά ρυθμιζόμενα στάδια μπορούν να εξετάσουν auto-save κανόνες, wallet milestones, bank-guided portfolios και micro-investment previews.",
    finalTitle: "Χτίστε το πρώτο ελεγχόμενο merchant pilot.",
    finalText:
      "Ξεκινήστε με επιλεγμένους εμπόρους, simulated wallet credits, receipt-backed ledger entries και compliance-aware controls πριν από live payment rails ή regulated integrations.",
  },
};

function ShellHeader({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const t = copy[language];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#07172c]/80 px-4 py-3 shadow-2xl shadow-black/25 backdrop-blur-2xl">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-[#f0cc72]/40 bg-gradient-to-br from-[#f5d98b] to-[#9f7422] text-xs font-black text-[#061326] shadow-lg shadow-[#f0cc72]/15">
            DCB
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-black tracking-tight text-white">
              Digital Coin Bank
            </p>
            <p className="hidden truncate text-xs text-slate-400 sm:block">
              {t.subtitle}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 lg:flex">
          {nav[language].map((item, index) => (
            <Link key={item} href={routes[index]} className="transition hover:text-white">
              {item}
            </Link>
          ))}
          <Link href="/#demo-suite" className="transition hover:text-white">
            Demo
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/5 p-1">
            {(["en", "el"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                className={`rounded-full px-3 py-1.5 text-xs font-black uppercase transition ${
                  language === item
                    ? "bg-[#f0cc72] text-[#061326]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="hidden rounded-full border border-[#f0cc72]/30 px-4 py-2 text-xs font-black text-[#f0cc72] sm:inline-flex">
            {t.badge}
          </span>
        </div>
      </div>
    </header>
  );
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-black uppercase tracking-[0.26em] text-[#2f8cff]">
      {children}
    </p>
  );
}

function HeroVisual() {
  const trace = [
    "Receipt R-2048",
    "Merchant M-1182",
    "User U-3921",
    "Timestamp 14:32",
    "AML threshold OK",
    "Ledger credit",
  ];

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="absolute -inset-10 rounded-full bg-[#2f8cff]/20 blur-3xl" />
      <div className="absolute -right-4 top-8 z-10 hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-black text-[#cfefff] shadow-xl backdrop-blur-xl sm:block dcb-float">
        ledger live
      </div>

      <div className="relative rounded-[2rem] border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#061326]">
          <div className="flex items-start justify-between border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">
                Merchant checkout
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight">
                Coin change owed
              </h2>
            </div>
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[#f0cc72] text-sm font-black shadow-lg shadow-[#f0cc72]/30">
              58c
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {[
              ["Cash paid", "EUR 10.00"],
              ["Purchase total", "EUR 9.42"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-black">{value}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-3 overflow-hidden rounded-3xl border border-[#f0cc72]/60 bg-[#fff8df] p-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#f0cc72] to-transparent dcb-flow-line" />
            <div className="pointer-events-none absolute left-5 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full border border-[#f0cc72]/70 bg-[#f0cc72] shadow-2xl shadow-[#f0cc72]/40 dcb-transfer-dot" />
            <p className="text-sm font-black text-[#8a6416]">
              Send spare coins digitally
            </p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-4xl font-black">EUR 0.58</p>
              <div className="grid h-12 w-12 place-items-center rounded-full bg-white shadow-inner">
                <div className="h-3 w-3 rounded-full bg-[#2f8cff] dcb-pulse" />
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-3xl bg-[#061326] p-5 text-white">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Coin Bank wallet</p>
                <p className="mt-1 text-3xl font-black text-[#f0cc72] dcb-balance-pop">
                  +EUR 0.58
                </p>
              </div>
              <span className="rounded-full border border-[#77d5ff]/30 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black text-[#9de6ff] dcb-status-swap">
                Recorded
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 text-[11px] text-slate-300">
              {trace.map((item) => (
                <div key={item} className="rounded-full bg-white/10 px-3 py-2">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LedgerStrip() {
  const items = [
    "Receipt R-2048",
    "Merchant M-1182",
    "User U-3921",
    "Timestamp 14:32",
    "Wallet credit +EUR 0.58",
    "AML threshold OK",
  ];

  return (
    <div className="relative mx-auto mt-14 max-w-7xl overflow-hidden rounded-full border border-white/10 bg-white/[0.06] py-3 text-xs font-black text-slate-300 backdrop-blur-xl">
      <div className="flex w-max gap-3 dcb-ledger-strip">
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-white/10 bg-[#07172c] px-4 py-2"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function WalletDashboard() {
  const credits = [
    ["Fresh Bakery", "R-2048", "+EUR 0.58"],
    ["Coffee Corner", "R-2049", "+EUR 0.30"],
    ["Metro Market", "R-2050", "+EUR 0.75"],
  ];

  return (
    <div className="relative rounded-[2.5rem] bg-[#061326] p-6 shadow-2xl shadow-slate-900/25">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#2f8cff]/25 blur-3xl" />
      <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="rounded-[2rem] bg-white p-6 text-[#061326]">
          <p className="text-sm font-semibold text-slate-500">
            Available balance
          </p>
          <p className="mt-3 text-5xl font-black">EUR 12.45</p>
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs font-black text-slate-500">
              <span>Savings progress</span>
              <span>83%</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-slate-100">
              <div className="h-3 w-[83%] rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72] dcb-flow-line" />
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-[#2f8cff]/20 bg-[#eaf7ff] px-4 py-3 text-xs font-black text-[#1670a7]">
            AML threshold OK
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-5">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-[#9de6ff]">
            Recent coin credits
          </p>
          <div className="mt-5 grid gap-3">
            {credits.map(([merchant, receipt, amount]) => (
              <div
                key={receipt}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4"
              >
                <div>
                  <p className="font-black text-white">{merchant}</p>
                  <p className="mt-1 text-xs text-slate-400">{receipt}</p>
                </div>
                <p className="font-black text-[#f0cc72]">{amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FutureHabitsVisual() {
  const stages = [
    ["Save spare coins", "Every cash purchase can add visible wallet value."],
    ["Build wallet balance", "Small credits form a repeatable financial habit."],
    ["Future micro-investment layer", "Regulated partners can add future guided options."],
  ];

  return (
    <div className="relative rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-6">
      <div className="absolute left-8 right-8 top-1/2 hidden h-px bg-gradient-to-r from-[#f0cc72] via-[#2f8cff] to-[#9de6ff] lg:block" />
      <div className="relative grid gap-4 lg:grid-cols-3">
        {stages.map(([title, text], index) => (
          <div
            key={title}
            className="rounded-[2rem] border border-white/10 bg-[#07172c] p-6 shadow-xl transition hover:-translate-y-1"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#2f8cff] to-[#f0cc72] text-sm font-black text-[#061326]">
              {index + 1}
            </div>
            <h3 className="mt-8 text-2xl font-black">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturePanel({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" />
      <h3 className="text-2xl font-black tracking-tight">{title}</h3>
      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <div key={item} className="flex gap-3 text-sm font-semibold leading-6 text-slate-600">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2f8cff]" />
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];

  return (
    <main className="min-h-screen bg-[#061326] text-white">
      <ShellHeader language={language} setLanguage={setLanguage} />

      <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(47,140,255,0.28),transparent_30%),radial-gradient(circle_at_80%_8%,rgba(240,204,114,0.16),transparent_24%),linear-gradient(180deg,#07172c_0%,#061326_68%,#08182d_100%)]" />
        <div className="absolute inset-0 dcb-grid opacity-30" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex rounded-full border border-[#77d5ff]/20 bg-[#77d5ff]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#9de6ff]">
              {t.heroKicker}
            </span>
            <h1 className="mt-8 max-w-5xl text-6xl font-black tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
              {t.heroTitle}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              {t.heroText}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/how-it-works" className="rounded-full bg-[#f0cc72] px-7 py-4 text-center text-sm font-black text-[#061326] shadow-2xl shadow-[#f0cc72]/20 transition hover:-translate-y-0.5">
                {t.primary}
              </Link>
              <Link href="/pilot" className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/10">
                {t.secondary}
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {t.clarity.map(([title, text]) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
                  <h3 className="text-sm font-black text-[#f0cc72]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>

        <LedgerStrip />
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <SectionKicker>{language === "en" ? "Cash-to-wallet flow" : "Ροή cash-to-wallet"}</SectionKicker>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              {t.flowTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">{t.flowText}</p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-5">
            {t.flow.map(([number, title, text]) => (
              <article key={number} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <p className="text-5xl font-black text-[#dceaff]">{number}</p>
                <h3 className="mt-8 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionKicker>{language === "en" ? "Digital piggy bank" : "Ψηφιακός κουμπαράς"}</SectionKicker>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              {t.piggyTitle}
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">{t.piggyText}</p>
          </div>

          <WalletDashboard />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          <FeaturePanel title={t.customerTitle} items={t.customerItems} />
          <FeaturePanel title={t.merchantTitle} items={t.merchantItems} />
          <FeaturePanel title={t.partnerTitle} items={t.partnerItems} />
        </div>
      </section>

      <section id="demo-suite" className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.26em] text-[#f0cc72]">
              {language === "en" ? "Product demo suite" : "Product demo suite"}
            </p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              {language === "en"
                ? "Explore the live MVP simulation"
                : "Δες το live MVP simulation"}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              {language === "en"
                ? "Three simulated product layers show how customers, merchants and compliance teams experience the coin-change flow in pilot mode."
                : "Τρία simulated product layers δείχνουν πώς πελάτες, έμποροι και compliance ομάδες βλέπουν τη ροή των ρέστων σε pilot mode."}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {[
              [
                "/customer-demo",
                "Customer",
                "Customer Wallet Demo",
                "Wallet balance, spare coin transactions, digital piggy bank logic and future savings preview.",
                "Try Customer Demo",
              ],
              [
                "/merchant-demo",
                "Merchant",
                "Merchant Console Demo",
                "Cash purchase, change owed calculation, wallet code, send action and receipt-backed ledger record.",
                "Open Merchant Console",
              ],
              [
                "/admin-demo",
                "Admin",
                "Admin / Compliance Demo",
                "Transaction ledger, AML threshold logic, suspicious flags, audit trail and simulated admin actions.",
                "View Admin Controls",
              ],
            ].map(([href, role, title, text, button]) => (
              <Link
                key={href}
                href={href}
                className="group rounded-[2rem] border border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/10 transition hover:-translate-y-1 hover:bg-white/[0.1]"
              >
                <div className="mb-8 rounded-[1.5rem] border border-white/10 bg-[#07172c] p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#77d5ff]/10 px-3 py-1 text-xs font-black text-[#9de6ff]">
                      {role}
                    </span>
                    <span className="text-sm font-black text-[#f0cc72]">
                      +0.58
                    </span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72] dcb-flow-line" />
                  </div>
                  <div className="mt-4 grid gap-2">
                    <div className="h-8 rounded-xl bg-white/10" />
                    <div className="h-8 rounded-xl bg-white/5" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-white">{title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{text}</p>
                <span className="mt-7 inline-flex rounded-full bg-[#f0cc72] px-5 py-3 text-sm font-black text-[#061326]">
                  {button}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="hidden bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <SectionKicker>{language === "en" ? "Interactive demos" : "Interactive demos"}</SectionKicker>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              {language === "en" ? "Open the simulated product layer." : "Άνοιξε το simulated product layer."}
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              ["/customer-demo", "Try customer demo", "Demo wallet, transaction feed and spare-change simulation."],
              ["/merchant-demo", "Open merchant console", "Calculate coin change and simulate wallet crediting."],
              ["/admin-demo", "View admin controls", "Review ledger rows, AML flags and pilot actions."],
            ].map(([href, title, text]) => (
              <Link key={href} href={href} className="rounded-[2rem] border border-slate-200 bg-[#f7fbff] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-8 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#2f8cff] to-[#f0cc72]" />
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-4xl font-black tracking-[-0.04em] sm:text-6xl">
            {t.identityTitle}
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7">
              <h3 className="text-xl font-black text-[#f0cc72]">{language === "en" ? "This is" : "Τι είναι"}</h3>
              <div className="mt-5 grid gap-3">
                {t.is.map((item) => (
                  <div key={item} className="rounded-2xl bg-white/[0.06] px-5 py-4 text-sm font-semibold text-slate-200">{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
              <h3 className="text-xl font-black text-[#9de6ff]">{language === "en" ? "This is not" : "Τι δεν είναι"}</h3>
              <div className="mt-5 grid gap-3">
                {t.isNot.map((item) => (
                  <div key={item} className="rounded-2xl bg-[#07172c] px-5 py-4 text-sm font-semibold text-slate-300">{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-[2.5rem] border border-slate-200 bg-[#f4f8fb] p-8">
            <SectionKicker>{language === "en" ? "Compliance-aware trust layer" : "Compliance-aware trust layer"}</SectionKicker>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">{t.complianceTitle}</h2>
            <p className="mt-5 leading-8 text-slate-600">{t.complianceText}</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {["Receipt ID", "Merchant ID", "User ID", "Wallet freeze readiness", "AML threshold", "Audit log"].map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700">{item}</span>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-[#07172c] p-8 text-white">
            <SectionKicker>{t.futureTitle}</SectionKicker>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em]">
              {language === "en" ? "From spare coins to future finance." : "Από τα ψιλά σε μελλοντική οικονομική αξία."}
            </h2>
            <p className="mt-5 leading-8 text-slate-300">{t.futureText}</p>
            <div className="mt-6 grid gap-3">
              {["Auto-save rules", "Wallet milestones", "Guided future investments", "Bank-connected roadmap"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 text-sm font-bold text-slate-200">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#061326] px-4 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.26em] text-[#f0cc72]">
              Future banking visual
            </p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              From spare coins to future financial habits
            </h2>
          </div>
          <FutureHabitsVisual />
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-4 py-24 text-[#061326]">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-[#061326] p-8 text-white shadow-2xl shadow-slate-900/25 lg:grid-cols-[1fr_0.7fr] lg:p-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.26em] text-[#f0cc72]">
              {language === "en" ? "Controlled pilot" : "Ελεγχόμενο pilot"}
            </p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              {t.finalTitle}
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-slate-300">{t.finalText}</p>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <Link href="/customer-demo" className="rounded-full bg-[#f0cc72] px-6 py-4 text-center text-sm font-black text-[#061326]">
              Test the MVP flow
            </Link>
            <Link href="/merchant-demo" className="rounded-full border border-white/15 px-6 py-4 text-center text-sm font-black text-white">
              Open the merchant console
            </Link>
            <Link href="/admin-demo" className="rounded-full border border-white/15 px-6 py-4 text-center text-sm font-black text-white">
              Review compliance controls
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#061326] px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>Digital Coin Bank - MVP concept</p>
          <p>Cash-to-digital coin change infrastructure</p>
        </div>
      </footer>
    </main>
  );
}
