# Project memory

## Product intent & audience

- **Delivio** — mobile e-commerce app UI (Amazon/Flipkart-like) whose differentiator is **Scheduled Delivery**: customers pick an exact date + time slot per order.
- Scope so far is a high-fidelity, clickable design mockup rendered in a 390×844 phone frame; demo data lives in memory only (resets on reload). Persistence to a database was offered but not yet requested.
- Two user roles: Customer (full shopping → checkout → tracking flow) and Admin (dashboard, product management, slot management).
- Target: 14 screens — onboarding, auth, home, listing, details, cart, scheduled delivery (hero), checkout, confirmation, orders/tracking, reschedule sheet, profile, admin dashboard/products/slots.

## Brand personality & voice

- Clean, friendly, trustworthy; tagline: "Shop now. Receive on your time."
- Voice implied by UI: helpful, reassuring (e.g., "Free rescheduling until 6 hours before your slot", "Your order arrives Sat, 14 Dec, 3–6 PM").

## Visual design & UX direction

- Colors: primary deep indigo `#4F46E5`; accent warm orange `#F97316` (CTAs, offers, "almost full" tags); green success; red error; background off-white `#F8FAFC`; slate text.
- Typography: Inter or Poppins, bold headings / regular body, clear hierarchy.
- 16px rounded cards, soft shadows, generous white space, light + dark mode ready (profile includes dark-mode toggle).
- Consistent line icons (lucide-react per `.bolt/prompt`), bottom nav (Home, Categories, Cart w/ badge, Orders, Profile), min 48px tap targets, AA contrast.
- Key patterns built: 14-day horizontal calendar strip with greyed unavailable dates; slot chip grid (9–12, 12–3, 3–6, 6–9) with states available/selected/almost-full ("2 left")/full-strikethrough; Free/Express/Weekend badges; slot summary card with edit; split-delivery toggle; delivery instructions box; 6-hour cutoff note.
- Persistent "Deliver on [date]" slot chip across Home, Cart, Checkout, product page.
- Checkout is a 4-step stepper (Address, Slot, Payment, Review) with expandable UPI/card forms.
- Empty states, loading skeletons, and error states (out of stock, slot filled, payment failed) are part of the spec.
- Reschedule reuses the calendar/slot grid in a bottom sheet with cutoff warning.

## Decisions, constraints & rationale

- Built with vite-react, Tailwind, React hooks, lucide-react only (per `.bolt/prompt` global instructions; `@/` path alias in use).
- Auth screens include Customer/Admin toggle, OTP option, social login — mockup only; no real credentials anywhere (none stored).
- Admin dashboard uses a dark header to visually separate admin from customer flows; slot-capacity heatmap color-coded by load.
- Reschedule/Cancel disabled with tooltip after the cutoff time in tracking.
- Fixed bottom confirm bars used on slot and product-detail screens; a few layout/overlap fixes were applied (banner overlap on slot screen, duplicated home-indicator on Cart) and typecheck/lint/build verified clean.

## Open questions & assumptions

- Persistence: should orders/products/slots be wired to a database, or remain an in-memory mockup?
- Dark mode built into profile toggle — final tokens for dark palette not yet specified.
- Slot capacity rules (how many orders per slot, Express fee amount) are demo values pending real configuration.
- Payment integrations (UPI, card, wallet, COD) are UI-only forms; backend chosen later.