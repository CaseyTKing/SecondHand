---
tags: [secondhand, docs, checklist]
updated: 2026-11-13
---
# SecondHand — Documentation & Launch Checklist

What's missing from the plan so far, grouped by when you need it. ✅ = exists already.
Not legal advice — get the legal/compliance items checked by a solicitor before launch.

## 1. Product & planning
- ✅ Competitor research — [[01_Research_Competitor_Gaps]]
- ✅ SDLC / requirements / sprints — [[02_SDLC]]
- ✅ Decision & progress log — [[LOG]]
- [ ] **User stories with acceptance criteria** per requirement (F1–F19) — Claude builds better against "Given/When/Then" than one-line requirements
- [ ] **Personas** (casual clearer-outer, side-hustle reseller, parent, scene host)
- [ ] **User flows** for every money path: list → offer → buy → ship → confirm → payout; cancel; non-ship; return; dispute; appeal; meet-up
- [ ] **Unit economics sheet** — 5% fee vs Stripe processing, Connect, Identity, payouts, Claude API, Supabase, support time, VAT on the fee, community share %
- [ ] **Launch / go-to-market plan** for Manchester (scene hosts, swap meet, seeding supply)
- [ ] **Name & trademark check** (UK IPO search, domain, App Store name, social handles)

## 2. Technical docs (live in the repo `/docs`)
- [ ] `CLAUDE.md` — standing rules for Claude Code (Sprint 0 creates it)
- [ ] **ADRs** (`docs/adr/`) — stack choice, Stripe charge type, search approach, monorepo
- [ ] **Data model / ERD** + **RLS matrix** (who can read/write each table)
- [ ] **Order & dispute state machine** spec incl. cancel, expiry, returns, meet-ups, timers
- [ ] **Edge Function / API contracts** (inputs, outputs, errors, idempotency)
- [ ] **Environments & secrets** doc (dev/staging/prod, where each key lives, rotation)
- [ ] **Threat model** (fraud, account takeover, fake listings, chat scams/off-platform payment, scraping)
- [ ] **Analytics tracking plan** (event names, properties, funnels; no PII)
- [ ] **Notification matrix** (event → push / email / in-app, user controls)
- [ ] **Release process** (EAS Build/Update rules, versioning, store submission checklist)
- [ ] **Runbooks**: incident response, Stripe webhook failures, backup & restore drill
- [ ] `CONTRIBUTING.md` / coding standards (useful even solo — Claude follows it)

## 3. Legal & policies (in-app + website — needed before beta with real money)
- [ ] **Terms of Service** (platform role: you're a marketplace, not the seller)
- [ ] **Privacy Policy** + **Cookie/analytics consent** (PostHog, Sentry)
- [ ] **Community Guidelines** (behaviour, scams, off-platform payments)
- [ ] **Prohibited & restricted items policy** (counterfeits, used underwear, etc.)
- [ ] **Buyer & seller protection policy** — what's covered, timings, evidence needed
- [ ] **Dispute & appeals policy** (your <24h promise, what "human review" means)
- [ ] **Fees policy** (5% all-in, VAT, postage, payouts) — matches DMCC drip-pricing rules
- [ ] **Moderation & enforcement policy** (rules → actions → appeals) — your edge vs Vinted
- [ ] **Community share T&Cs** — eligibility, %, tax treatment for recipients (get advice: it may be taxable income/need reporting)
- [ ] **Returns/refunds** — C2C vs business sellers (Consumer Rights Act applies to traders)
- [ ] **Accessibility statement**

## 4. Compliance (UK)
- [ ] **ICO registration** (data protection fee) + **DPIA** (ID verification, AI on photos, location for "Near me")
- [ ] **Record of processing** + **data retention schedule** (messages, evidence, ID data, deleted accounts)
- [ ] **Online Safety Act 2023** — user-to-user service (chat, listings, scenes): illegal-content risk assessment, reporting & complaints process, terms that explain it
- [ ] **HMRC digital platform reporting rules** — collect & report seller data for high-volume sellers
- [ ] **Trader detection** — flag sellers who look like businesses (consumer law duties)
- [ ] **VAT** on platform fees once over the threshold
- [ ] **Age gate (18+)** and how you enforce it

## 5. Operations
- [ ] **Dispute SOP** (step-by-step for the human reviewer, evidence standards, outcomes, SLA)
- [ ] **Moderation playbook** (reports queue, counterfeit checks, bans, appeals)
- [ ] **Support macros / FAQ / help centre**
- [ ] **Fraud rules** (velocity limits, new-account limits, payout holds)
- [ ] **Admin console spec** (what you need to see and do per case)
- [ ] **Monthly fairness report** template (promised in SDLC)

## 6. App Store / Play Store
- [ ] Store listing copy, keywords, screenshots, preview video
- [ ] Privacy nutrition labels / Data safety form; privacy manifest
- [ ] Age rating questionnaire
- [ ] Review notes + **demo account** with test data (Apple will test buying)
- [ ] Support URL, marketing URL, privacy URL (simple website needed)
- [ ] In-app account deletion, report/block (required for user-generated content)

## 7. Business admin
- [ ] Company set-up (Ltd?), business bank, Stripe account in company name
- [ ] Insurance (public liability for meetups/events; cyber)
- [ ] Apple Developer + Google Play accounts (in company name)
- [ ] Budget for running costs (Supabase, EAS, Sentry, PostHog, Claude API, domain)

## Suggested order
1. Before Sprint 0: unit economics, user flows for money paths, name check
2. During S0–S2: CLAUDE.md, ADRs, ERD/RLS matrix, tracking plan
3. Before S5 (payments): state-machine spec, threat model, fees + protection policies, company & Stripe set-up
4. Before beta: all of §3, §4, dispute SOP, moderation playbook, store items
