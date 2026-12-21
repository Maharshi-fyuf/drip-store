# DRIP Store

A Next.js storefront prototype with a product feed, filter UI, and Supabase-backed sign-in. The profile and recent-order panel show sample data.

## Run locally

Use Node.js 20.9+ and npm. From the repository root:

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To use the Supabase auth routes, put your project URL and public anon key in an untracked `.env.local` file:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_public_anon_key
```

Use a development Supabase project. Never put a service-role key in a `NEXT_PUBLIC_` variable.

## Try the checkout demo

Open the storefront, scroll to **Checkout demo**, and click **Simulate checkout**. The demo shows a confirmation screen without asking for card or billing details. It does not charge money, create an order, or contact a payment processor.

## Checks

```bash
npm run lint
npm run build
```
