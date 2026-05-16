const transferMethods = [
  {
    title: "POS integration",
    description:
      "A future merchant POS connection can calculate coin change and prepare a Coin Bank transfer automatically.",
  },
  {
    title: "QR / wallet code",
    description:
      "The customer can show a wallet code so the merchant can route the change to the right Coin Bank wallet.",
  },
  {
    title: "Merchant manual entry",
    description:
      "For the MVP demo flow, the merchant can enter the receipt details, change amount, and customer identifier manually.",
  },
];

const processSteps = [
  "Customer pays with cash",
  "Merchant calculates change",
  'Customer requests "Send it to my Coin Bank"',
  "Merchant enters or scans the customer identifier",
  "Wallet receives the change",
  "Customer can save or later invest",
];

const complianceItems = [
  "Receipt ID",
  "Merchant ID",
  "User ID",
  "Timestamp",
  "AML threshold logic",
  "Audit trail",
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#061528] text-white">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 py-8 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8fd3ff] text-sm font-bold text-[#061528]">
              DCB
            </div>
            <span className="text-sm font-semibold tracking-wide text-white">
              Digital Coin Bank
            </span>
          </div>
          <span className="hidden rounded-full border border-[#8fd3ff]/30 px-4 py-2 text-sm text-[#bfe7ff] sm:inline-flex">
            How it works
          </span>
        </header>

        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="inline-flex w-fit rounded-full border border-[#8fd3ff]/30 bg-[#8fd3ff]/10 px-4 py-2 text-sm font-medium text-[#bfe7ff]">
              Post-purchase coin change flow
            </div>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
                How Digital Coin Bank Works
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#c9d8e8] sm:text-xl">
                The customer pays with cash first. Digital Coin Bank begins
                after that purchase, when the merchant needs to return coin
                change.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-base leading-8 text-[#c9d8e8]">
                At MVP stage, this is not Apple Pay and not a card payment
                flow. The customer does not pay through the app. The merchant
                sends only the coin change digitally to the customer&apos;s Coin
                Bank wallet.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/30">
            <div className="rounded-[1.5rem] bg-[#f6fbff] p-6 text-[#061528]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                Example transfer
              </p>
              <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#60758a]">Cash purchase</p>
                    <h2 className="mt-1 text-3xl font-semibold">EUR 9.42</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#60758a]">Coin change</p>
                    <p className="mt-1 text-2xl font-semibold text-[#11618f]">
                      EUR 0.58
                    </p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl bg-[#eaf6ff] p-4">
                  <p className="text-sm font-medium text-[#29465f]">
                    Sent to Coin Bank wallet
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#60758a]">
                    Receipt ID R-2048 - Merchant ID M-1182 - User ID U-3921
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#061528] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          <section>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                Transfer methods
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-normal">
                Three ways merchants can send coin change.
              </h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {transferMethods.map((method) => (
                <article
                  className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                  key={method.title}
                >
                  <h3 className="text-xl font-semibold">{method.title}</h3>
                  <p className="mt-4 leading-7 text-[#526a80]">
                    {method.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  Step by step
                </p>
                <h2 className="mt-4 text-3xl font-semibold">
                  From cash payment to digital wallet balance.
                </h2>
                <p className="mt-5 leading-7 text-[#526a80]">
                  The MVP keeps payment behavior familiar while replacing loose
                  coins with a traceable wallet credit.
                </p>
              </div>
              <div className="grid gap-4">
                {processSteps.map((step, index) => (
                  <div
                    className="flex gap-4 rounded-2xl bg-[#f5f9fc] p-4"
                    key={step}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#061528] text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <p className="self-center font-medium text-[#29465f]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-[#061528] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8fd3ff]">
                MVP boundary
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Digital Coin Bank moves change, not the original payment.
              </h2>
              <p className="mt-5 leading-7 text-[#c9d8e8]">
                The merchant already received cash from the customer. Digital
                Coin Bank records and routes the coin change portion into the
                wallet, using demo-only logic until real providers are approved.
              </p>
            </div>

            <div className="rounded-3xl border border-[#dce7f0] bg-white p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                Compliance basics
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Every change transfer should be traceable.
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {complianceItems.map((item) => (
                  <div
                    className="rounded-2xl border border-[#dce7f0] bg-[#f5f9fc] p-4 font-medium text-[#29465f]"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
