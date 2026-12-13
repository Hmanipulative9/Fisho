# QA Test Plan & AI Code Audit — Protein Lovers

This document captures the manual QA verification matrix and edge-case audit for **Protein Lovers**, focusing on functional flows, API contracts, auth boundaries, and common AI-generated code risks.

---

## 1. Storefront & Cart QA Cases

| ID | Area | Scenario | Expected Result |
| :--- | :--- | :--- | :--- |
| PL-UI-01 | Catalog | Load `/` with Supabase configured vs. `isMockMode` | Products render cleanly in both live and mock modes without uncaught runtime errors. |
| PL-UI-02 | Product Detail | Navigate to `/fish/[id]` with a valid and invalid ID | Valid ID displays image, price, weight, and stock state; invalid ID degrades gracefully. |
| PL-UI-03 | Cart State | Add item, increment/decrement quantity, remove item, reload | `cart-context` updates line totals and `cartTotal` accurately. |

---

## 2. Checkout & `POST /api/orders` API QA Cases

| ID | Scenario | Input / Condition | Expected / Observed Behavior |
| :--- | :--- | :--- | :--- |
| PL-API-01 | Missing required fields | Empty `customerName`, `customerPhone`, `address`, or empty `items` array | Returns HTTP `400` with validation error message. |
| PL-API-02 | XSS / HTML injection | `<script>alert(1)</script>` inside `customerName` or `address` | HTML tags are stripped via regex sanitization before DB insert and email rendering. |
| PL-API-03 | Mock product ID handling | Item ID prefixed with `mock-` | `fish_id` is stored as `null` in `order_items` while preserving `fish_name`, `quantity`, and `price_at_order`. |
| PL-API-04 | Email failure isolation | Invalid/missing `SMTP_USER` or `SMTP_PASS` | Order creation does not fail if Nodemailer throws; error is logged asynchronously. |

---

## 3. Admin Portal & Security Audit Findings

| Finding ID | Area | Observation (AI-Generated Code Audit) | Recommended Remediation |
| :--- | :--- | :--- | :--- |
| PL-AUD-01 | `src/app/api/orders/route.ts` | `totalPrice` is read directly from the client JSON payload instead of being recomputed from authoritative `fish` prices in Supabase. | Look up `fish.price` server-side by `item.id` and compute `totalPrice` on the server. |
| PL-AUD-02 | `src/app/api/orders/route.ts` | Generic `catch` block returns HTTP `200` with `{ success: true, isMock: true }` on any internal error, which can mask real production DB failures. | Restrict mock fallback strictly to explicit `isMockMode` configuration and return HTTP `500` on real DB errors. |
| PL-AUD-03 | `src/app/admin/login/page.tsx` | Supports a `localStorage` demo flag (`protin_lovers_admin_session`) alongside Supabase Auth. | Gate demo credentials behind a development/demo env flag so production builds rely solely on Supabase Auth + RLS. |

---

## 4. Regression Checklist Before Release

- [ ] Verify `/` and `/fish/[id]` render without console errors.
- [ ] Submit a checkout order with valid inputs and confirm redirect to `/order-confirmed`.
- [ ] Verify empty/malformed `/api/orders` requests return HTTP `400`.
- [ ] Verify admin catalog create/edit flow with image cropper updates inventory correctly.
