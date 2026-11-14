---
tags: [secondhand, sdlc]
updated: 2026-11-14
---
# SecondHand — Software Development Life Cycle

**Model:** Agile (2-week sprints) inside a phased SDLC. Solo founder + Claude as pair programmer.
**Stack:** React Native + Expo (TypeScript), Expo Router, Supabase (Postgres, Auth, Storage, Edge Functions, Realtime), Stripe Connect (payments, held funds, payouts), Claude API (listing assistant, dispute triage), Sentry, PostHog (after consent), EAS Build/Submit.
**Design:** [Figma — SecondHand iOS Wireframes v0.1](https://www.figma.com/design/FgZEzoXC2WswWKNJAROfKu)

---

## Phase 1 — Planning & Discovery (Week 0–1)
- Problem: Vinted/Depop users suffer unfair disputes, hidden fees, broken search, no community (see [[01_Research_Competitor_Gaps]]).
- Target users: UK 18–35 buyers/sellers; side-hustle resellers; parents (kids’ size-up).
- Launch market: UK, city-first (Manchester).
- Business model: **one buyer fee shown upfront** — currently 5% (VAT-inclusive) **plus a small fixed minimum (amount TBD from the unit economics sheet)**, so cheap items don't lose money on card processing. Fee values live in one server-side config. Sellers keep 100% of their price. **Community share** — a % of fee revenue (not profit) paid quarterly to active members (hosts, fair reviewers, sellers).
- Success metrics (first 6 months): 2k listings, 500 orders, dispute resolution < 24h median, App Store rating ≥ 4.6, D30 retention ≥ 25%.
- Deliverables: this doc, research, Figma wireframes, Claude build prompt, LOG.

## Phase 2 — Requirements
### Functional (MVP = must)
| ID | Requirement | Priority |
|---|---|---|
| F1 | Sign up / log in (Apple, Google, email), onboarding with sizes & fit profile | Must |
| F2 | Seller verification via Stripe Connect Express onboarding (KYC). Stripe Identity only as an extra check for high-value or flagged sellers (costs per check) | Must |
| F3 | Create listing with up to 10 photos; AI assistant pre-fills title, brand, category, colour, size, condition, price range | Must |
| F4 | Required measurements per category; listing-strength meter | Must |
| F5 | Feed: For you / Following / Near me | Must |
| F6 | Search with hard filters + **Exact matches only**, saved searches with alerts | Must |
| F7 | Item page with **all-in price breakdown** | Must |
| F8 | Offers + messaging (realtime) | Must |
| F9 | Checkout: Apple Pay / card via Stripe; delivery: locker, home, local meet-up | Must |
| F10 | Shipping labels + tracking (Royal Mail / InPost / Evri APIs) | Must |
| F11 | Funds held until confirmation. Tracked parcels: auto-confirm 2 days after the carrier's "delivered" scan. Untracked parcels: buyer prompted, auto-confirm N days after expected delivery. Meet-ups: confirmed at handover (QR/code scan), no auto-confirm. (N TBD) | Must |
| F12 | Disputes: evidence locker, both-sides reply, human decision (**target** < 24h, actual times published monthly), one appeal | Must |
| F13 | Seller hub: wallet, **free standard payouts**, optional instant payout with its cost shown upfront, clear "pending until" dates, seller health stats | Must |
| F14 | Reviews (both directions), reporting, blocking | Must |
| F15 | Community: Scenes (join/follow), meetups/swap events | Should |
| F16 | Community share dashboard & quarterly payouts | Should |
| F17 | Bulk tools / import from Vinted & Depop (CSV / link) | Could |
| F18 | Authenticity check for high-value brands | Later |
| F19 | Android release | Should (same codebase) |
| F20 | Listing & photo moderation (nudity, prohibited items, counterfeits): automated pre-screen + report queue + human review; every action states the rule and offers an appeal | Must |

### Non-functional
- Performance: feed first paint < 1.5s on 4G; image CDN with thumbnails.
- Security: RLS on every Supabase table, no card data stored (Stripe), secrets in EAS/Supabase vault, OWASP MASVS L1.
- Privacy/legal (UK): UK GDPR, DMCC Act 2024 drip-pricing rules (all-in prices), Consumer Rights for traders, HMRC platform reporting (DAC7-style) for high-volume sellers, App Store guidelines. **Analytics (PostHog) only after consent**; Sentry with no PII.
- Accessibility: WCAG 2.2 AA, Dynamic Type, VoiceOver labels.
- Reliability: 99.5% uptime; daily DB backups.

## Phase 3 — Design
- **UX:** 8 core screens in Figma (Home, Search, Item, Sell, Checkout, Order/Dispute, Community, Profile). Style is deliberately clean/minimal — branding comes later.
- **Design tokens:**
  - Colour: `bg/default`, `bg/surface`, `bg/inverse`, `bg/accent-subtle`, `text/primary|secondary|on-inverse|accent`, `border/default`.
  - **To add in Figma** (code bans hard-coded spacing/type): `space/1–8` (4pt scale), `radius/sm|md|lg|full`, `type/display|title|body|label|caption` (Inter, size + line height + weight).
  - Components: Button, Chip, Listing Card, Tab Bar, Status Bar.
- **Architecture:**
  ```
  Expo app (RN, TS, Expo Router, TanStack Query, Zustand)
     │  supabase-js (auth, db, storage, realtime)
     ▼
  Supabase ── Postgres (RLS) ── Storage (photos) ── Edge Functions
     │                                   ├─ ai-listing (Claude vision)
     │                                   ├─ dispute-triage (Claude)
     │                                   ├─ stripe-webhooks / payouts
     │                                   └─ shipping-labels & tracking
     ▼
  Stripe Connect (Express accounts, held funds, Identity)
  ```
- **Data model (core tables):** `profiles`, `fit_profiles`, `listings`, `listing_photos`, `measurements`, `offers`, `conversations`, `messages`, `orders`, `order_events` (state history), `cancellations`, `returns`, `meetup_handovers`, `shipments`, `tracking_events`, `disputes`, `dispute_evidence`, `appeals`, `reviews`, `reports`, `blocks`, `moderation_actions`, `scenes`, `scene_members`, `events`, `saved_searches`, `push_tokens`, `notifications`, `notification_prefs`, `consents`, `payouts`, `fee_config`, `community_share_ledger`, `admin_roles`.
- **Order state machine:**
  ```
  Main:      pending_payment → paid → shipped → delivered → (confirmed | disputed) → completed | refunded
  Cancel:    paid → cancelled                      (buyer or seller, before shipping; full refund)
  Expiry:    paid → expired                        (seller doesn't ship within N days; auto-refund)
  Return:    delivered|confirmed → return_requested → return_shipped → returned → refunded
  Meet-up:   paid → handover_pending → handed_over (QR/code scan) → completed
  Dispute:   disputed → under_review → resolved_buyer | resolved_seller | partial
  Appeal:    resolved_* | partial → appeal_review → final (one appeal per side)
  ```
  Timers (values TBD): ship-by deadline N days; auto-confirm 2 days after tracked delivery; untracked auto-confirm N days after expected delivery; return window; dispute reply window.

## Phase 4 — Development (sprints)
| Sprint | Goal |
|---|---|
| S0 | Repo, Expo + TS, ESLint/Prettier, CI (GitHub Actions), Supabase project, first `profiles` migration (+ RLS + pgTAP), design tokens in code |
| S1 | Auth, onboarding, profiles, fit profile |
| S2 | Create listing + photo upload + AI listing assistant + measurements |
| S3 | Feed, search with exact filters, item page with all-in price |
| S4 | Messaging + offers (realtime) + **basic push notifications** (messages, offers) |
| S5 | Stripe Connect: checkout, held funds, seller onboarding, payouts |
| S6 | Shipping labels, tracking, delivery confirmation, auto-confirm, cancel/expiry/meet-up paths |
| S7 | Disputes + returns + appeals + evidence locker + admin review console (web) |
| S8 | Reviews, reporting, blocking, listing/photo moderation (F20), full notification matrix & preferences |
| S9 | Community: scenes, events, community share ledger |
| S10 | Polish, accessibility, performance, beta (TestFlight) |

Definition of Done: code reviewed (Claude + self), tests pass, RLS policy written, analytics event added, LOG.md updated.

## Phase 5 — Testing
- Unit: Jest + React Native Testing Library (fee maths incl. minimum fee, state machine, filters).
- Integration: Supabase local + pgTAP for RLS; Stripe test mode webhooks.
- E2E: Maestro flows (sign-up → list → buy → ship → confirm → payout; cancel; expiry; return; meet-up; dispute + appeal path).
- Beta: TestFlight with 50 Manchester users from 2–3 scenes; feedback form in-app.
- Security: dependency audit, RLS pen-test checklist.

## Phase 6 — Deployment
- EAS Build → TestFlight → App Store (iOS first; Android via Play internal testing).
- Environments: `dev`, `staging`, `prod` (separate Supabase + Stripe accounts).
- OTA updates with EAS Update for JS-only fixes; store releases for native changes.
- Launch: Manchester swap meet + scene hosts seeded before public launch.

## Phase 7 — Maintenance & Growth
- Monitoring: Sentry, PostHog funnels (consented users only), Supabase logs, dispute SLA dashboard.
- Support rota: AI triage → human decision; publish monthly fairness report (disputes, outcomes, times).
- Roadmap: Android, authenticity checks, crosslisting import, more cities, web app.

## Risks
| Risk | Mitigation |
|---|---|
| Cold start (no supply) | City-first, import from other apps, scene hosts |
| Human support cost / solo capacity | < 24h is a *target*, not a guarantee; AI triage, community moderators paid via share, publish actual times |
| Low-value orders lose money | Fixed minimum fee; model in unit economics sheet |
| Fraud / fakes | KYC via Connect, held funds, evidence locker, F20 moderation |
| Regulation (fees, tax reporting) | All-in pricing by design, Stripe tax reporting |
