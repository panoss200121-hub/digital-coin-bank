"use client";

import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "#compliance", "/merchants", "#pilot"];

const content = {
  en: {
    navTagline: "Coin change infrastructure",
    navItems: ["Flow", "Compliance", "Partners", "Pilot"],
    navBadge: "MVP concept",
    eyebrow: "Cash-to-digital bridge for spare coins",
    headline: "Keep paying cash. Stop losing the coins.",
    subheadline:
      "Digital Coin Bank upgrades the coin-change moment. The customer pays with cash, the merchant calculates the coin change owed, and instead of handing over spare coins, the merchant sends that value to the customer's Coin Bank wallet.",
    notes: [
      {
        title: "Not Apple Pay",
        description:
          "The MVP does not replace the customer's cash payment at checkout.",
      },
      {
        title: "Not a card product",
        description:
          "Coin Bank starts after the purchase, when the merchant owes coin change.",
      },
      {
        title: "A digital piggy bank",
        description:
          "Small change is stored properly in a wallet ledger instead of disappearing.",
      },
    ],
    primaryButton: "See the coin flow",
    secondaryButton: "View pilot model",
    visual: {
      label: "Counter example",
      cash: "Cash paid",
      total: "Purchase total",
      change: "Coin change owed",
      action: "Send spare coins digitally",
      wallet: "Coin Bank wallet",
      ledger: "Wallet ledger entry",
      receipt: "Receipt R-2048",
      merchant: "Merchant M-1182",
      user: "User U-3921",
    },
    flowEyebrow: "Cash to coin change to wallet",
    flowTitle: "The product does not fight cash. It upgrades the change.",
    flowItems: [
      {
        title: "Customer pays with cash",
        description:
          "The checkout remains familiar for cash-heavy retail environments.",
      },
      {
        title: "Merchant owes coin change",
        description:
          "The receipt creates a small value that is usually returned as physical coins.",
      },
      {
        title: "Coins become a digital credit",
        description:
          "The merchant sends only the coin change to the customer's Coin Bank wallet.",
      },
      {
        title: "Wallet becomes a piggy bank",
        description:
          "The customer can collect, save, and later use future micro-investment features.",
      },
    ],
    piggyEyebrow: "Digital piggy bank",
    piggyTitle: "Small change, stored properly.",
    piggyDescription:
      "Digital Coin Bank gives spare coins a destination. It turns the tiny amounts that normally disappear into a visible wallet balance with receipt context, merchant traceability, and a clear audit trail.",
    piggyCards: [
      "Keep paying cash at the counter.",
      "Stop carrying small coins after each purchase.",
      "Watch coin change collect in a wallet ledger.",
      "Save first, consider future micro-investments later.",
    ],
    problemEyebrow: "Problem solved",
    problemTitle: "Coins get lost, ignored, or expensive to handle.",
    problems: [
      {
        title: "For customers",
        description:
          "Spare coins often vanish into pockets, drawers, or impulse spending. Coin Bank makes them visible and useful.",
      },
      {
        title: "For merchants",
        description:
          "Physical coin handling slows the counter, creates friction, and adds reconciliation burden.",
      },
      {
        title: "For banks and investors",
        description:
          "Cash-heavy retail needs traceable infrastructure that can bridge small offline value into digital finance.",
      },
    ],
    transferEyebrow: "Merchant transfer",
    transferTitle: "A precise workflow for the coin-change moment.",
    transferDescription:
      "The merchant has already received cash. Coin Bank records and routes the change portion only, using simulated MVP logic until real regulated providers are approved.",
    transferSteps: [
      "Customer pays the full purchase amount with cash.",
      "Merchant calculates the coin change owed.",
      'Customer says: "Send it to my Coin Bank."',
      "Merchant scans a wallet code or enters a customer identifier.",
      "Receipt ID, merchant ID, user ID, timestamp, and amount are recorded.",
      "The customer wallet receives a ledger credit for the coin change.",
    ],
    partnersEyebrow: "Customers, merchants, bank partners",
    partnersTitle: "A simple user idea with serious infrastructure potential.",
    audiences: [
      {
        title: "Customers",
        description:
          "I can keep paying cash, but my coins do not get lost anymore. My spare change becomes a visible balance.",
      },
      {
        title: "Merchants",
        description:
          "I can reduce coin handling and offer a cleaner post-purchase experience without changing the cash payment.",
      },
      {
        title: "Bank partners",
        description:
          "This can become a traceable infrastructure layer between cash-heavy retail and digital finance.",
      },
    ],
    complianceEyebrow: "Compliance-aware infrastructure",
    complianceTitle: "Trust starts with records, not promises.",
    complianceDescription:
      "Digital Coin Bank is a compliance-aware MVP concept, not a live regulated banking product yet. The model is designed around audit trail, merchant traceability, wallet ledger controls, AML threshold logic, wallet freeze readiness, and tax-aware records.",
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
      "The first product layer is micro-savings: spare coins collected safely in a wallet. A later layer can let customers direct accumulated change toward savings goals or future micro-investment preferences, with no real investment execution in the MVP.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle: "Built to test the cash-to-digital change model safely.",
    pilotDescription:
      "A sensible pilot starts with demo merchant entry, wallet-code routing, receipt-backed wallet ledger records, and compliance review screens before adding payments, authentication, banking APIs, or investment providers.",
    pilotStats: [
      { value: "EUR 0.58", label: "Coin change stored" },
      { value: "R-2048", label: "Receipt trace" },
      { value: "M-1182", label: "Merchant traceability" },
    ],
    ctaEyebrow: "Build the first controlled pilot",
    ctaTitle:
      "Turn spare coins into a trusted digital wallet habit before adding regulated integrations.",
    ctaDescription:
      "The next safe step is to demonstrate the merchant change flow, customer wallet ledger, audit trail, and compliance-aware controls with simulated data only.",
    ctaPrimary: "Open the flow page",
    ctaSecondary: "Review compliance model",
  },
  el: {
    navTagline: "Υποδομή για ψηφιακά ρέστα",
    navItems: ["Ροή", "Συμμόρφωση", "Συνεργάτες", "Πιλοτικό"],
    navBadge: "MVP concept",
    eyebrow: "Γέφυρα από μετρητά σε ψηφιακά ψιλά",
    headline: "Πληρώνεις με μετρητά. Δεν χάνεις πια τα ψιλά.",
    subheadline:
      "Το Digital Coin Bank αναβαθμίζει τη στιγμή των ρέστων. Ο πελάτης πληρώνει με μετρητά, ο έμπορος υπολογίζει τα ψιλά που οφείλονται και, αντί να δώσει φυσικά κέρματα, στέλνει την αξία στο Coin Bank wallet του πελάτη.",
    notes: [
      {
        title: "Δεν είναι Apple Pay",
        description:
          "Στο MVP δεν αντικαθιστά την πληρωμή του πελάτη στο ταμείο.",
      },
      {
        title: "Δεν είναι προϊόν κάρτας",
        description:
          "Το Coin Bank ξεκινά μετά την αγορά, όταν ο έμπορος οφείλει ρέστα.",
      },
      {
        title: "Ένας ψηφιακός κουμπαράς",
        description:
          "Τα μικρά ρέστα αποθηκεύονται σωστά σε wallet ledger αντί να χάνονται.",
      },
    ],
    primaryButton: "Δείτε τη ροή των ρέστων",
    secondaryButton: "Δείτε το πιλοτικό μοντέλο",
    visual: {
      label: "Παράδειγμα στο ταμείο",
      cash: "Μετρητά που δόθηκαν",
      total: "Σύνολο αγοράς",
      change: "Ρέστα σε κέρματα",
      action: "Ψηφιακή αποστολή ρέστων",
      wallet: "Coin Bank wallet",
      ledger: "Εγγραφή στο wallet ledger",
      receipt: "Απόδειξη R-2048",
      merchant: "Έμπορος M-1182",
      user: "Χρήστης U-3921",
    },
    flowEyebrow: "Από μετρητά σε ψιλά και μετά σε wallet",
    flowTitle:
      "Το προϊόν δεν πολεμά τα μετρητά. Αναβαθμίζει μόνο τη στιγμή των ρέστων.",
    flowItems: [
      {
        title: "Ο πελάτης πληρώνει με μετρητά",
        description:
          "Η εμπειρία στο ταμείο μένει γνώριμη για αγορές όπου τα μετρητά παραμένουν σημαντικά.",
      },
      {
        title: "Ο έμπορος οφείλει ψιλά",
        description:
          "Η απόδειξη δημιουργεί μια μικρή αξία που συνήθως επιστρέφεται ως φυσικά κέρματα.",
      },
      {
        title: "Τα κέρματα γίνονται ψηφιακή πίστωση",
        description:
          "Ο έμπορος στέλνει μόνο τα ρέστα στο Coin Bank wallet του πελάτη.",
      },
      {
        title: "Το wallet λειτουργεί σαν κουμπαράς",
        description:
          "Ο πελάτης μπορεί να συλλέγει, να αποταμιεύει και αργότερα να χρησιμοποιεί μελλοντικές λειτουργίες micro-investment.",
      },
    ],
    piggyEyebrow: "Ψηφιακός κουμπαράς",
    piggyTitle: "Μικρά ρέστα, σωστά αποθηκευμένα.",
    piggyDescription:
      "Το Digital Coin Bank δίνει προορισμό στα ψιλά. Μετατρέπει τα μικρά ποσά που συνήθως χάνονται σε ορατό υπόλοιπο wallet, με σύνδεση σε απόδειξη, merchant traceability και καθαρό audit trail.",
    piggyCards: [
      "Συνεχίζεις να πληρώνεις με μετρητά.",
      "Δεν κουβαλάς μικρά κέρματα μετά από κάθε αγορά.",
      "Βλέπεις τα ψιλά να συγκεντρώνονται σε wallet ledger.",
      "Πρώτα αποταμίευση, αργότερα πιθανές micro-investment λειτουργίες.",
    ],
    problemEyebrow: "Το πρόβλημα που λύνουμε",
    problemTitle: "Τα ψιλά χάνονται, αγνοούνται ή κοστίζουν στη διαχείριση.",
    problems: [
      {
        title: "Για πελάτες",
        description:
          "Τα μικρά κέρματα συχνά χάνονται σε τσέπες, συρτάρια ή αυθόρμητες αγορές. Το Coin Bank τα κάνει ορατά και χρήσιμα.",
      },
      {
        title: "Για εμπόρους",
        description:
          "Η διαχείριση φυσικών κερμάτων καθυστερεί το ταμείο, δημιουργεί τριβή και δυσκολεύει τη συμφωνία.",
      },
      {
        title: "Για τράπεζες και επενδυτές",
        description:
          "Το cash-heavy retail χρειάζεται ανιχνεύσιμη υποδομή που συνδέει μικρές offline αξίες με την ψηφιακή χρηματοοικονομία.",
      },
    ],
    transferEyebrow: "Μεταφορά από τον έμπορο",
    transferTitle: "Μια καθαρή ροή για τη στιγμή των ρέστων.",
    transferDescription:
      "Ο έμπορος έχει ήδη λάβει τα μετρητά. Το Coin Bank καταγράφει και μεταφέρει μόνο το ποσό των ρέστων, με simulated MVP logic μέχρι να εγκριθούν πραγματικοί ρυθμιζόμενοι πάροχοι.",
    transferSteps: [
      "Ο πελάτης πληρώνει ολόκληρο το ποσό αγοράς με μετρητά.",
      "Ο έμπορος υπολογίζει τα ψιλά που οφείλονται.",
      "Ο πελάτης λέει: «Στείλτε τα στο Coin Bank μου».",
      "Ο έμπορος σαρώνει wallet code ή εισάγει αναγνωριστικό πελάτη.",
      "Καταγράφονται receipt ID, merchant ID, user ID, timestamp και ποσό.",
      "Το wallet του πελάτη λαμβάνει ledger credit για τα ψιλά.",
    ],
    partnersEyebrow: "Πελάτες, έμποροι, τραπεζικοί συνεργάτες",
    partnersTitle: "Απλή ιδέα για τον χρήστη, σοβαρή υποδομή για την αγορά.",
    audiences: [
      {
        title: "Πελάτες",
        description:
          "Μπορώ να συνεχίσω να πληρώνω με μετρητά, αλλά τα ψιλά μου δεν χάνονται. Γίνονται ορατό υπόλοιπο.",
      },
      {
        title: "Έμποροι",
        description:
          "Μπορώ να μειώσω τη διαχείριση κερμάτων και να προσφέρω καλύτερη εμπειρία μετά την αγορά, χωρίς να αλλάξω την πληρωμή με μετρητά.",
      },
      {
        title: "Τραπεζικοί συνεργάτες",
        description:
          "Μπορεί να εξελιχθεί σε ανιχνεύσιμο layer υποδομής ανάμεσα στο cash-heavy retail και την ψηφιακή χρηματοοικονομία.",
      },
    ],
    complianceEyebrow: "Compliance-aware υποδομή",
    complianceTitle: "Η εμπιστοσύνη ξεκινά από τα records, όχι από υποσχέσεις.",
    complianceDescription:
      "Το Digital Coin Bank είναι compliance-aware MVP concept, όχι live ρυθμιζόμενο τραπεζικό προϊόν ακόμα. Το μοντέλο σχεδιάζεται γύρω από audit trail, merchant traceability, wallet ledger controls, AML threshold logic, wallet freeze readiness και φορολογικά ανιχνεύσιμες εγγραφές.",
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
      "Το πρώτο layer είναι micro-savings: ψιλά που συγκεντρώνονται με ασφάλεια σε wallet. Σε επόμενη φάση, οι πελάτες μπορούν να κατευθύνουν το συσσωρευμένο υπόλοιπο σε στόχους αποταμίευσης ή μελλοντικές micro-investment επιλογές, χωρίς πραγματική εκτέλεση επενδύσεων στο MVP.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle:
      "Σχεδιασμένο για ασφαλή δοκιμή του cash-to-digital change μοντέλου.",
    pilotDescription:
      "Ένα σωστό pilot ξεκινά με demo merchant entry, wallet-code routing, receipt-backed wallet ledger records και compliance review screens πριν προστεθούν payments, authentication, banking APIs ή investment providers.",
    pilotStats: [
      { value: "EUR 0.58", label: "Ψιλά αποθηκευμένα" },
      { value: "R-2048", label: "Receipt trace" },
      { value: "M-1182", label: "Merchant traceability" },
    ],
    ctaEyebrow: "Χτίστε το πρώτο ελεγχόμενο pilot",
    ctaTitle:
      "Μετατρέψτε τα ψιλά σε αξιόπιστη wallet συνήθεια πριν από ρυθμιζόμενες διασυνδέσεις.",
    ctaDescription:
      "Το επόμενο ασφαλές βήμα είναι να παρουσιαστεί η ροή ρέστων του εμπόρου, το wallet ledger του πελάτη, το audit trail και οι compliance-aware έλεγχοι μόνο με simulated data.",
    ctaPrimary: "Άνοιγμα σελίδας ροής",
    ctaSecondary: "Έλεγχος compliance μοντέλου",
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
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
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
              </div>
              <span className="rounded-full border border-[#d8bd7a]/40 px-3 py-1.5 text-xs font-semibold text-[#f4ddb0] lg:hidden">
                {copy.navBadge}
              </span>
            </div>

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
              <button
                className="hidden rounded-full border border-[#d8bd7a]/40 px-4 py-2 text-sm font-semibold text-[#f4ddb0] lg:block"
                type="button"
              >
                {copy.navBadge}
              </button>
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
              <div className="grid gap-3 md:grid-cols-3">
                {copy.notes.map((card) => (
                  <div
                    className="rounded-3xl border border-white/10 bg-white/8 p-5"
                    key={card.title}
                  >
                    <p className="text-sm font-semibold text-[#f4ddb0]">
                      {card.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#c9d8e8]">
                      {card.description}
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
                  href="#pilot"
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
                      {copy.visual.label}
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
                    <div className="mt-5 grid gap-2 text-xs text-[#c9d8e8] sm:grid-cols-3">
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.visual.receipt}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.visual.merchant}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.visual.user}
                      </span>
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
              {copy.flowItems.map((item, index) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={item.title}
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
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#526a80]">
                    {item.description}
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
              {copy.problems.map((problem) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={problem.title}
                >
                  <h3 className="text-xl font-semibold">{problem.title}</h3>
                  <p className="mt-3 leading-7 text-[#526a80]">
                    {problem.description}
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
              {copy.audiences.map((audience) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-7 shadow-sm"
                  key={audience.title}
                >
                  <h3 className="text-2xl font-semibold">{audience.title}</h3>
                  <p className="mt-4 leading-7 text-[#526a80]">
                    {audience.description}
                  </p>
                </article>
              ))}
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
                {copy.pilotStats.map((metric) => (
                  <div
                    className="rounded-3xl border border-white/10 bg-white/8 p-5"
                    key={metric.label}
                  >
                    <p className="text-2xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#b7c8da]">
                      {metric.label}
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
              href="/how-it-works"
            >
              {copy.ctaPrimary}
            </a>
            <a
              className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white"
              href="#compliance"
            >
              {copy.ctaSecondary}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
