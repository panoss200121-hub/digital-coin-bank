"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "/merchants", "/compliance", "/pilot"];

const content = {
  en: {
    navTagline: "Coin change infrastructure",
    navItems: ["Flow", "Merchants", "Compliance", "Pilot"],
    navBadge: "MVP concept",
    eyebrow: "Cash-to-digital bridge for spare coins",
    headline: "Keep paying cash. Send the coin change to a wallet.",
    subheadline:
      "Digital Coin Bank upgrades only the coin-change moment. The customer pays with cash, the merchant calculates the coin change owed, and the spare coins are sent digitally to the customer's Coin Bank wallet.",
    notes: [
      ["Not Apple Pay", "The MVP does not replace the cash payment."],
      ["Not a card payment", "Coin Bank starts after checkout, when change is owed."],
      ["Digital piggy bank", "Small change becomes an organized wallet ledger."],
      ["Compliance-aware MVP", "A prototype for traceable pilot controls, not a live regulated banking product yet."],
    ],
    primaryButton: "See the coin flow",
    secondaryButton: "View pilot model",
    visual: {
      title: "Merchant checkout",
      cash: "Cash paid",
      total: "Purchase total",
      change: "Coin change owed",
      action: "Send spare coins digitally",
      wallet: "Coin Bank wallet",
      ledger: "Ledger credit",
      receipt: "Receipt R-2048",
      merchant: "Merchant M-1182",
      user: "User U-3921",
      timestamp: "Timestamp 14:32",
      aml: "AML threshold OK",
    },
    flowEyebrow: "Cash-to-digital coin flow",
    flowTitle: "The product does not fight cash. It upgrades the change.",
    flowItems: [
      ["Cash payment", "The customer still pays normally with physical cash."],
      ["Coin change", "The merchant calculates the spare coins owed."],
      ["Digital transfer", "Only the coin change is sent to Coin Bank."],
      ["Wallet ledger", "The customer receives a traceable wallet credit."],
    ],
    piggyEyebrow: "Digital piggy bank",
    piggyTitle: "Small change, stored properly.",
    piggyDescription:
      "Coins that normally disappear into pockets, drawers, cars, or jars become visible balance. Coin Bank turns spare change into a modern digital piggy bank with receipt context and merchant traceability.",
    piggyCards: [
      "Keep paying cash at the counter.",
      "Stop losing small coins after each purchase.",
      "Collect coin change in a wallet ledger.",
      "Save first, explore future micro-investments later.",
    ],
    problemEyebrow: "Problem solved",
    problemTitle: "Coin change is small value with real operational cost.",
    problems: [
      ["Customers", "Spare coins get ignored or lost. Coin Bank makes them visible, organized, and useful."],
      ["Merchants", "Physical coin handling slows checkout and creates reconciliation friction."],
      ["Bank partners", "Cash-heavy retail needs a traceable bridge between offline value and digital finance."],
    ],
    transferEyebrow: "Merchant transfer",
    transferTitle: "A precise workflow for the coin-change moment.",
    transferDescription:
      "The merchant has already received cash. Coin Bank records and routes the change portion only, using simulated MVP logic until any future regulated implementation is reviewed.",
    transferSteps: [
      "Customer pays the full amount with cash.",
      "Merchant calculates the coin change owed.",
      'Customer says: "Send it to my Coin Bank."',
      "Merchant scans a wallet code or enters a customer identifier.",
      "Receipt ID, merchant ID, user ID, timestamp, and amount are recorded.",
      "The wallet receives a ledger credit for the coin change.",
    ],
    partnersEyebrow: "Customers, merchants, bank partners",
    partnersTitle: "A simple habit for users, an infrastructure layer for the market.",
    audiences: [
      ["Cash customers", "I can keep paying cash, but my coins do not get lost anymore."],
      ["Merchants", "I can reduce coin handling and offer a better post-purchase experience."],
      ["Banks / EMI partners", "This can become traceable infrastructure between cash-heavy retail and digital finance."],
      ["Investors / pilot partners", "The concept creates a focused pilot surface for wallet habits, merchant adoption, and compliance-aware infrastructure."],
    ],
    identityEyebrow: "What this is / what this is not",
    identityTitle: "A coin-change infrastructure concept with clear MVP boundaries.",
    identityIsLabel: "This is",
    identityIsNotLabel: "This is not",
    thisIs: [
      "Cash-to-digital coin-change infrastructure",
      "Digital piggy bank for spare coins",
      "Merchant wallet-credit flow",
      "Compliance-aware MVP concept",
    ],
    thisIsNot: [
      "Apple Pay",
      "A card payment product",
      "A live regulated banking product yet",
      "Investment advice",
      "Real money movement in demo mode",
    ],
    complianceEyebrow: "Compliance-aware infrastructure",
    complianceTitle: "Trust starts with records, not claims.",
    complianceDescription:
      "Digital Coin Bank is not a live regulated banking product yet. The MVP concept is designed for traceability: audit trail, merchant traceability, wallet ledger controls, AML threshold logic, freeze readiness, and tax-aware records.",
    complianceItems: [
      "Receipt ID",
      "Merchant ID",
      "User ID",
      "Timestamp",
      "Wallet ledger",
      "AML threshold logic",
      "Freeze readiness",
      "Audit trail",
    ],
    futureEyebrow: "Future micro-investment layer",
    futureTitle: "First collect the coins. Later, make them work harder.",
    futureDescription:
      "The first layer is micro-savings: spare coins collected safely in a wallet. A future layer may support auto-save rules, auto-invest previews when the wallet reaches EUR 5 or EUR 10, and bank-guided portfolios such as ETFs, bonds, or safe-yield products. Investment compliance is required before launch, and no real investment execution exists in the MVP.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle: "Designed to test the model before scaling.",
    pilotDescription:
      "A controlled pilot can test merchant entry, QR or wallet-code routing, receipt-backed wallet ledger records, and compliance review screens before payments, auth, banking APIs, or investment providers are added.",
    pilotStats: [
      ["EUR 0.58", "Coin change stored"],
      ["R-2048", "Receipt trace"],
      ["M-1182", "Merchant traceability"],
    ],
    ctaEyebrow: "Build the first controlled pilot",
    ctaTitle:
      "Turn spare coins into a trusted digital wallet habit before regulated integrations.",
    ctaDescription:
      "The safest next step is a front-end demo of merchant transfer, customer wallet ledger, audit trail, and compliance-aware controls using simulated data only.",
    ctaPrimary: "Build the first controlled merchant pilot",
    ctaSecondary: "See how the coin flow works",
  },
  el: {
    navTagline: "Υποδομή για ψηφιακά ρέστα",
    navItems: ["Ροή", "Έμποροι", "Συμμόρφωση", "Pilot"],
    navBadge: "MVP concept",
    eyebrow: "Γέφυρα από μετρητά σε ψηφιακά ψιλά",
    headline: "Πληρώνεις με μετρητά. Στέλνεις τα ψιλά στο wallet.",
    subheadline:
      "Το Digital Coin Bank αναβαθμίζει μόνο τη στιγμή των ρέστων. Ο πελάτης πληρώνει με μετρητά, ο έμπορος υπολογίζει τα ψιλά που οφείλονται και τα κέρματα στέλνονται ψηφιακά στο Coin Bank wallet του πελάτη.",
    notes: [
      ["Δεν είναι Apple Pay", "Το MVP δεν αντικαθιστά την πληρωμή με μετρητά."],
      ["Δεν είναι πληρωμή με κάρτα", "Το Coin Bank ξεκινά μετά το ταμείο, όταν ο έμπορος οφείλει ρέστα."],
      ["Ψηφιακός κουμπαράς", "Τα μικρά ρέστα γίνονται οργανωμένο wallet ledger."],
      ["Compliance-aware MVP", "Πρωτότυπο για ανιχνεύσιμους πιλοτικούς ελέγχους, όχι live ρυθμιζόμενο τραπεζικό προϊόν."],
    ],
    primaryButton: "Δείτε τη ροή των ρέστων",
    secondaryButton: "Δείτε το pilot μοντέλο",
    visual: {
      title: "Ταμείο εμπόρου",
      cash: "Μετρητά που δόθηκαν",
      total: "Σύνολο αγοράς",
      change: "Ρέστα σε κέρματα",
      action: "Ψηφιακή αποστολή ψιλών",
      wallet: "Coin Bank wallet",
      ledger: "Ledger credit",
      receipt: "Απόδειξη R-2048",
      merchant: "Έμπορος M-1182",
      user: "Χρήστης U-3921",
      timestamp: "Timestamp 14:32",
      aml: "AML threshold OK",
    },
    flowEyebrow: "Ροή από μετρητά σε ψηφιακά ψιλά",
    flowTitle: "Το προϊόν δεν πολεμά τα μετρητά. Αναβαθμίζει τα ρέστα.",
    flowItems: [
      ["Πληρωμή με μετρητά", "Ο πελάτης συνεχίζει να πληρώνει κανονικά με φυσικά μετρητά."],
      ["Ρέστα σε κέρματα", "Ο έμπορος υπολογίζει τα ψιλά που οφείλονται."],
      ["Ψηφιακή μεταφορά", "Μόνο τα ρέστα στέλνονται στο Coin Bank."],
      ["Wallet ledger", "Ο πελάτης λαμβάνει ανιχνεύσιμο wallet credit."],
    ],
    piggyEyebrow: "Ψηφιακός κουμπαράς",
    piggyTitle: "Μικρά ρέστα, σωστά αποθηκευμένα.",
    piggyDescription:
      "Τα κέρματα που συνήθως χάνονται σε τσέπες, συρτάρια, αυτοκίνητα ή βάζα γίνονται ορατό υπόλοιπο. Το Coin Bank μετατρέπει τα ψιλά σε σύγχρονο ψηφιακό κουμπαρά, με σύνδεση σε απόδειξη και merchant traceability.",
    piggyCards: [
      "Συνεχίζεις να πληρώνεις με μετρητά.",
      "Δεν χάνεις μικρά κέρματα μετά από κάθε αγορά.",
      "Συγκεντρώνεις ψιλά σε wallet ledger.",
      "Πρώτα αποταμίευση, αργότερα πιθανές micro-investment λειτουργίες.",
    ],
    problemEyebrow: "Το πρόβλημα που λύνουμε",
    problemTitle: "Τα ψιλά είναι μικρή αξία με πραγματικό λειτουργικό κόστος.",
    problems: [
      ["Πελάτες", "Τα ψιλά συχνά αγνοούνται ή χάνονται. Το Coin Bank τα κάνει ορατά, οργανωμένα και χρήσιμα."],
      ["Έμποροι", "Η διαχείριση φυσικών κερμάτων καθυστερεί το ταμείο και δυσκολεύει τη συμφωνία."],
      ["Τραπεζικοί συνεργάτες", "Το cash-heavy retail χρειάζεται ανιχνεύσιμη γέφυρα ανάμεσα στην offline αξία και την ψηφιακή χρηματοοικονομία."],
    ],
    transferEyebrow: "Μεταφορά από τον έμπορο",
    transferTitle: "Καθαρή ροή για τη στιγμή των ρέστων.",
    transferDescription:
      "Ο έμπορος έχει ήδη λάβει τα μετρητά. Το Coin Bank καταγράφει και δρομολογεί μόνο το ποσό των ρέστων, με simulated MVP logic μέχρι να αξιολογηθεί οποιαδήποτε μελλοντική ρυθμιζόμενη υλοποίηση.",
    transferSteps: [
      "Ο πελάτης πληρώνει όλο το ποσό με μετρητά.",
      "Ο έμπορος υπολογίζει τα ψιλά που οφείλονται.",
      "Ο πελάτης λέει: «Στείλτε τα στο Coin Bank μου».",
      "Ο έμπορος σαρώνει wallet code ή εισάγει αναγνωριστικό πελάτη.",
      "Καταγράφονται receipt ID, merchant ID, user ID, timestamp και ποσό.",
      "Το wallet λαμβάνει ledger credit για τα ψιλά.",
    ],
    partnersEyebrow: "Πελάτες, έμποροι, τραπεζικοί συνεργάτες",
    partnersTitle: "Απλή συνήθεια για τον χρήστη, υποδομή για την αγορά.",
    audiences: [
      ["Πελάτες με μετρητά", "Συνεχίζω να πληρώνω με μετρητά, αλλά τα ψιλά μου δεν χάνονται."],
      ["Έμποροι", "Μειώνω τη διαχείριση κερμάτων και προσφέρω καλύτερη εμπειρία μετά την αγορά."],
      ["Τράπεζες / EMI partners", "Μπορεί να γίνει ανιχνεύσιμη υποδομή ανάμεσα στο cash-heavy retail και την ψηφιακή χρηματοοικονομία."],
      ["Investors / pilot partners", "Το concept δημιουργεί καθαρό πεδίο δοκιμής για wallet habits, merchant adoption και compliance-aware υποδομή."],
    ],
    identityEyebrow: "Τι είναι / τι δεν είναι",
    identityTitle: "Υποδομή για ρέστα με σαφή MVP όρια.",
    identityIsLabel: "Τι είναι",
    identityIsNotLabel: "Τι δεν είναι",
    thisIs: [
      "Cash-to-digital coin-change infrastructure",
      "Ψηφιακός κουμπαράς για ψιλά",
      "Merchant wallet-credit flow",
      "Compliance-aware MVP concept",
    ],
    thisIsNot: [
      "Apple Pay",
      "Προϊόν πληρωμής με κάρτα",
      "Live ρυθμιζόμενο τραπεζικό προϊόν ακόμα",
      "Επενδυτική συμβουλή",
      "Πραγματική κίνηση χρημάτων σε demo mode",
    ],
    complianceEyebrow: "Compliance-aware υποδομή",
    complianceTitle: "Η εμπιστοσύνη ξεκινά από τα records, όχι από ισχυρισμούς.",
    complianceDescription:
      "Το Digital Coin Bank δεν είναι ακόμα live ρυθμιζόμενο τραπεζικό προϊόν. Το MVP concept σχεδιάζεται για traceability: audit trail, merchant traceability, wallet ledger controls, AML threshold logic, freeze readiness και φορολογικά ανιχνεύσιμες εγγραφές.",
    complianceItems: [
      "Receipt ID",
      "Merchant ID",
      "User ID",
      "Timestamp",
      "Wallet ledger",
      "AML threshold logic",
      "Freeze readiness",
      "Audit trail",
    ],
    futureEyebrow: "Μελλοντικό micro-investment layer",
    futureTitle: "Πρώτα μαζεύεις τα ψιλά. Αργότερα μπορούν να δουλέψουν περισσότερο.",
    futureDescription:
      "Το πρώτο layer είναι micro-savings: ψιλά που συγκεντρώνονται με ασφάλεια σε wallet. Σε επόμενη φάση μπορεί να υποστηρίζει auto-save κανόνες, auto-invest previews όταν το wallet φτάνει EUR 5 ή EUR 10, και bank-guided portfolios όπως ETFs, bonds ή safe-yield προϊόντα. Απαιτείται επενδυτική συμμόρφωση πριν από launch και στο MVP δεν υπάρχει πραγματική εκτέλεση επενδύσεων.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle: "Σχεδιασμένο για δοκιμή πριν την κλιμάκωση.",
    pilotDescription:
      "Ένα ελεγχόμενο pilot μπορεί να δοκιμάσει merchant entry, QR ή wallet-code routing, receipt-backed wallet ledger records και compliance review screens πριν προστεθούν payments, auth, banking APIs ή investment providers.",
    pilotStats: [
      ["EUR 0.58", "Ψιλά αποθηκευμένα"],
      ["R-2048", "Receipt trace"],
      ["M-1182", "Merchant traceability"],
    ],
    ctaEyebrow: "Χτίστε το πρώτο ελεγχόμενο pilot",
    ctaTitle:
      "Μετατρέψτε τα ψιλά σε αξιόπιστη wallet συνήθεια πριν από ρυθμιζόμενες διασυνδέσεις.",
    ctaDescription:
      "Το ασφαλέστερο επόμενο βήμα είναι ένα front-end demo της μεταφοράς από έμπορο, του customer wallet ledger, του audit trail και των compliance-aware controls με simulated data μόνο.",
    ctaPrimary: "Χτίστε το πρώτο controlled merchant pilot",
    ctaSecondary: "Δείτε πώς λειτουργεί η ροή των ρέστων",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_12%,rgba(157,205,230,0.18),transparent_30%),radial-gradient(circle_at_18%_28%,rgba(190,155,92,0.16),transparent_26%),linear-gradient(135deg,#071a33,#041226_58%,#020815)]" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/7 px-5 py-4 shadow-2xl shadow-black/15 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
            <Link className="flex items-center gap-3" href="/">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#d8bd7a]/60 bg-[#c7a65a] text-sm font-bold text-[#041226] shadow-lg shadow-[#c7a65a]/20">
                <span className="absolute inset-1 rounded-full border border-[#f2dc9a]/60" />
                <span className="relative">DCB</span>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-white">
                  Digital Coin Bank
                </p>
                <p className="hidden text-xs text-[#a9c7df] sm:block">
                  {copy.navTagline}
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-medium text-[#c7d9ea] xl:flex">
              {copy.navItems.map((item, index) => (
                <a
                  className="transition hover:text-white"
                  href={navTargets[index]}
                  key={item}
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between gap-3">
              <div className="grid grid-cols-2 rounded-full border border-white/10 bg-[#071c35] p-1 shadow-inner shadow-black/20">
                {(["en", "el"] as const).map((option) => (
                  <button
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      language === option
                        ? "bg-[#d8bd7a] text-[#041226] shadow-lg shadow-[#d8bd7a]/15"
                        : "text-[#b7c8da] hover:text-white"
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
                {copy.navBadge}
              </span>
            </div>
          </header>

          <section className="grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1fr] lg:pb-24 lg:pt-14">
            <div className="space-y-8">
              <div className="inline-flex w-fit rounded-full border border-[#d8bd7a]/30 bg-[#d8bd7a]/10 px-4 py-2 text-sm font-medium text-[#f4ddb0]">
                {copy.eyebrow}
              </div>
              <div className="space-y-6">
                <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
                  {copy.headline}
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-[#c9d8e8] sm:text-xl">
                  {copy.subheadline}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {copy.notes.map(([title, description]) => (
                  <div
                    className="rounded-3xl border border-white/10 bg-white/8 p-5"
                    key={title}
                  >
                    <p className="text-sm font-semibold text-[#f4ddb0]">
                      {title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#c9d8e8]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  className="rounded-full bg-[#d8bd7a] px-6 py-3 text-center text-sm font-semibold text-[#041226] shadow-lg shadow-[#d8bd7a]/20"
                  href="/how-it-works"
                >
                  {copy.primaryButton}
                </a>
                <a
                  className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white"
                  href="/pilot"
                >
                  {copy.secondaryButton}
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-4 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="rounded-[1.6rem] bg-[#f7fbff] p-5 text-[#041226]">
                <div className="flex items-center justify-between border-b border-[#dbe9f5] pb-5">
                  <div>
                    <p className="text-sm font-semibold text-[#64758a]">
                      {copy.visual.title}
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      {copy.visual.change}
                    </h2>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d8bd7a]/70 bg-[#f1dfae] text-lg font-bold text-[#5b461b]">
                    58c
                  </div>
                </div>

                <div className="mt-5 grid gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-[#617890]">
                        {copy.visual.cash}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">EUR 10.00</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-[#617890]">
                        {copy.visual.total}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">EUR 9.42</p>
                    </div>
                  </div>

                  <div className="relative rounded-3xl border border-[#d8bd7a]/50 bg-[#fff8e8] p-5">
                    <div className="absolute right-5 top-5 h-12 w-12 rounded-full border border-[#bfc8d2] bg-[#eef2f6]" />
                    <p className="text-sm font-semibold text-[#86672a]">
                      {copy.visual.action}
                    </p>
                    <p className="mt-2 text-4xl font-semibold">EUR 0.58</p>
                  </div>

                  <div className="rounded-3xl bg-[#041226] p-5 text-white">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-[#9bb5cc]">
                          {copy.visual.wallet}
                        </p>
                        <p className="mt-1 text-2xl font-semibold">
                          +EUR 0.58
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#9bdcff]/30 bg-[#9bdcff]/10 px-4 py-3 text-sm font-semibold text-[#c9efff]">
                        {copy.visual.ledger}
                      </div>
                    </div>
                    <div className="mt-5 grid gap-2 text-xs text-[#c9d8e8] sm:grid-cols-2">
                      {[
                        copy.visual.receipt,
                        copy.visual.merchant,
                        copy.visual.user,
                        copy.visual.timestamp,
                        copy.visual.aml,
                      ].map((item) => (
                        <span
                          className="rounded-full bg-white/10 px-3 py-2"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#041226] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-20">
          <section>
            <div className="mb-8 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                {copy.flowEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.flowTitle}
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-4">
              {copy.flowItems.map(([title, description], index) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={title}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-semibold ${
                      index === 1
                        ? "bg-[#d8bd7a] text-[#041226]"
                        : "bg-[#041226] text-white"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-[#526a80]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8bd7a]">
                {copy.piggyEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.piggyTitle}
              </h2>
              <p className="mt-5 leading-8 text-[#c9d8e8]">
                {copy.piggyDescription}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {copy.piggyCards.map((card) => (
                <div
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={card}
                >
                  <div className="mb-5 h-10 w-10 rounded-full border border-[#d8bd7a]/70 bg-[#fff4d6]" />
                  <p className="font-medium leading-7 text-[#29465f]">
                    {card}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-[2rem] bg-[#dfe6ee] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#617083]">
                {copy.problemEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.problemTitle}
              </h2>
            </div>
            <div className="grid gap-4">
              {copy.problems.map(([title, description]) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={title}
                >
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-[#526a80]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  {copy.transferEyebrow}
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                  {copy.transferTitle}
                </h2>
                <p className="mt-5 leading-8 text-[#526a80]">
                  {copy.transferDescription}
                </p>
              </div>
              <div className="grid gap-3">
                {copy.transferSteps.map((step, index) => (
                  <div
                    className="flex gap-4 rounded-2xl bg-[#f5f9fc] p-4"
                    key={step}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#041226] text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <p className="self-center font-medium leading-6 text-[#29465f]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="partners">
            <div className="mb-8 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                {copy.partnersEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.partnersTitle}
              </h2>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {copy.audiences.map(([title, description]) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-7 shadow-sm"
                  key={title}
                >
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="mt-4 leading-7 text-[#526a80]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  {copy.identityEyebrow}
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                  {copy.identityTitle}
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-[#f5f9fc] p-6">
                  <h3 className="text-xl font-semibold">
                    {copy.identityIsLabel}
                  </h3>
                  <div className="mt-5 grid gap-3">
                    {copy.thisIs.map((item) => (
                      <div
                        className="rounded-2xl bg-white p-4 text-[#29465f] shadow-sm"
                        key={item}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-[#fff8e8] p-6">
                  <h3 className="text-xl font-semibold text-[#5b461b]">
                    {copy.identityIsNotLabel}
                  </h3>
                  <div className="mt-5 grid gap-3">
                    {copy.thisIsNot.map((item) => (
                      <div
                        className="rounded-2xl bg-white p-4 text-[#6b5b38] shadow-sm"
                        key={item}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]"
            id="compliance"
          >
            <div className="rounded-[2rem] bg-[#dfe6ee] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#617083]">
                {copy.complianceEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.complianceTitle}
              </h2>
              <p className="mt-5 leading-8 text-[#3e5368]">
                {copy.complianceDescription}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {copy.complianceItems.map((item) => (
                <div
                  className="rounded-2xl border border-[#dce7f0] bg-white p-5 font-medium text-[#29465f] shadow-sm"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section
            className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]"
            id="pilot"
          >
            <div className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                {copy.futureEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.futureTitle}
              </h2>
              <p className="mt-5 leading-8 text-[#526a80]">
                {copy.futureDescription}
              </p>
            </div>
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8bd7a]">
                {copy.pilotEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.pilotTitle}
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {copy.pilotStats.map(([value, label]) => (
                  <div
                    className="rounded-3xl border border-white/10 bg-white/8 p-5"
                    key={label}
                  >
                    <p className="text-2xl font-semibold text-white">
                      {value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#b7c8da]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-8 leading-8 text-[#c9d8e8]">
                {copy.pilotDescription}
              </p>
            </div>
          </section>
        </div>
      </section>

      <section className="bg-[#041226] px-6 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/10 bg-white/[0.07] p-8 shadow-2xl shadow-black/25 lg:grid-cols-[1fr_0.75fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#d8bd7a]">
              {copy.ctaEyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">
              {copy.ctaTitle}
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-[#c9d8e8]">
              {copy.ctaDescription}
            </p>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <a
              className="rounded-full bg-[#d8bd7a] px-6 py-3 text-center text-sm font-semibold text-[#041226] shadow-lg shadow-[#d8bd7a]/20"
              href="/pilot"
            >
              {copy.ctaPrimary}
            </a>
            <a
              className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white"
              href="/how-it-works"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
