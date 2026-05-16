"use client";

import { useState } from "react";

type Lang = "en" | "el";

const copy = {
  en: {
    nav: {
      badge: "Merchant infrastructure",
      home: "Home",
      flow: "How it works",
      language: "Language",
    },
    hero: {
      label: "For merchants, cafés, bakeries, pharmacies and retail stores",
      title: "Send coin change digitally. Keep the cash payment simple.",
      subtitle:
        "Digital Coin Bank helps merchants reduce physical coin handling by sending a customer's spare change directly to their Coin Bank wallet after a normal cash purchase.",
      primary: "See merchant flow",
      secondary: "Review controls",
    },
    conceptCards: [
      {
        title: "Cash stays cash",
        text: "The customer still pays with cash at checkout. Digital Coin Bank only upgrades the coin-change moment.",
      },
      {
        title: "Coins become wallet credit",
        text: "Instead of handing over small coins, the merchant sends the change amount to the customer's digital wallet.",
      },
      {
        title: "A digital piggy bank",
        text: "The customer keeps collecting small amounts that normally disappear in pockets, cars or jars.",
      },
    ],
    flowTitle: "Merchant transfer flow",
    flowSubtitle:
      "The process is designed to feel familiar at checkout, while creating a traceable digital record.",
    steps: [
      "Customer pays with cash",
      "Merchant calculates coin change",
      "Customer asks to send it to Coin Bank",
      "Merchant selects POS, QR or manual entry",
      "Receipt ID and merchant ID are recorded",
      "Customer wallet receives the change",
    ],
    methodsTitle: "Three ways to send change",
    methods: [
      {
        title: "POS integration",
        tag: "Best for chains",
        text: "Future POS connection where the cashier can press “Send to Coin Bank” after the cash sale.",
      },
      {
        title: "QR / wallet code",
        tag: "Best for small shops",
        text: "The customer shows a wallet code and the merchant sends only the coin-change amount.",
      },
      {
        title: "Manual merchant entry",
        tag: "Best for MVP",
        text: "The merchant enters phone, email or wallet code, receipt ID, and the change amount.",
      },
    ],
    benefitsTitle: "Why merchants would care",
    benefits: [
      "Less friction with small coins at checkout",
      "Better customer experience without forcing card payments",
      "Traceable transaction reference for each wallet credit",
      "A modern fintech feature for cash-heavy stores",
      "Pilot-ready for bakeries, cafés, pharmacies and supermarkets",
    ],
    controlsTitle: "Controls that protect the merchant and the platform",
    controls: [
      "Maximum change threshold per transaction",
      "Required receipt ID",
      "Merchant ID and operator traceability",
      "Duplicate receipt detection",
      "AML alert logic for suspicious amounts",
      "Audit trail for every wallet credit",
    ],
    demo: {
      title: "Merchant console preview",
      sale: "Cash sale",
      paid: "Cash paid",
      change: "Coin change",
      action: "Send to Coin Bank wallet",
      record: "Ledger recorded",
    },
    cta: {
      title: "Designed for a controlled merchant pilot.",
      text: "Start with selected merchants, simulated POS logic and strict limits before moving to bank or payment-provider integrations.",
      button: "Next: build pilot dashboard",
    },
  },
  el: {
    nav: {
      badge: "Υποδομή για εμπόρους",
      home: "Αρχική",
      flow: "Πώς λειτουργεί",
      language: "Γλώσσα",
    },
    hero: {
      label: "Για καταστήματα, cafés, φούρνους, φαρμακεία και λιανική",
      title: "Στείλτε τα ρέστα ψηφιακά. Κρατήστε την πληρωμή με μετρητά απλή.",
      subtitle:
        "Το Digital Coin Bank βοηθά τους εμπόρους να μειώσουν τη διαχείριση κερμάτων, στέλνοντας τα μικρά ρέστα απευθείας στο Coin Bank wallet του πελάτη μετά από κανονική αγορά με μετρητά.",
      primary: "Δείτε τη ροή εμπόρου",
      secondary: "Δείτε τους ελέγχους",
    },
    conceptCards: [
      {
        title: "Τα μετρητά παραμένουν μετρητά",
        text: "Ο πελάτης πληρώνει κανονικά με μετρητά στο ταμείο. Το Digital Coin Bank βελτιώνει μόνο τη στιγμή των κερμάτων.",
      },
      {
        title: "Τα κέρματα γίνονται wallet credit",
        text: "Αντί να δοθούν μικρά κέρματα, ο έμπορος στέλνει το ποσό των ρέστων στο ψηφιακό wallet του πελάτη.",
      },
      {
        title: "Ένας ψηφιακός κουμπαράς",
        text: "Ο πελάτης μαζεύει μικρά ποσά που συνήθως χάνονται σε τσέπες, αυτοκίνητα ή βάζα.",
      },
    ],
    flowTitle: "Ροή μεταφοράς από τον έμπορο",
    flowSubtitle:
      "Η διαδικασία πρέπει να είναι απλή στο ταμείο, αλλά να δημιουργεί πλήρως ιχνηλάσιμο ψηφιακό αρχείο.",
    steps: [
      "Ο πελάτης πληρώνει με μετρητά",
      "Ο έμπορος υπολογίζει τα ρέστα",
      "Ο πελάτης ζητά αποστολή στο Coin Bank",
      "Ο έμπορος επιλέγει POS, QR ή manual entry",
      "Καταγράφονται receipt ID και merchant ID",
      "Το wallet του πελάτη πιστώνεται",
    ],
    methodsTitle: "Τρεις τρόποι αποστολής ρέστων",
    methods: [
      {
        title: "POS integration",
        tag: "Ιδανικό για αλυσίδες",
        text: "Μελλοντική σύνδεση με POS, όπου ο ταμίας πατά “Send to Coin Bank” μετά την αγορά με μετρητά.",
      },
      {
        title: "QR / wallet code",
        tag: "Ιδανικό για μικρά καταστήματα",
        text: "Ο πελάτης δείχνει wallet code και ο έμπορος στέλνει μόνο το ποσό των κερμάτων.",
      },
      {
        title: "Manual merchant entry",
        tag: "Ιδανικό για MVP",
        text: "Ο έμπορος εισάγει τηλέφωνο, email ή wallet code, receipt ID και ποσό ρέστων.",
      },
    ],
    benefitsTitle: "Γιατί έχει αξία για τους εμπόρους",
    benefits: [
      "Λιγότερη τριβή με μικρά κέρματα στο ταμείο",
      "Καλύτερη εμπειρία πελάτη χωρίς υποχρεωτική χρήση κάρτας",
      "Ιχνηλάσιμη αναφορά συναλλαγής για κάθε wallet credit",
      "Σύγχρονη fintech λειτουργία για cash-heavy καταστήματα",
      "Έτοιμο για pilot σε φούρνους, cafés, φαρμακεία και supermarkets",
    ],
    controlsTitle: "Έλεγχοι που προστατεύουν έμπορο και πλατφόρμα",
    controls: [
      "Μέγιστο επιτρεπτό ποσό ανά συναλλαγή",
      "Υποχρεωτικό receipt ID",
      "Ιχνηλασιμότητα merchant ID και operator",
      "Έλεγχος διπλής χρήσης απόδειξης",
      "AML alerts για ύποπτα ποσά",
      "Audit trail για κάθε wallet credit",
    ],
    demo: {
      title: "Προεπισκόπηση merchant console",
      sale: "Αγορά με μετρητά",
      paid: "Μετρητά που δόθηκαν",
      change: "Ρέστα σε κέρματα",
      action: "Αποστολή στο Coin Bank wallet",
      record: "Καταγραφή στο ledger",
    },
    cta: {
      title: "Σχεδιασμένο για ελεγχόμενο merchant pilot.",
      text: "Ξεκινάμε με επιλεγμένους εμπόρους, simulated POS logic και αυστηρά όρια πριν προχωρήσουμε σε πραγματικές τραπεζικές ή payment-provider συνδέσεις.",
      button: "Επόμενο: pilot dashboard",
    },
  },
};

export default function MerchantsPage() {
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];

  return (
    <main className="min-h-screen bg-[#061527] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(191,155,83,0.18),transparent_28%),radial-gradient(circle_at_75%_15%,rgba(86,178,255,0.18),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/8 px-4 py-3 backdrop-blur">
            <a href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d7b56d] text-sm font-black text-[#061527]">
                DCB
              </div>
              <div>
                <div className="text-sm font-bold">Digital Coin Bank</div>
                <div className="text-xs text-slate-300">{t.nav.badge}</div>
              </div>
            </a>

            <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="/" className="hover:text-white">
                {t.nav.home}
              </a>
              <a href="/how-it-works" className="hover:text-white">
                {t.nav.flow}
              </a>
            </div>

            <div className="flex rounded-full border border-white/10 bg-[#03101f] p-1">
              {(["en", "el"] as Lang[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setLang(item)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    lang === item
                      ? "bg-[#d7b56d] text-[#061527]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
          </header>

          <div className="grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-5 inline-flex rounded-full border border-[#d7b56d]/30 bg-[#d7b56d]/10 px-4 py-2 text-xs font-semibold text-[#f2d99c]">
                {t.hero.label}
              </div>

              <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white md:text-7xl">
                {t.hero.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#merchant-flow"
                  className="rounded-full bg-[#d7b56d] px-5 py-3 text-sm font-bold text-[#061527] shadow-lg shadow-[#d7b56d]/20"
                >
                  {t.hero.primary}
                </a>
                <a
                  href="#controls"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  {t.hero.secondary}
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-black/30">
              <div className="rounded-[1.5rem] bg-slate-50 p-5 text-[#061527]">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#2c75a3]">
                    {t.demo.title}
                  </div>
                  <div className="rounded-full bg-[#fff2d2] px-3 py-1 text-xs font-bold text-[#8a6a1f]">
                    MVP
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs text-slate-500">{t.demo.sale}</div>
                    <div className="mt-2 text-2xl font-black">EUR 9.42</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="text-xs text-slate-500">{t.demo.paid}</div>
                    <div className="mt-2 text-2xl font-black">EUR 10.00</div>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-[#d7b56d]/40 bg-[#fff6df] p-4">
                  <div className="text-xs font-semibold text-[#8a6a1f]">
                    {t.demo.change}
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <div className="text-3xl font-black">EUR 0.58</div>
                    <button className="rounded-full bg-white px-4 py-2 text-xs font-bold text-[#061527] shadow">
                      {t.demo.action}
                    </button>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl bg-[#061527] p-4 text-white">
                  <div className="text-xs text-slate-300">{t.demo.record}</div>
                  <div className="mt-2 text-2xl font-black text-[#d7b56d]">
                    +EUR 0.58
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-[10px] text-slate-300">
                    <span className="rounded-full bg-white/10 px-2 py-1">Receipt ID</span>
                    <span className="rounded-full bg-white/10 px-2 py-1">Merchant ID</span>
                    <span className="rounded-full bg-white/10 px-2 py-1">User ID</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 pb-16 md:grid-cols-3">
            {t.conceptCards.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-white/10 bg-white/8 p-6"
              >
                <h3 className="text-lg font-bold text-[#f2d99c]">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="merchant-flow" className="bg-slate-50 px-6 py-20 text-[#061527] lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="text-xs font-black uppercase tracking-[0.35em] text-[#2c75a3]">
              Merchant flow
            </div>
            <h2 className="mt-3 text-4xl font-black">{t.flowTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{t.flowSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <div key={step} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#061527] text-sm font-black text-[#d7b56d]">
                  {index + 1}
                </div>
                <p className="mt-5 font-bold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-[#061527] lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black">{t.methodsTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.methods.map((method) => (
              <div key={method.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
                <div className="mb-4 inline-flex rounded-full bg-[#fff2d2] px-3 py-1 text-xs font-bold text-[#8a6a1f]">
                  {method.tag}
                </div>
                <h3 className="text-xl font-black">{method.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{method.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="controls" className="bg-[#061527] px-6 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <div className="text-xs font-black uppercase tracking-[0.35em] text-[#d7b56d]">
              Merchant value
            </div>
            <h2 className="mt-3 text-4xl font-black">{t.benefitsTitle}</h2>
            <div className="mt-8 grid gap-3">
              {t.benefits.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/8 p-4 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-black uppercase tracking-[0.35em] text-[#7cc7ff]">
              Compliance-aware
            </div>
            <h2 className="mt-3 text-4xl font-black">{t.controlsTitle}</h2>
            <div className="mt-8 grid gap-3">
              {t.controls.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/8 p-4 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 text-[#061527] lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-xl shadow-slate-200">
          <h2 className="text-4xl font-black">{t.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            {t.cta.text}
          </p>
          <a
            href="/how-it-works"
            className="mt-8 inline-flex rounded-full bg-[#061527] px-6 py-3 text-sm font-bold text-white"
          >
            {t.cta.button}
          </a>
        </div>
      </section>
    </main>
  );
}
