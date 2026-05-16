"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const content = {
  en: {
    subtitle: "Controlled pilot plan",
    navItems: ["Flow", "Merchants", "Compliance", "Pilot"],
    badge: "Pilot-ready",
    label: "Front-end demo platform",
    title: "Pilot-ready cash-to-digital coin infrastructure",
    intro:
      "Digital Coin Bank can be tested with selected merchants, simulated wallet balances, receipt-backed ledger entries, and compliance review flows before any real financial integrations.",
    stagesTitle: "Pilot stages",
    stages: [
      "Selected merchants",
      "Simulated POS / manual transfer flow",
      "Customer wallet demo",
      "Receipt and ledger tracking",
      "AML threshold monitoring",
      "Admin review simulation",
      "Feedback and validation",
      "Future bank / EMI integration",
    ],
    audiencesTitle: "Pilot audiences",
    audiences: ["Bakeries", "Cafés", "Pharmacies", "Mini markets", "Supermarket chains", "Banks / fintech partners"],
    rolesTitle: "Demo roles",
    roles: [
      ["Customer", "Views wallet balance, receipt-backed ledger entries, savings and future investment preview."],
      ["Merchant", "Submits coin-change transfer with receipt ID, merchant ID, timestamp and wallet reference."],
      ["Admin / Compliance", "Reviews AML flags, duplicate receipt alerts, threshold breaches and audit trail."],
    ],
    simulatedTitle: "What is simulated",
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notRealTitle: "What is not real yet",
    notReal: ["No real money movement", "No actual bank account connection", "No real KYC provider", "No real investment execution", "No production payment rails"],
    ctaTitle: "Validate the model before regulated integrations.",
    ctaText:
      "The pilot should prove that customers understand the digital piggy bank, merchants can operate the change flow, and compliance teams can review traceable events.",
    ctaButton: "Review compliance requirements",
  },
  el: {
    subtitle: "Ελεγχόμενο pilot plan",
    navItems: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    badge: "Pilot-ready",
    label: "Front-end demo platform",
    title: "Pilot-ready υποδομή για cash-to-digital ρέστα",
    intro:
      "Το Digital Coin Bank μπορεί να δοκιμαστεί με επιλεγμένους εμπόρους, simulated wallet balances, receipt-backed ledger entries και compliance review flows πριν από οποιαδήποτε πραγματική χρηματοοικονομική διασύνδεση.",
    stagesTitle: "Στάδια pilot",
    stages: [
      "Επιλεγμένοι έμποροι",
      "Simulated POS / manual transfer flow",
      "Customer wallet demo",
      "Receipt και ledger tracking",
      "AML threshold monitoring",
      "Admin review simulation",
      "Feedback και validation",
      "Μελλοντική bank / EMI integration",
    ],
    audiencesTitle: "Pilot audiences",
    audiences: ["Φούρνοι", "Καφέ", "Φαρμακεία", "Mini markets", "Αλυσίδες supermarket", "Τράπεζες / fintech partners"],
    rolesTitle: "Demo roles",
    roles: [
      ["Customer", "Βλέπει wallet balance, receipt-backed ledger entries, savings και future investment preview."],
      ["Merchant", "Υποβάλλει coin-change transfer με receipt ID, merchant ID, timestamp και wallet reference."],
      ["Admin / Compliance", "Ελέγχει AML flags, duplicate receipt alerts, threshold breaches και audit trail."],
    ],
    simulatedTitle: "Τι είναι simulated",
    simulated: ["Wallet balance", "Transaction ledger", "Merchant transfer", "Investment preview", "Compliance alerts"],
    notRealTitle: "Τι δεν είναι πραγματικό ακόμα",
    notReal: ["Δεν υπάρχει πραγματική κίνηση χρημάτων", "Δεν υπάρχει σύνδεση με τραπεζικό λογαριασμό", "Δεν υπάρχει πραγματικός KYC provider", "Δεν υπάρχει πραγματική εκτέλεση επενδύσεων", "Δεν υπάρχουν production payment rails"],
    ctaTitle: "Επικυρώστε το μοντέλο πριν από ρυθμιζόμενες διασυνδέσεις.",
    ctaText:
      "Το pilot πρέπει να αποδείξει ότι οι πελάτες κατανοούν τον ψηφιακό κουμπαρά, οι έμποροι μπορούν να εκτελέσουν τη ροή ρέστων και οι compliance teams μπορούν να αξιολογήσουν ανιχνεύσιμα γεγονότα.",
    ctaButton: "Δείτε τις compliance απαιτήσεις",
  },
} as const;

export default function PilotPage() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(216,189,122,0.17),transparent_28%),radial-gradient(circle_at_80%_12%,rgba(155,220,255,0.15),transparent_28%),linear-gradient(135deg,#071a33,#041226_60%,#020815)]" />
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
          </section>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#041226] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          <section>
            <h2 className="text-4xl font-semibold">{copy.stagesTitle}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              {copy.stages.map((stage, index) => (
                <article className="rounded-3xl border border-[#dce7f0] bg-white p-5 shadow-sm" key={stage}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#041226] text-sm font-semibold text-white">{index + 1}</div>
                  <p className="mt-4 font-medium leading-6 text-[#29465f]">{stage}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <h2 className="text-4xl font-semibold">{copy.audiencesTitle}</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {copy.audiences.map((item) => (
                  <div className="rounded-2xl border border-white/10 bg-white/8 p-4 text-[#c9d8e8]" key={item}>{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
              <h2 className="text-4xl font-semibold">{copy.rolesTitle}</h2>
              <div className="mt-6 grid gap-4">
                {copy.roles.map(([title, text]) => (
                  <div className="rounded-2xl bg-[#f5f9fc] p-5" key={title}>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 leading-7 text-[#526a80]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-[#dfe6ee] p-8">
              <h2 className="text-4xl font-semibold">{copy.simulatedTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.simulated.map((item) => (
                  <div className="rounded-2xl bg-white p-4 text-[#29465f] shadow-sm" key={item}>{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-[#d8bd7a]/40 bg-[#fff8e8] p-8">
              <h2 className="text-4xl font-semibold text-[#5b461b]">{copy.notRealTitle}</h2>
              <div className="mt-6 grid gap-3">
                {copy.notReal.map((item) => (
                  <div className="rounded-2xl bg-white p-4 text-[#6b5b38] shadow-sm" key={item}>{item}</div>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] bg-[#041226] p-8 text-white">
            <h2 className="text-4xl font-semibold">{copy.ctaTitle}</h2>
            <p className="mt-4 max-w-4xl leading-8 text-[#c9d8e8]">{copy.ctaText}</p>
            <a className="mt-8 inline-flex rounded-full bg-[#d8bd7a] px-6 py-3 text-sm font-semibold text-[#041226]" href="/compliance">{copy.ctaButton}</a>
          </section>
        </div>
      </section>
    </main>
  );
}
