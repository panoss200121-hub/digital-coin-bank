"use client";

import { useState } from "react";

type Language = "en" | "el";

const navTargets = ["/how-it-works", "#compliance", "#partners", "#pilot"];

const content = {
  en: {
    navTagline: "Cash-to-digital change platform",
    navItems: ["Flow", "Compliance", "Partners", "Pilot"],
    navBadge: "MVP concept",
    eyebrow: "Compliance-aware coin change infrastructure",
    headline: "Cash customers pay as usual. Coin change moves digitally.",
    subheadline:
      "Digital Coin Bank is a cash-to-digital bridge for physical coin change. The customer pays with cash, the merchant owes coin change, and instead of handing over coins, the merchant sends that change to the customer's Coin Bank wallet.",
    explanationCards: [
      {
        title: "Not the customer payment",
        description:
          "The app does not process the cash purchase at MVP stage.",
      },
      {
        title: "Not Apple Pay or a card",
        description:
          "The platform starts after checkout, when change is owed.",
      },
    ],
    primaryButton: "View the cash-to-wallet flow",
    secondaryButton: "Review pilot infrastructure",
    demo: {
      label: "Live demo scenario",
      title: "Cash purchase complete",
      badge: "Demo only",
      cashTendered: "Cash tendered",
      purchaseTotal: "Purchase total",
      coinChange: "Coin change owed",
      sendAction: "Send to Coin Bank wallet",
      walletCredit: "Wallet ledger credit",
      recorded: "Recorded",
      receipt: "Receipt R-2048",
      merchant: "Merchant M-1182",
      user: "User U-3921",
    },
    flowEyebrow: "Cash purchase to digital wallet",
    flowTitle: "The flow must be understood before the product is trusted.",
    transactionFlow: [
      {
        label: "1",
        title: "Cash paid",
        description: "The customer pays the merchant with physical cash.",
      },
      {
        label: "2",
        title: "Coins owed",
        description:
          "The merchant calculates the coin change from the receipt.",
      },
      {
        label: "3",
        title: "Change sent",
        description: "Only the coin change is sent digitally to Coin Bank.",
      },
      {
        label: "4",
        title: "Wallet credited",
        description:
          "The customer receives a wallet ledger entry for the change.",
      },
    ],
    problemEyebrow: "What problem we solve",
    problemTitle: "Coins are small. The infrastructure problem is not.",
    problemDescription:
      "Digital Coin Bank treats coin change as a structured wallet ledger event, not an afterthought. It gives customers clarity, merchants a cleaner counter workflow, and partners a more auditable path from cash to digital value.",
    problems: [
      {
        title: "Loose coins disappear from the financial journey",
        description:
          "Small amounts are often lost, left behind, or spent without visibility. Coin Bank turns that forgotten change into a traceable digital balance.",
      },
      {
        title: "Cash merchants still need a modern change experience",
        description:
          "Participating stores can reduce physical coin handling while keeping the customer payment flow familiar: cash first, digital change second.",
      },
      {
        title: "Banks need clearer cash-to-digital rails",
        description:
          "The platform is designed around receipt IDs, merchant traceability, wallet ledgers, and audit trails before any regulated integrations are added.",
      },
    ],
    stepsEyebrow: "How the transaction works",
    stepsTitle: "A post-checkout process for change, not payment.",
    stepsDescription:
      "The MVP concept keeps cash payment outside the app. Coin Bank begins when the merchant has already received cash and needs to return coin change.",
    transactionSteps: [
      "Customer pays the full purchase amount with cash.",
      "Merchant calculates the coin change owed from the receipt.",
      'Customer asks: "Send it to my Coin Bank."',
      "Merchant scans a wallet code or enters a customer identifier.",
      "Coin Bank records the receipt ID, merchant ID, user ID, timestamp, and change amount.",
      "The wallet ledger is credited, ready for savings and future micro-investment features.",
    ],
    rolesEyebrow: "Platform roles",
    rolesTitle: "Built for customers, merchants, and bank partners.",
    audiences: [
      {
        title: "Customers",
        description:
          "A simple way to collect small change, see receipt-backed wallet entries, and build savings without changing how they pay at the counter.",
      },
      {
        title: "Merchants",
        description:
          "A cleaner post-purchase workflow that reduces coin handling, supports receipt traceability, and can start with manual or QR-based entry.",
      },
      {
        title: "Bank partners",
        description:
          "A pilot-ready cash-to-digital bridge that can later connect to compliant wallet, reconciliation, and reporting infrastructure.",
      },
    ],
    complianceEyebrow: "Compliance-aware by design",
    complianceTitle: "Serious infrastructure starts with traceability.",
    complianceDescription:
      "Digital Coin Bank should not imply live regulated banking approval in the MVP. Instead, the platform concept models the controls needed for future review: audit trail, merchant traceability, AML threshold logic, wallet freeze readiness, and tax-aware records.",
    complianceItems: [
      "Receipt ID",
      "Merchant ID",
      "User ID",
      "Timestamp",
      "AML threshold logic",
      "Wallet freeze readiness",
      "Audit trail",
      "Tax traceability",
    ],
    futureEyebrow: "Future micro-investment layer",
    futureTitle: "Savings first. Investment features later.",
    futureDescription:
      "Coin Bank can later help customers direct accumulated change toward savings goals or micro-investment preferences. That layer is future-facing only: no real investment execution, brokerage, or regulated provider integration is active in the MVP concept.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle: "Designed to test the operating model before scaling.",
    pilotMetrics: [
      { value: "EUR 0.58", label: "Example coin change credited" },
      { value: "R-2048", label: "Receipt trace attached" },
      { value: "M-1182", label: "Merchant traceability" },
    ],
    pilotDescription:
      "The safest pilot tests manual entry, QR or wallet-code routing, wallet ledger records, and compliance review screens before any live financial integrations are introduced.",
    ctaEyebrow: "Strong final CTA",
    ctaTitle:
      "Validate the cash-to-digital-change model with a controlled MVP pilot.",
    ctaDescription:
      "Digital Coin Bank is an MVP concept platform, not a live regulated banking product yet. The next step is to demonstrate the merchant change flow, wallet ledger, audit trail, and compliance-aware controls with simulated data only.",
    ctaPrimary: "Start with the merchant flow",
    ctaSecondary: "Map compliance requirements",
  },
  el: {
    navTagline: "Πλατφόρμα ψηφιακής επιστροφής ρέστων",
    navItems: ["Ροή", "Συμμόρφωση", "Συνεργάτες", "Πιλοτικό"],
    navBadge: "MVP concept",
    eyebrow: "Υποδομή ρέστων με επίγνωση συμμόρφωσης",
    headline:
      "Ο πελάτης πληρώνει κανονικά με μετρητά. Τα ψιλά γίνονται ψηφιακά.",
    subheadline:
      "Το Digital Coin Bank είναι μια γέφυρα από μετρητά σε ψηφιακή αξία για φυσικά κέρματα. Ο πελάτης πληρώνει με μετρητά, ο έμπορος οφείλει ρέστα σε κέρματα και, αντί να δώσει φυσικά ψιλά, στέλνει αυτά τα ρέστα στο Coin Bank wallet του πελάτη.",
    explanationCards: [
      {
        title: "Δεν είναι η πληρωμή του πελάτη",
        description:
          "Στο στάδιο MVP, η εφαρμογή δεν επεξεργάζεται την αγορά με μετρητά.",
      },
      {
        title: "Δεν είναι Apple Pay ή κάρτα",
        description:
          "Η πλατφόρμα ξεκινά μετά το ταμείο, όταν ο έμπορος οφείλει ρέστα.",
      },
    ],
    primaryButton: "Δείτε τη ροή μετρητά-σε-wallet",
    secondaryButton: "Δείτε την πιλοτική υποδομή",
    demo: {
      label: "Παράδειγμα demo",
      title: "Η αγορά με μετρητά ολοκληρώθηκε",
      badge: "Μόνο demo",
      cashTendered: "Μετρητά που δόθηκαν",
      purchaseTotal: "Σύνολο αγοράς",
      coinChange: "Ρέστα σε κέρματα",
      sendAction: "Αποστολή στο Coin Bank wallet",
      walletCredit: "Πίστωση wallet ledger",
      recorded: "Καταγράφηκε",
      receipt: "Απόδειξη R-2048",
      merchant: "Έμπορος M-1182",
      user: "Χρήστης U-3921",
    },
    flowEyebrow: "Από αγορά με μετρητά σε ψηφιακό wallet",
    flowTitle:
      "Η ροή πρέπει να γίνεται κατανοητή πριν χτιστεί εμπιστοσύνη στο προϊόν.",
    transactionFlow: [
      {
        label: "1",
        title: "Πληρωμή με μετρητά",
        description: "Ο πελάτης πληρώνει τον έμπορο με φυσικά μετρητά.",
      },
      {
        label: "2",
        title: "Οφείλονται ψιλά",
        description:
          "Ο έμπορος υπολογίζει τα ρέστα σε κέρματα από την απόδειξη.",
      },
      {
        label: "3",
        title: "Αποστολή ρέστων",
        description:
          "Μόνο τα ρέστα σε κέρματα αποστέλλονται ψηφιακά στο Coin Bank.",
      },
      {
        label: "4",
        title: "Πίστωση wallet",
        description:
          "Ο πελάτης λαμβάνει εγγραφή στο wallet ledger για τα ρέστα.",
      },
    ],
    problemEyebrow: "Ποιο πρόβλημα λύνουμε",
    problemTitle: "Τα ψιλά είναι μικρά. Το πρόβλημα υποδομής δεν είναι.",
    problemDescription:
      "Το Digital Coin Bank αντιμετωπίζει τα ρέστα σε κέρματα ως δομημένο γεγονός wallet ledger, όχι ως λεπτομέρεια. Δίνει διαφάνεια στους πελάτες, καθαρότερη ροή στο ταμείο για τους εμπόρους και πιο ελέγξιμη διαδρομή από μετρητά σε ψηφιακή αξία για συνεργάτες.",
    problems: [
      {
        title: "Τα φυσικά ψιλά χάνονται από την οικονομική διαδρομή",
        description:
          "Μικρά ποσά συχνά χάνονται, μένουν πίσω ή ξοδεύονται χωρίς ορατότητα. Το Coin Bank μετατρέπει αυτά τα ξεχασμένα ρέστα σε ανιχνεύσιμο ψηφιακό υπόλοιπο.",
      },
      {
        title: "Οι έμποροι με μετρητά χρειάζονται σύγχρονη εμπειρία ρέστων",
        description:
          "Τα συμμετέχοντα καταστήματα μπορούν να μειώσουν τη διαχείριση κερμάτων, κρατώντας γνώριμη τη ροή πληρωμής: πρώτα μετρητά, μετά ψηφιακά ρέστα.",
      },
      {
        title: "Οι τραπεζικοί συνεργάτες χρειάζονται καθαρότερες ράγες",
        description:
          "Η πλατφόρμα σχεδιάζεται γύρω από receipt IDs, merchant traceability, wallet ledgers και audit trails πριν προστεθεί οποιαδήποτε ρυθμιζόμενη διασύνδεση.",
      },
    ],
    stepsEyebrow: "Πώς λειτουργεί η συναλλαγή",
    stepsTitle: "Διαδικασία μετά το ταμείο για ρέστα, όχι για πληρωμή.",
    stepsDescription:
      "Το MVP concept κρατά την πληρωμή με μετρητά εκτός εφαρμογής. Το Coin Bank ξεκινά όταν ο έμπορος έχει ήδη λάβει τα μετρητά και πρέπει να επιστρέψει ρέστα σε κέρματα.",
    transactionSteps: [
      "Ο πελάτης πληρώνει ολόκληρο το ποσό αγοράς με μετρητά.",
      "Ο έμπορος υπολογίζει τα ρέστα σε κέρματα από την απόδειξη.",
      "Ο πελάτης ζητά: «Στείλτε τα στο Coin Bank μου».",
      "Ο έμπορος σαρώνει wallet code ή εισάγει αναγνωριστικό πελάτη.",
      "Το Coin Bank καταγράφει receipt ID, merchant ID, user ID, timestamp και ποσό ρέστων.",
      "Το wallet ledger πιστώνεται, έτοιμο για αποταμίευση και μελλοντικές λειτουργίες micro-investment.",
    ],
    rolesEyebrow: "Ρόλοι πλατφόρμας",
    rolesTitle: "Σχεδιασμένο για πελάτες, εμπόρους και τραπεζικούς συνεργάτες.",
    audiences: [
      {
        title: "Πελάτες",
        description:
          "Ένας απλός τρόπος να συγκεντρώνουν μικρά ρέστα, να βλέπουν wallet entries συνδεδεμένα με αποδείξεις και να χτίζουν αποταμίευση χωρίς να αλλάζουν τον τρόπο πληρωμής στο ταμείο.",
      },
      {
        title: "Έμποροι",
        description:
          "Πιο καθαρή ροή μετά την αγορά, με λιγότερη διαχείριση κερμάτων, receipt traceability και δυνατότητα έναρξης με χειροκίνητη ή QR-based καταχώρηση.",
      },
      {
        title: "Τραπεζικοί συνεργάτες",
        description:
          "Μια pilot-ready γέφυρα από μετρητά σε ψηφιακή αξία, που μπορεί αργότερα να συνδεθεί με compliant wallet, reconciliation και reporting υποδομή.",
      },
    ],
    complianceEyebrow: "Compliance-aware από τον σχεδιασμό",
    complianceTitle: "Η σοβαρή υποδομή ξεκινά με traceability.",
    complianceDescription:
      "Το Digital Coin Bank δεν πρέπει να παρουσιάζεται ως live ρυθμιζόμενο τραπεζικό προϊόν στο MVP. Αντίθετα, το concept μοντελοποιεί ελέγχους για μελλοντική αξιολόγηση: audit trail, merchant traceability, AML threshold logic, wallet freeze readiness και φορολογικά ανιχνεύσιμες εγγραφές.",
    complianceItems: [
      "Receipt ID",
      "Merchant ID",
      "User ID",
      "Timestamp",
      "AML threshold logic",
      "Wallet freeze readiness",
      "Audit trail",
      "Tax traceability",
    ],
    futureEyebrow: "Μελλοντικό micro-investment layer",
    futureTitle: "Πρώτα αποταμίευση. Επενδυτικές λειτουργίες αργότερα.",
    futureDescription:
      "Το Coin Bank μπορεί αργότερα να βοηθήσει τους πελάτες να κατευθύνουν συγκεντρωμένα ρέστα σε στόχους αποταμίευσης ή micro-investment επιλογές. Αυτό το layer είναι μελλοντικό μόνο: στο MVP concept δεν υπάρχει πραγματική εκτέλεση επενδύσεων, brokerage ή σύνδεση με ρυθμιζόμενο πάροχο.",
    pilotEyebrow: "Pilot-ready infrastructure",
    pilotTitle:
      "Σχεδιασμένο για δοκιμή του λειτουργικού μοντέλου πριν την κλιμάκωση.",
    pilotMetrics: [
      { value: "EUR 0.58", label: "Παράδειγμα πίστωσης ρέστων" },
      { value: "R-2048", label: "Receipt trace attached" },
      { value: "M-1182", label: "Merchant traceability" },
    ],
    pilotDescription:
      "Το ασφαλέστερο πιλοτικό δοκιμάζει manual entry, QR ή wallet-code routing, wallet ledger records και compliance review screens πριν προστεθούν live financial integrations.",
    ctaEyebrow: "Τελικό CTA",
    ctaTitle:
      "Επικυρώστε το μοντέλο cash-to-digital-change με ελεγχόμενο MVP pilot.",
    ctaDescription:
      "Το Digital Coin Bank είναι MVP concept πλατφόρμα, όχι live ρυθμιζόμενο τραπεζικό προϊόν ακόμα. Το επόμενο βήμα είναι να παρουσιαστεί η ροή ρέστων του εμπόρου, το wallet ledger, το audit trail και οι compliance-aware έλεγχοι μόνο με simulated data.",
    ctaPrimary: "Ξεκινήστε με τη ροή εμπόρου",
    ctaSecondary: "Χαρτογράφηση compliance απαιτήσεων",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const copy = content[language];

  return (
    <main className="min-h-screen bg-[#041226] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,rgba(143,211,255,0.22),transparent_32%),linear-gradient(135deg,rgba(11,43,78,0.95),rgba(4,18,38,1)_55%,rgba(2,9,20,1))]" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 py-8 sm:px-8 lg:px-12">
          <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/7 px-5 py-4 shadow-2xl shadow-black/15 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:rounded-full">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9bdcff] text-sm font-bold text-[#041226] shadow-lg shadow-[#9bdcff]/20">
                  DCB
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
              <span className="rounded-full border border-[#9bdcff]/40 px-3 py-1.5 text-xs font-semibold text-[#d9f2ff] lg:hidden">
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
                        ? "bg-[#9bdcff] text-[#041226] shadow-lg shadow-[#9bdcff]/15"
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
                className="hidden rounded-full border border-[#9bdcff]/40 px-4 py-2 text-sm font-semibold text-[#d9f2ff] lg:block"
                type="button"
              >
                {copy.navBadge}
              </button>
            </div>
          </header>

          <section className="grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.02fr_0.98fr] lg:pb-24 lg:pt-14">
            <div className="space-y-8">
              <div className="inline-flex w-fit rounded-full border border-[#9bdcff]/30 bg-[#9bdcff]/10 px-4 py-2 text-sm font-medium text-[#c9efff]">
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
                {copy.explanationCards.map((card) => (
                  <div
                    className="rounded-3xl border border-[#9bdcff]/20 bg-white/8 p-5"
                    key={card.title}
                  >
                    <p className="text-sm font-semibold text-[#9bdcff]">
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
                  className="rounded-full bg-[#9bdcff] px-6 py-3 text-center text-sm font-semibold text-[#041226] shadow-lg shadow-[#9bdcff]/20"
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
                    <p className="text-sm font-semibold text-[#54708a]">
                      {copy.demo.label}
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      {copy.demo.title}
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#e4f6ff] px-3 py-1 text-xs font-semibold text-[#11618f]">
                    {copy.demo.badge}
                  </span>
                </div>

                <div className="mt-5 grid gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-[#617890]">
                        {copy.demo.cashTendered}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">EUR 10.00</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-[#617890]">
                        {copy.demo.purchaseTotal}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">EUR 9.42</p>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#dbe9f5] bg-[#ecf8ff] p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#11618f]">
                          {copy.demo.coinChange}
                        </p>
                        <p className="mt-1 text-4xl font-semibold">EUR 0.58</p>
                      </div>
                      <div className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#29465f] shadow-sm">
                        {copy.demo.sendAction}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-[#041226] p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-[#9bb5cc]">
                          {copy.demo.walletCredit}
                        </p>
                        <p className="mt-1 text-2xl font-semibold">
                          +EUR 0.58
                        </p>
                      </div>
                      <span className="rounded-full bg-[#9bdcff] px-3 py-1 text-xs font-semibold text-[#041226]">
                        {copy.demo.recorded}
                      </span>
                    </div>
                    <div className="mt-5 grid gap-2 text-xs text-[#c9d8e8] sm:grid-cols-3">
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.demo.receipt}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.demo.merchant}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-2">
                        {copy.demo.user}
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
              {copy.transactionFlow.map((item) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={item.title}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#041226] text-sm font-semibold text-white">
                    {item.label}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-[#526a80]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-[2rem] bg-[#041226] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9bdcff]">
                {copy.problemEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.problemTitle}
              </h2>
              <p className="mt-5 leading-8 text-[#c9d8e8]">
                {copy.problemDescription}
              </p>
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
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  {copy.stepsEyebrow}
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                  {copy.stepsTitle}
                </h2>
                <p className="mt-5 leading-8 text-[#526a80]">
                  {copy.stepsDescription}
                </p>
              </div>
              <div className="grid gap-3">
                {copy.transactionSteps.map((step, index) => (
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
                {copy.rolesEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.rolesTitle}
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
            <div className="rounded-[2rem] bg-[#dff3ff] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#11618f]">
                {copy.complianceEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.complianceTitle}
              </h2>
              <p className="mt-5 leading-8 text-[#38566f]">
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
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9bdcff]">
                {copy.pilotEyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                {copy.pilotTitle}
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {copy.pilotMetrics.map((metric) => (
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
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9bdcff]">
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
              className="rounded-full bg-[#9bdcff] px-6 py-3 text-center text-sm font-semibold text-[#041226] shadow-lg shadow-[#9bdcff]/20"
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
