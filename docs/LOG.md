---
tags: [secondhand, log]
---
# SecondHand — Project Log

Format: newest first. Each entry = what happened, decisions (and why), open questions, next steps.

---

## 2026-11-14 — Docs audit & fixes
**Done**
- Audited all SecondHand docs; applied must/should fixes across [[02_SDLC]], [[01_Research_Competitor_Gaps]], [[03_Claude_Build_Prompt]] and README. Details in the prompt's audit notes.
- SDLC: full order state machine (cancel, expiry, returns, meet-up, appeal) + timers; F11 confirm rules; F13 payouts; F20 moderation; basic push in S4; `profiles` migration in S0; data-model tables added; spacing/radius/type tokens specified.

**Decisions**
| Decision | Why |
|---|---|
| Buyer fee = 5% + small fixed minimum (TBD) | At 5% alone a £10 item's fee (~42p net of VAT) barely covers UK card processing (~36p) |
| Free standard payouts, optional paid instant | Stripe charges for instant payouts |
| "< 24h" dispute decisions = target, not promise | Solo founder capacity; publish actual times |
| KYC via Connect Express; Stripe Identity only for extra checks | Avoid paying twice for verification |
| "Community-centred", share of fee revenue | "Community-run" / "profit share" would mislead |

**Open questions (new)**
- Minimum fee amount, ship-by deadline, untracked auto-confirm days, return window.

**Next steps**
1. Add spacing/radius/type tokens in Figma.
2. Unit economics sheet (set the minimum fee).
3. Prohibited items list.
4. Then run Sprint 0 with prompt v2.

---

## 2026-11-13 — Prompt audit
**Done**
- Audited the Claude build prompt → v2 in [[03_Claude_Build_Prompt]] (v1 archived). Audit notes at the bottom of that file.
- Created [[04_Docs_Checklist]] — missing documentation, policies, compliance and store items.

**Changes worth knowing**
- Docs move into the repo `/docs`; rules persist in `CLAUDE.md`.
- Fee rate is a server-side config (5% today) — the principle is transparency, not the number.
- Added admin console, push, search approach, AI guardrails, Stripe webhook rules, App Store must-haves, 18+ rule.

**Open questions (new)**
- Stripe charge type: destination charges vs separate charges & transfers.
- Instant payouts cost money — absorb it or offer free standard + optional instant?
- Order state machine needs cancel / expiry / returns / meet-up paths.
- Community share: legal & tax shape for recipients.

**Next steps**
1. Fix the state-machine gaps in [[02_SDLC]] and add F20 (listing/photo moderation).
2. Unit economics sheet (now includes VAT on fee, payout costs).
3. Then run Sprint 0 with prompt v2.

---

## 2026-11-13 — Kick-off
**Done**
- Researched Vinted & Depop weaknesses → [[01_Research_Competitor_Gaps]].
- Created Figma file with design tokens, 5 components and 8 core iOS screens:
  https://www.figma.com/design/FgZEzoXC2WswWKNJAROfKu
- Wrote full SDLC → [[02_SDLC]].
- Wrote Claude build prompt → [[03_Claude_Build_Prompt]].

**Decisions**
| Decision | Why |
|---|---|
| Name: “SecondHand” (placeholder) | Rename later; keeps docs consistent |
| Stack: React Native + Expo | One codebase for iOS + Android, fast for a solo founder |
| Fees: flat 5% buyer fee, shown upfront; sellers keep 100% | Depop is being sued over hidden fees; transparency is our edge |
| Style: clean & minimal (Inter, black/white, one green accent) | Rough app first, restyle later |
| Launch city-first (Manchester) | Beats cold start via local scenes & meetups |

**Open questions**
- Final app name & brand.
- Exact community-share % and eligibility rules.
- Shipping partners (InPost / Royal Mail / Evri) — pricing & APIs.
- Is 5% enough to fund human dispute support? Model costs.

**Next steps**
1. Review Figma screens; note changes.
2. Create GitHub repo and run Sprint 0 with the Claude prompt.
3. Build a simple fee/unit-economics sheet.
