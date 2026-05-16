"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const content = {
  en: {
    subtitle: "Merchant coin-change console",
    navItems: ["Flow", "Merchants", "Compliance", "Pilot"],
    badge: "Merchant page",
    label: "For cafés, bakeries, pharmacies, shops and chains",
    title: "Accept cash as usual. Digitize only the coin-change moment.",
    intro:
      "Digital Coin Bank helps merchants reduce coin handling while offering customers a modern wallet experience after a normal cash purchase.",
    primary: "Explore pilot plan",
    secondary: "Review controls",
    preview: {
      title: "Merchant console preview",
      sale: "Cash sale",
      paid: "Cash paid",
      change: "Coin change",
      customer: "Customer wallet code",
      action: "Send to Coin Bank wallet",
      record: "Receipt ID, merchant ID, timestamp and ledger trace recorded",
    },
    methodsTitle: "Three transfer methods",
    methods: [
      ["POS integration", "Future path for larger chains that want change calculation and transfer preparation inside POS."],
      ["QR / wallet code", "Customer shows a wallet code and the merchant sends only the change amount."],
      ["Manual entry", "Best for MVP. Merchant enters receipt ID, wallet identifier, and coin-change amount."],
    ],
    benefitsTitle: "Merchant benefits",
    benefits: [
      "Reduce physical coin handling at the counter.",
      "Keep accepting cash without forcing cards or app payments.",
      "Offer a premium post-purchase experience.",
      "Attach every transfer to receipt ID, merchant ID and timestamp.",
      "Prepare for scalable POS integration later.",
    ],
    controlsTitle: "Operational controls",
    controls: [
      "Maximum change amount per transaction",
      "Required receipt ID",
      "Merchant ID and operator traceability",
      "Duplicate receipt checks",
      "AML threshold monitoring",
      "Audit trail for every wallet credit",
    ],
    pilotTitle: "Pilot suitability",
    pilotText:
      "A controlled pilot can start with bakeries, cafés, pharmacies, mini markets, or selected retail chains. Manual or QR flow is enough to validate customer demand before real integrations.",
    ctaTitle: "Ready for a controlled merchant pilot.",
    ctaText:
      "Test the cash-to-digital coin-change flow with selected stores, simulated wallet balances, strict limits and compliance-aware review.",
    ctaButton: "Open pilot page",
  },
  el: {
    subtitle: "Merchant console για ψηφιακά ρέστα",
    navItems: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    badge: "Σελίδα εμπόρων",
    label: "Για καφέ, φούρνους, φαρμακεία, καταστήματα και αλυσίδες",
    title: "Δέχεστε μετρητά κανονικά. Ψηφιοποιείτε μόνο τη στιγμή των ρέστων.",
    intro:
      "Το Digital Coin Bank βοηθά τους εμπόρους να μειώσουν τη διαχείριση κερμάτων και να προσφέρουν σύγχρονη wallet εμπειρία μετά από μια κανονική αγορά με μετρητά.",
    primary: "Δείτε το pilot plan",
    secondary: "Δείτε τους ελέγχους",
    preview: {
      title: "Προεπισκόπηση merchant console",
      sale: "Αγορά με μετρητά",
      paid: "Μετρητά",
      change: "Ρέστα",
      customer: "Customer wallet code",
      action: "Αποστολή στο Coin Bank wallet",
      record: "Receipt ID, merchant ID, timestamp και ledger trace καταγράφονται",
    },
    methodsTitle: "Τρεις τρόποι μεταφοράς",
    methods: [
      ["POS integration", "Μελλοντική διαδρομή για μεγαλύτερες αλυσίδες που θέλουν υπολογισμό ρέστων και προετοιμασία μεταφοράς μέσα στο POS."],
      ["QR / wallet code", "Ο πελάτης δείχνει wallet code και ο έμπορος στέλνει μόνο το ποσό των ρέστων."],
      ["Manual entry", "Ιδανικό για MVP. Ο έμπορος εισάγει receipt ID, wallet identifier και ποσό ρέστων."],
    ],
    benefitsTitle: "Οφέλη για εμπόρους",
    benefits: [
      "Λιγότερη διαχείριση φυσικών κερμάτων στο ταμείο.",
      "Συνέχιση αποδοχής μετρητών χωρίς υποχρεωτική κάρτα ή app payment.",
      "Πιο premium εμπειρία μετά την αγορά.",
      "Κάθε μεταφορά συνδέεται με receipt ID, merchant ID και timestamp.",
      "Προετοιμασία για scalable POS integration αργότερα.",
    ],
    controlsTitle: "Λειτουργικοί έλεγχοι",
    controls: [
      "Μέγιστο ποσό ρέστων ανά συναλλαγή",
      "Υποχρεωτικό receipt ID",
      "Merchant ID και operator traceability",
      "Έλεγχος διπλής χρήσης απόδειξης",
      "AML threshold monitoring",
      "Audit trail για κάθε wallet credit",
    ],
    pilotTitle: "Καταλληλότητα για pilot",
    pilotText:
      "Ένα ελεγχόμενο pilot μπορεί να ξεκινήσει με φούρνους, καφέ, φαρμακεία, mini markets ή επιλεγμένες αλυσίδες. Manual ή QR flow αρκεί για να αξιολογηθεί η ζήτηση πριν από πραγματικές διασυνδέσεις.",
    ctaTitle: "Έτοιμο για ελεγχόμενο merchant pilot.",
    ctaText:
      "Δοκιμάστε τη ροή cash-to-digital coin-change με επιλεγμένα καταστήματα, simulated wallet balances, αυστηρά όρια και compliance-aware review.",
    ctaButton: "Άνοιγμα pilot page",
  },
} as const;

export default function MerchantsPage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(216,189,122,0.17),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(155,220,255,0.15),transparent_28%),linear-gradient(135deg,#071a33,#041226_60%,#020815)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/7 px-5 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
            <Link className="flex items-center gap-3" href="/">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c7a65a] text-sm font-bold text-[#041226]">
                DCB
              </div>
              <div>
                <p className="text-sm font-semibold">Digital Coin Bank</p>
                <p className="hidden text-xs text-[#a9c7df] sm:block">{copy.subtitle}</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-[#c7d9ea] xl:flex">
              {copy.navItems.map((item, index) => (
                <a className="hover:text-white" href={navTargets[index]} key={item}>
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <div className="grid grid-cols-2 rounded-full border border-white/10 bg-[#071c35] p-1">
                {(["en", "el"] as const).map((option) => (
                  <button
                    className={`rounded-full px-4 py-2 text-xs font-semibold ${
                      language === option ? "bg-[#d8bd7a] text-[#041226]" : "text-[#b7c8da]"
                    }`}
                    key={option}
                    onClick={() => setLanguage(option)}
                    type="button"
                  >
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
              <span className="hidden rounded-full border border-[#d8bd7a]/40 px-4 py-2 text-sm font-semibold text-[#f4ddb0] lg:block">
                {copy.badge}
              </span>
            </div>
          </header>

          <section className="grid items-center gap-12 py-20 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <p className="inline-flex rounded-full border border-[#d8bd7a]/30 bg-[#d8bd7a]/10 px-4 py-2 text-sm font-medium text-[#f4ddb0]">
                {copy.label}
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#c9d8e8]">
                {copy.intro}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a className="rounded-full bg-[#d8bd7a] px-6 py-3 text-center text-sm font-semibold text-[#041226]" href="/pilot">
                  {copy.primary}
                </a>
                <a className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white" href="#controls">
                  {copy.secondary}
                </a>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4">
              <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#041226]">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  {copy.preview.title}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-[#617890]">{copy.preview.sale}</p>
                    <p className="mt-2 text-2xl font-semibold">EUR 9.42</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-[#617890]">{copy.preview.paid}</p>
                    <p className="mt-2 text-2xl font-semibold">EUR 10.00</p>
                  </div>
                </div>
                <div className="mt-3 rounded-2xl border border-[#d8bd7a]/50 bg-[#fff8e8] p-4">
                  <p className="text-sm font-semibold text-[#86672a]">{copy.preview.change}</p>
                  <p className="mt-2 text-3xl font-semibold">EUR 0.58</p>
                  <p className="mt-3 text-sm text-[#6b5b38]">{copy.preview.customer}</p>
                </div>
                <div className="mt-3 rounded-2xl bg-[#041226] p-4 text-white">
                  <p className="text-sm text-[#9bb5cc]">{copy.preview.action}</p>
                  <p className="mt-2 text-3xl font-semibold text-[#d8bd7a]">+EUR 0.58</p>
                  <p className="mt-3 text-sm text-[#c9d8e8]">{copy.preview.record}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#041226] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          <section>
            <h2 className="text-4xl font-semibold">{copy.methodsTitle}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {copy.methods.map(([title, text]) => (
                <article className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm" key={title}>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-4 leading-7 text-[#526a80]">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="controls" className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <h2 className="text-4xl font-semibold">{copy.benefitsTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.benefits.map((item) => (
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 text-[#c9d8e8]" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-[#dfe6ee] p-8">
              <h2 className="text-4xl font-semibold">{copy.controlsTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.controls.map((item) => (
                  <div className="rounded-2xl bg-white p-4 text-[#29465f] shadow-sm" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <h2 className="text-4xl font-semibold">{copy.pilotTitle}</h2>
            <p className="mt-4 max-w-4xl leading-8 text-[#526a80]">{copy.pilotText}</p>
          </section>

          <section className="rounded-[2rem] bg-[#041226] p-8 text-white">
            <h2 className="text-4xl font-semibold">{copy.ctaTitle}</h2>
            <p className="mt-4 max-w-4xl leading-8 text-[#c9d8e8]">{copy.ctaText}</p>
            <a className="mt-8 inline-flex rounded-full bg-[#d8bd7a] px-6 py-3 text-sm font-semibold text-[#041226]" href="/pilot">
              {copy.ctaButton}
            </a>
          </section>
        </div>
      </section>
    </main>
  );
}
