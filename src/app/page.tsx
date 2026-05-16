const steps = [
  {
    title: "Cash purchase",
    description:
      "The customer pays normally with cash at a participating store.",
  },
  {
    title: "Change calculated",
    description:
      "The merchant enters the receipt ID, purchase amount, and coin change owed.",
  },
  {
    title: "Digital change sent",
    description:
      "Instead of handing back coins, the merchant sends the change to the customer's Coin Bank wallet.",
  },
];

const customerBenefits = [
  "Keep small cash change organized in one digital wallet.",
  "Build savings from everyday purchases without changing payment habits.",
  "Track receipt IDs, merchant details, and wallet activity in one place.",
];

const merchantBenefits = [
  "Reduce coin handling at the counter.",
  "Offer a modern post-purchase experience while still accepting cash.",
  "Prepare for cleaner reconciliation with merchant IDs and receipt trails.",
];

const complianceSignals = [
  "KYC-ready customer profiles",
  "AML alert workflows",
  "Wallet freeze logic",
  "Audit logs",
  "Receipt and merchant IDs",
  "Tax traceability",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#061528] text-white">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 py-8 sm:px-8 lg:px-12">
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
            Cash-first fintech MVP
          </span>
        </header>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-8">
            <div className="inline-flex w-fit rounded-full border border-[#8fd3ff]/30 bg-[#8fd3ff]/10 px-4 py-2 text-sm font-medium text-[#bfe7ff]">
              Coin change, upgraded for digital savings
            </div>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
                Turn physical coin change into digital savings and
                micro-investments.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#c9d8e8] sm:text-xl">
                Digital Coin Bank starts after a cash purchase. The customer
                still pays with cash, and the merchant sends the coin change
                digitally to the customer&apos;s Coin Bank wallet.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                className="rounded-full bg-[#8fd3ff] px-6 py-3 text-sm font-semibold text-[#061528] shadow-lg shadow-[#8fd3ff]/20"
                type="button"
              >
                Explore the MVP flow
              </button>
              <button
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white"
                type="button"
              >
                View compliance model
              </button>
            </div>
            <p className="max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-[#b7c8da]">
              MVP clarity: Digital Coin Bank is not Apple Pay and not a payment
              card. The first flow does not process customer payments through
              the app.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/30">
            <div className="rounded-[1.5rem] bg-[#f6fbff] p-6 text-[#061528]">
              <div className="flex items-center justify-between border-b border-[#dceaf5] pb-5">
                <div>
                  <p className="text-sm font-medium text-[#557089]">
                    Coin Bank wallet
                  </p>
                  <h2 className="mt-1 text-3xl font-semibold">EUR 18.42</h2>
                </div>
                <span className="rounded-full bg-[#e6f6ff] px-3 py-1 text-xs font-semibold text-[#11618f]">
                  Demo balance
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Fresh Market Athens</p>
                    <p className="font-semibold text-[#11618f]">+EUR 0.58</p>
                  </div>
                  <p className="mt-2 text-sm text-[#60758a]">
                    Receipt ID R-2048 - Merchant ID M-1182
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#eaf6ff] p-4">
                    <p className="text-sm text-[#60758a]">Savings</p>
                    <p className="mt-2 text-2xl font-semibold">72%</p>
                  </div>
                  <div className="rounded-2xl bg-[#eef2f6] p-4">
                    <p className="text-sm text-[#60758a]">Investments</p>
                    <p className="mt-2 text-2xl font-semibold">Future</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#dceaf5] p-4">
                  <p className="text-sm font-semibold text-[#29465f]">
                    Compliance status
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#60758a]">
                    Demo-only KYC readiness, AML signals, audit logs, and wallet
                    controls for future regulated workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-6 py-20 text-[#061528] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl space-y-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
              How it works
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal">
              A post-purchase flow for cash transactions.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                className="rounded-3xl border border-[#dce7f0] bg-white p-6 shadow-sm"
                key={step.title}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#061528] text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-7 text-[#526a80]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl bg-[#061528] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8fd3ff]">
                Customers
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Benefits for customers
              </h2>
              <ul className="mt-6 space-y-4 text-[#c9d8e8]">
                {customerBenefits.map((benefit) => (
                  <li className="rounded-2xl bg-white/5 p-4" key={benefit}>
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-[#dce7f0] bg-white p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                Merchants
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Benefits for merchants
              </h2>
              <ul className="mt-6 space-y-4 text-[#526a80]">
                {merchantBenefits.map((benefit) => (
                  <li className="rounded-2xl bg-[#f5f9fc] p-4" key={benefit}>
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="rounded-[2rem] border border-[#dce7f0] bg-white p-8 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1f7fb2]">
                  Compliance-aware infrastructure
                </p>
                <h2 className="mt-4 text-3xl font-semibold">
                  Built to model regulated money movement before real providers
                  are connected.
                </h2>
                <p className="mt-5 leading-7 text-[#526a80]">
                  This first version should stay demo-only while making room for
                  future customer, merchant, admin, and compliance roles.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {complianceSignals.map((signal) => (
                  <div
                    className="rounded-2xl border border-[#dce7f0] bg-[#f5f9fc] p-4 font-medium text-[#29465f]"
                    key={signal}
                  >
                    {signal}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div className="rounded-3xl bg-[#dff3ff] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#11618f]">
                Future investment features
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Micro-investments are a future layer, not live execution.
              </h2>
              <p className="mt-5 leading-7 text-[#38566f]">
                Digital Coin Bank can later route accumulated change toward
                customer-selected savings goals or investment preferences. For
                now, the homepage presents the concept without connecting real
                banking APIs, KYC providers, or investment execution.
              </p>
            </div>

            <div className="rounded-3xl bg-[#061528] p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8fd3ff]">
                Call to action
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Start with a safe, demo-first MVP.
              </h2>
              <p className="mt-5 leading-7 text-[#c9d8e8]">
                Validate the post-cash-purchase change flow, merchant entry
                screens, wallet records, and compliance traceability before
                adding payments, authentication, or a database.
              </p>
              <button
                className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#061528]"
                type="button"
              >
                Plan the first MVP screen
              </button>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
