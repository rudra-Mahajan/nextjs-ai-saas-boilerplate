# nextjs-ai-saas-boilerplate

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
  <img src="https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white" />
</p>

Production-ready **multi-tenant AI SaaS starter** engineered with **Next.js App Router, TypeScript, PostgreSQL (Prisma), Stripe subscriptions, and metered OpenAI API credit billing**.

## Key Features
- **Multi-Tenant Workspaces:** Organization-scoped role permissions (`OWNER`, `ADMIN`, `MEMBER`).
- **Metered AI Credit Ledger:** Atomic credit reservations, token-usage settlement, and overdraft protection.
- **Stripe Billing Integration:** Plan tier upgrades (`free`, `pro`, `scale`) and idempotent webhook processing.
- **Type-Safe Streaming Route:** Ready-to-connect OpenAI streaming completion endpoint with quota guards.

## Project Structure
```
├── prisma/schema.prisma       # PostgreSQL multi-tenant + ledger models
├── src/
│   ├── lib/credits.js         # Atomic AI credit metering & plan quotas
│   ├── lib/stripeWebhook.js   # Idempotent Stripe subscription sync
│   └── app/api/ai/route.ts    # Next.js App Router streaming endpoint
└── tests/run.js               # Unit tests for billing & credit ledger
```

## Quick Start
```bash
npm test
```
