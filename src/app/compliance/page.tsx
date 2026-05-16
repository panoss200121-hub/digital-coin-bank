"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const content = {
  en: {
    subtitle: "Compliance-aware architecture",
    navItems: ["Flow", "Merchants", "Compliance", "Pilot"],
    badge: "Not legal approval",
    label: "Pilot control layer",
    title: "Compliance-aware infrastructure for digital coin change",
    intro:
      "Digital Coin Bank is an MVP concept, not a live regulated banking product yet. Full legal, regulatory, tax, and partner review would be required before launch.",
    warnings: [
      "Not licensed or approved as a banking product.",
      "Bank, EMI, or payment-provider partnership may be required.",
      "Investment features require separate investment compliance.",
      "No investment advice or real money movement is active in this prototype.",
    ],
    pillarsTitle: "Designed for traceability",
    pillars: [
      ["KYC readiness", "Future customer identity checks can be attached to wallet records."],
      ["AML threshold logic", "AML risk flags can detect unusual change values, duplicate receipts, and suspicious patterns."],
      ["Receipt ID requirement", "Every wallet credit should reference the original purchase receipt."],
      ["Merchant traceability", "Merchant ID and operator reference help identify who initiated the transfer."],
      ["Wallet freeze capability", "Future admin panel logic can pause a wallet or transaction under review."],
      ["Audit logs", "Every action should leave a timestamped audit trail for pilot review."],
      ["AADE / tax traceability", "Receipt and merchant references support future tax traceability logic."],
      ["Investment separation", "Savings and investment features must be governed separately before launch."],
    ],
    architectureTitle: "Minimum trace fields",
    trace: ["Receipt ID", "Merchant ID", "Operator ID", "User ID / Wallet ID", "Timestamp", "Transaction reference", "Change amount", "Review status"],
    amlTitle: "AML controls",
    aml: [
      "Maximum change threshold",
      "Suspicious pattern detection",
      "Duplicate receipt detection",
      "Velocity monitoring",
      "Wallet freeze capability",
      "Admin review simulation",
    ],
    taxTitle: "AADE / tax traceability",
    tax: [
      "Normal receipt still issued for the purchase",
      "Change transfer is separately recorded",
      "No hidden sale revenue",
      "Audit trail exists for pilot review",
    ],
    investmentTitle: "Investment compliance",
    investmentText:
      "Future auto-save, auto-invest, ETF, bond, or safe-yield features require separate regulatory review. The MVP provides no investment advice and executes no real investments.",
    ctaTitle: "Compliance-aware does not mean approved.",
    ctaText:
      "The purpose of the MVP is to make traceability visible before production rails, providers, legal approvals, or regulated investment features are introduced.",
    ctaButton: "Open pilot plan",
  },
  el: {
    subtitle: "Compliance-aware αρχιτεκτονική",
    navItems: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    badge: "Όχι νομική έγκριση",
    label: "Pilot control layer",
    title: "Compliance-aware υποδομή για ψηφιακά ρέστα",
    intro:
      "Το Digital Coin Bank είναι MVP concept, όχι live ρυθμιζόμενο τραπεζικό προϊόν. Πριν από λανσάρισμα θα απαιτηθεί πλήρης νομικός, ρυθμιστικός, φορολογικός και συνεργατικός έλεγχος.",
    warnings: [
      "Δεν είναι αδειοδοτημένο ή εγκεκριμένο τραπεζικό προϊόν.",
      "Μπορεί να απαιτηθεί συνεργασία με τράπεζα, EMI ή payment provider.",
      "Οι επενδυτικές λειτουργίες απαιτούν ξεχωριστή επενδυτική συμμόρφωση.",
      "Δεν υπάρχει πραγματική κίνηση χρημάτων ή investment advice στο prototype.",
    ],
    pillarsTitle: "Σχεδιασμένο για traceability",
    pillars: [
      ["KYC readiness", "Μελλοντικοί έλεγχοι ταυτότητας μπορούν να συνδεθούν με wallet records."],
      ["AML threshold logic", "AML risk flags μπορούν να εντοπίζουν ασυνήθιστα ποσά, διπλές αποδείξεις και ύποπτα μοτίβα."],
      ["Receipt ID requirement", "Κάθε wallet credit πρέπει να συνδέεται με την αρχική απόδειξη."],
      ["Merchant traceability", "Merchant ID και operator reference δείχνουν ποιος ξεκίνησε τη μεταφορά."],
      ["Wallet freeze capability", "Μελλοντικό admin panel μπορεί να παγώνει wallet ή συναλλαγή υπό review."],
      ["Audit logs", "Κάθε ενέργεια πρέπει να αφήνει timestamped audit trail για pilot review."],
      ["AADE / tax traceability", "Receipt και merchant references υποστηρίζουν μελλοντική φορολογική ιχνηλασιμότητα."],
      ["Investment separation", "Savings και investment features πρέπει να αξιολογούνται ξεχωριστά πριν το launch."],
    ],
    architectureTitle: "Ελάχιστα trace fields",
    trace: ["Receipt ID", "Merchant ID", "Operator ID", "User ID / Wallet ID", "Timestamp", "Transaction reference", "Ποσό ρέστων", "Review status"],
    amlTitle: "AML controls",
    aml: [
      "Maximum change threshold",
      "Suspicious pattern detection",
      "Duplicate receipt detection",
      "Velocity monitoring",
      "Wallet freeze capability",
      "Admin review simulation",
    ],
    taxTitle: "AADE / tax traceability",
    tax: [
      "Η κανονική απόδειξη εκδίδεται για την αγορά",
      "Η μεταφορά ρέστων καταγράφεται ξεχωριστά",
      "Δεν δημιουργείται κρυφό έσοδο πώλησης",
      "Υπάρχει audit trail για pilot review",
    ],
    investmentTitle: "Επενδυτική συμμόρφωση",
    investmentText:
      "Μελλοντικές λειτουργίες auto-save, auto-invest, ETFs, bonds ή safe-yield προϊόντα απαιτούν ξεχωριστή ρυθμιστική αξιολόγηση. Το MVP δεν παρέχει επενδυτική συμβουλή και δεν εκτελεί πραγματικές επενδύσεις.",
    ctaTitle: "Compliance-aware δεν σημαίνει εγκεκριμένο.",
    ctaText:
      "Σκοπός του MVP είναι να κάνει το traceability ορατό πριν προστεθούν production rails, providers, νομικές εγκρίσεις ή ρυθμιζόμενες επενδυτικές λειτουργίες.",
    ctaButton: "Άνοιγμα pilot plan",
  },
} as const;

export default function CompliancePage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(216,189,122,0.15),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(155,220,255,0.14),transparent_28%),linear-gradient(135deg,#071a33,#041226_60%,#020815)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/7 px-5 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
            <Link className="flex items-center gap-3" href="/">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c7a65a] text-sm font-bold text-[#041226]">DCB</div>
              <div>
                <p className="text-sm font-semibold">Digital Coin Bank</p>
                <p className="hidden text-xs text-[#a9c7df] sm:block">{copy.subtitle}</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-[#c7d9ea] xl:flex">
              {copy.navItems.map((item, index) => (
                <a className="hover:text-white" href={navTargets[index]} key={item}>{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <div className="grid grid-cols-2 rounded-full border border-white/10 bg-[#071c35] p-1">
                {(["en", "el"] as const).map((option) => (
                  <button className={`rounded-full px-4 py-2 text-xs font-semibold ${language === option ? "bg-[#d8bd7a] text-[#041226]" : "text-[#b7c8da]"}`} key={option} onClick={() => setLanguage(option)} type="button">
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
              <span className="hidden rounded-full border border-[#d8bd7a]/40 px-4 py-2 text-sm font-semibold text-[#f4ddb0] lg:block">{copy.badge}</span>
            </div>
          </header>

          <section className="py-20">
            <p className="inline-flex rounded-full border border-[#d8bd7a]/30 bg-[#d8bd7a]/10 px-4 py-2 text-sm font-medium text-[#f4ddb0]">{copy.label}</p>
            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-tight sm:text-6xl">{copy.title}</h1>
            <p className="mt-6 max-w-4xl text-lg leading-8 text-[#c9d8e8]">{copy.intro}</p>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {copy.warnings.map((item) => (
                <div className="rounded-3xl border border-white/10 bg-white/8 p-5 text-[#c9d8e8]" key={item}>{item}</div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#041226] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          <section>
            <h2 className="text-4xl font-semibold">{copy.pillarsTitle}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {copy.pillars.map(([title, text]) => (
                <article className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm" key={title}>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#526a80]">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <h2 className="text-4xl font-semibold">{copy.architectureTitle}</h2>
              <p className="mt-5 leading-8 text-[#c9d8e8]">
                Designed for pilot control layer, future regulated implementation, AML risk flags and audit trail visibility.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {copy.trace.map((item) => (
                <div className="rounded-2xl border border-[#dce7f0] bg-white p-5 font-medium text-[#29465f] shadow-sm" key={item}>{item}</div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
              <h2 className="text-4xl font-semibold">{copy.amlTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.aml.map((item) => (
                  <div
                    className="rounded-2xl bg-[#f5f9fc] p-4 text-[#29465f]"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-[#dfe6ee] p-8">
              <h2 className="text-4xl font-semibold">{copy.taxTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.tax.map((item) => (
                  <div
                    className="rounded-2xl bg-white p-4 text-[#29465f] shadow-sm"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-[#d8bd7a]/40 bg-[#fff8e8] p-8">
            <h2 className="text-4xl font-semibold text-[#5b461b]">
              {copy.investmentTitle}
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-[#6b5b38]">
              {copy.investmentText}
            </p>
          </section>

          <section className="rounded-[2rem] bg-[#dfe6ee] p-8">
            <h2 className="text-4xl font-semibold">{copy.ctaTitle}</h2>
            <p className="mt-4 max-w-4xl leading-8 text-[#3e5368]">{copy.ctaText}</p>
            <a className="mt-8 inline-flex rounded-full bg-[#041226] px-6 py-3 text-sm font-semibold text-white" href="/pilot">{copy.ctaButton}</a>
          </section>
        </div>
      </section>
    </main>
  );
}
