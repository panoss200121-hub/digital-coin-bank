"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const content = {
  en: {
    subtitle: "Full coin-change flow",
    navItems: ["Flow", "Merchants", "Compliance", "Pilot"],
    badge: "How it works",
    heroLabel: "From cash purchase to wallet ledger",
    title: "How Digital Coin Bank Works",
    intro:
      "The customer pays with cash first. The merchant calculates the coin change owed, then sends only that coin-change amount digitally to the customer's Coin Bank wallet.",
    boundary:
      "This is not Apple Pay, not a card payment flow, and not a live regulated banking product yet. It is a compliance-aware MVP concept for pilot controls and future regulated implementation.",
    methodsTitle: "Three transfer methods",
    methods: [
      ["POS integration", "Future POS flow where the cashier can prepare the coin-change transfer automatically after a cash sale."],
      ["QR / wallet code", "The customer shows a wallet code and the merchant routes the change to the correct wallet."],
      ["Merchant manual entry", "Best for MVP: enter customer identifier, receipt ID, merchant ID, and coin-change amount."],
    ],
    timelineTitle: "Step-by-step process",
    steps: [
      "Customer pays with cash.",
      "Merchant calculates the change.",
      'Customer requests: "Send it to my Coin Bank."',
      "Merchant uses POS, QR, or manual entry.",
      "Wallet receives the coin change.",
      "Ledger entry is created for receipt, merchant, user, timestamp, and amount.",
      "Customer can save now or use future investment features later.",
    ],
    transactionTitle: "Simulated transaction",
    transactionLabels: {
      purchase: "Purchase total",
      paid: "Cash paid",
      change: "Coin change",
      wallet: "Wallet credit",
      status: "Ledger created",
    },
    traceTitle: "Traceability fields",
    traceItems: ["Receipt ID R-2048", "Merchant ID M-1182", "User ID U-3921", "Timestamp 14:32", "Wallet ledger WL-8841"],
    blockedTitle: "Blocked suspicious scenario",
    blockedText:
      "If someone tries to turn a large fake change amount into wallet balance, the system should block it. For example, EUR 48.00 of claimed change from a EUR 2.00 cash sale violates change-only logic and should trigger admin review.",
    complianceTitle: "Compliance-aware, not overclaimed",
    complianceText:
      "The MVP models audit trail, AML risk flags, pilot controls, and future regulated implementation needs. It does not claim legal approval or production banking status.",
    cta: "Review merchant use case",
  },
  el: {
    subtitle: "Πλήρης ροή ψηφιακών ρέστων",
    navItems: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    badge: "Πώς λειτουργεί",
    heroLabel: "Από αγορά με μετρητά σε wallet ledger",
    title: "Πώς λειτουργεί το Digital Coin Bank",
    intro:
      "Ο πελάτης πληρώνει πρώτα με μετρητά. Ο έμπορος υπολογίζει τα ψιλά που οφείλονται και στέλνει ψηφιακά μόνο αυτό το ποσό στο Coin Bank wallet του πελάτη.",
    boundary:
      "Δεν είναι Apple Pay, δεν είναι πληρωμή με κάρτα και δεν είναι ακόμα live ρυθμιζόμενο τραπεζικό προϊόν. Είναι compliance-aware MVP concept για pilot controls και μελλοντική ρυθμιζόμενη υλοποίηση.",
    methodsTitle: "Τρεις τρόποι μεταφοράς",
    methods: [
      ["POS integration", "Μελλοντική ροή POS όπου ο ταμίας μπορεί να προετοιμάζει αυτόματα τη μεταφορά ρέστων μετά την αγορά με μετρητά."],
      ["QR / wallet code", "Ο πελάτης δείχνει wallet code και ο έμπορος δρομολογεί τα ρέστα στο σωστό wallet."],
      ["Merchant manual entry", "Ιδανικό για MVP: εισαγωγή customer identifier, receipt ID, merchant ID και ποσού ρέστων."],
    ],
    timelineTitle: "Βήμα προς βήμα",
    steps: [
      "Ο πελάτης πληρώνει με μετρητά.",
      "Ο έμπορος υπολογίζει τα ρέστα.",
      "Ο πελάτης ζητά: «Στείλτε τα στο Coin Bank μου».",
      "Ο έμπορος χρησιμοποιεί POS, QR ή manual entry.",
      "Το wallet λαμβάνει τα ψηφιακά ρέστα.",
      "Δημιουργείται ledger entry για απόδειξη, έμπορο, χρήστη, timestamp και ποσό.",
      "Ο πελάτης μπορεί να αποταμιεύσει τώρα ή να χρησιμοποιήσει μελλοντικές επενδυτικές λειτουργίες αργότερα.",
    ],
    transactionTitle: "Simulated συναλλαγή",
    transactionLabels: {
      purchase: "Σύνολο αγοράς",
      paid: "Μετρητά",
      change: "Ρέστα",
      wallet: "Wallet credit",
      status: "Ledger created",
    },
    traceTitle: "Πεδία traceability",
    traceItems: ["Receipt ID R-2048", "Merchant ID M-1182", "User ID U-3921", "Timestamp 14:32", "Wallet ledger WL-8841"],
    blockedTitle: "Μπλοκαρισμένο ύποπτο σενάριο",
    blockedText:
      "Αν κάποιος προσπαθήσει να μετατρέψει ψεύτικο μεγάλο ποσό ρέστων σε wallet balance, το σύστημα πρέπει να το μπλοκάρει. Για παράδειγμα, EUR 48.00 υποτιθέμενα ρέστα από αγορά EUR 2.00 παραβιάζουν τη change-only λογική και πρέπει να πάνε σε admin review.",
    complianceTitle: "Compliance-aware, χωρίς υπερβολικούς ισχυρισμούς",
    complianceText:
      "Το MVP μοντελοποιεί audit trail, AML risk flags, pilot controls και ανάγκες μελλοντικής ρυθμιζόμενης υλοποίησης. Δεν ισχυρίζεται νομική έγκριση ή production banking status.",
    cta: "Δείτε τη merchant χρήση",
  },
} as const;

export default function HowItWorksPage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_18%,rgba(216,189,122,0.17),transparent_28%),radial-gradient(circle_at_75%_10%,rgba(155,220,255,0.16),transparent_28%),linear-gradient(135deg,#071a33,#041226_60%,#020815)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/7 px-5 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
            <Link className="flex items-center gap-3" href="/">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d8bd7a]/60 bg-[#c7a65a] text-sm font-bold text-[#041226]">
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
            <div className="flex items-center justify-between gap-3">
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

          <section className="grid items-center gap-10 py-20 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <p className="inline-flex rounded-full border border-[#d8bd7a]/30 bg-[#d8bd7a]/10 px-4 py-2 text-sm font-medium text-[#f4ddb0]">
                {copy.heroLabel}
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#c9d8e8]">
                {copy.intro}
              </p>
              <p className="mt-5 rounded-3xl border border-white/10 bg-white/8 p-5 leading-7 text-[#c9d8e8]">
                {copy.boundary}
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-4">
              <div className="rounded-[1.5rem] bg-[#f7fbff] p-5 text-[#041226]">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  {copy.transactionTitle}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-[#617890]">{copy.transactionLabels.purchase}</p>
                    <p className="mt-2 text-2xl font-semibold">EUR 9.42</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <p className="text-sm text-[#617890]">{copy.transactionLabels.paid}</p>
                    <p className="mt-2 text-2xl font-semibold">EUR 10.00</p>
                  </div>
                </div>
                <div className="mt-3 rounded-2xl border border-[#d8bd7a]/50 bg-[#fff8e8] p-4">
                  <p className="text-sm font-semibold text-[#86672a]">{copy.transactionLabels.change}</p>
                  <p className="mt-2 text-3xl font-semibold">EUR 0.58</p>
                </div>
                <div className="mt-3 rounded-2xl bg-[#041226] p-4 text-white">
                  <p className="text-sm text-[#9bb5cc]">{copy.transactionLabels.wallet}</p>
                  <p className="mt-2 text-3xl font-semibold text-[#d8bd7a]">+EUR 0.58</p>
                  <p className="mt-3 text-sm text-[#c9d8e8]">{copy.transactionLabels.status}</p>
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

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <h2 className="text-4xl font-semibold">{copy.timelineTitle}</h2>
            <div className="mt-8 grid gap-3">
              {copy.steps.map((step, index) => (
                <div className="flex gap-4 rounded-2xl bg-[#f5f9fc] p-4" key={step}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#041226] text-sm font-semibold text-white">
                    {index + 1}
                  </div>
                  <p className="self-center font-medium leading-6 text-[#29465f]">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8bd7a]">
                {copy.traceTitle}
              </p>
              <div className="mt-6 grid gap-3">
                {copy.traceItems.map((item) => (
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 text-[#c9d8e8]" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-[#d8bd7a]/40 bg-[#fff8e8] p-8">
              <h2 className="text-3xl font-semibold text-[#5b461b]">{copy.blockedTitle}</h2>
              <p className="mt-5 leading-8 text-[#6b5b38]">{copy.blockedText}</p>
              <div className="mt-6 rounded-2xl bg-white p-4 font-semibold text-[#8b2f2f]">
                EUR 48.00 change request blocked for review
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] bg-[#dfe6ee] p-8">
            <h2 className="text-3xl font-semibold">{copy.complianceTitle}</h2>
            <p className="mt-4 leading-8 text-[#3e5368]">{copy.complianceText}</p>
            <a className="mt-8 inline-flex rounded-full bg-[#041226] px-6 py-3 text-sm font-semibold text-white" href="/merchants">
              {copy.cta}
            </a>
          </section>
        </div>
      </section>
    </main>
  );
}
