# Protein Lovers (প্রোটিন লাভার্স)

An AI-assisted full-stack seafood e-commerce web application built with **Next.js 16 (App Router)**, **TypeScript**, **Supabase**, and **Nodemailer**.

**Live Demo:** [protein-lovers.vercel.app](https://protein-lovers.vercel.app)

---

## Overview & Key Features

- **Bilingual Storefront (`/`, `/fish/[id]`):** Product browsing, detailed fish pages, and interactive shopping cart backed by React Context (`src/context/cart-context.tsx`).
- **Checkout & Order API (`/checkout`, `/order-confirmed`, `POST /api/orders`):** Customer order placement with input sanitization, Supabase persistence (`orders` & `order_items`), and background email notifications via Nodemailer.
- **Resilient Demo / Fallback Mode (`src/lib/supabase.ts`):** Automatically detects missing or placeholder Supabase credentials (`isMockMode`) so the storefront remains inspectable during local demos.
- **Admin Dashboard (`/admin/*`):**
  - `/admin/login` — Admin authentication (Supabase Auth + local demo fallback)
  - `/admin/fish`, `/admin/fish/new`, `/admin/fish/[id]/edit` — Catalog management with client-side image cropping (`react-easy-crop`)
  - `/admin/orders` — Order review and status workflow (`New`, `Preparing`, `Delivered`)
  - `/admin/settings` — Storefront contact & social link configuration
- **Database Schema & RLS (`supabase/schema.sql`):** PostgreSQL schema for `fish`, `orders`, and `order_items` with Row Level Security (RLS) policies separating public read/insert access from authenticated admin access.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, `lucide-react` |
| Backend / DB | Supabase (`@supabase/supabase-js`, PostgreSQL + RLS) |
| Email | Nodemailer (SMTP notifications on new orders) |
| Media | `react-easy-crop` (`src/lib/crop-image.ts`) |

---

## AI-Assisted Engineering & QA Perspective

This project was built using **AI-assisted full-stack engineering** (prompt-driven scaffolding, iterative component generation, and AI-guided Supabase/API wiring) combined with **manual QA review** to identify edge cases typical of AI-generated code:

1. **Input Sanitization Verification:** Verified that `POST /api/orders` strips HTML tags from `customerName`, `customerPhone`, and `address` and rejects empty payloads with HTTP `400`.
2. **Mock Fallback vs. Production Integrity Audit:** Identified that `POST /api/orders` currently accepts `totalPrice` from the request body and falls back to `{ success: true, isMock: true }` inside its `catch` block—documented as a high-priority hardening item in [docs/QA_TEST_PLAN.md](docs/QA_TEST_PLAN.md).
3. **Auth Boundary Review:** Audited `/admin/login` (`localStorage` demo session vs. Supabase session) and `supabase/schema.sql` RLS rules.

See the full QA matrix in [docs/QA_TEST_PLAN.md](docs/QA_TEST_PLAN.md).

---

## Project Structure

```text
├── public/                 # Static assets and sample fish imagery
├── src/
│   ├── app/
│   │   ├── admin/          # Admin login, catalog CRUD, orders, settings
│   │   ├── api/orders/     # Order creation & email notification route
│   │   ├── checkout/       # Checkout form & order submission
│   │   ├── fish/[id]/      # Product detail page
│   │   └── order-confirmed/# Order confirmation view
│   ├── context/            # Cart state provider
│   └── lib/                # Supabase client, image cropper, utilities
└── supabase/
    └── schema.sql          # Tables and Row Level Security policies
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables** in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SMTP_USER=your_smtp_email
   SMTP_PASS=your_smtp_app_password
   ADMIN_NOTIFY_EMAIL=optional_override_recipient
   ```
3. **Initialize database (optional for live DB mode):** Run `supabase/schema.sql` in the Supabase SQL Editor. Without Supabase credentials, the app runs in `isMockMode`.
4. **Run the development server:**
   ```bash
   npm run dev
   ```
