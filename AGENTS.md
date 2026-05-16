<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Digital Coin Bank Project Instructions

Project name: Digital Coin Bank.

Digital Coin Bank is a fintech website and web platform, not a simple static page.

## Product Concept

Digital Coin Bank converts physical coin change from cash purchases into digital wallet savings and micro-investments. The customer pays with cash at a store, and instead of receiving coin change, the merchant sends the change digitally to the customer's Coin Bank wallet.

The website and product flow start after a cash purchase, when the merchant needs to return change.

## Product Rules

- This is not Apple Pay at the MVP stage.
- The customer does not pay through the app in the first flow.
- The MVP must support future customer, merchant, and admin/compliance roles.
- The system must be compliance-aware, including KYC, AML alerts, wallet freeze logic, audit logs, receipt IDs, merchant IDs, and tax traceability.
- The UI must be in English first, with future Greek language support.
- Internal code, filenames, variables, and comments must be in English.
- Do not add real payments, real banking APIs, real investment execution, or real KYC providers yet. Use simulated/demo logic only until instructed.
- Do not create a database yet unless instructed.
- Do not add Stripe, login, or authentication yet unless instructed.
- Keep changes small, safe, and easy to review.

## Design Direction

- Use a premium fintech, neobank-inspired design style.
- Prefer deep navy, white, soft blue, and light grey.
- Use clean cards, modern dashboards, and responsive layouts.
- The experience should feel trustworthy, polished, and compliance-aware.

## Technical Rules

- Use Next.js App Router.
- Use TypeScript.
- Use Tailwind CSS.
- Keep components modular.
- Avoid overcomplicating the first version.
- Do not delete important setup files.
- Before making large changes, explain the plan.
