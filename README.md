<div align="center">

# SecondHand

**A fairer second-hand clothing marketplace for the UK.**
One upfront buyer fee. Sellers keep 100%. Disputes decided by people, not bots.

[![CI](https://github.com/CaseyTKing/SecondHand/actions/workflows/ci.yml/badge.svg)](https://github.com/CaseyTKing/SecondHand/actions/workflows/ci.yml)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3FCF8E?logo=supabase&logoColor=white)
![Status](https://img.shields.io/badge/status-Sprint%200-lightgrey)

</div>

---

## Why

Resale apps in the UK leave buyers and sellers with the same complaints: fees that appear at checkout,
disputes settled by automation, search filters that don't filter, and no sense of community.
SecondHand is built around fixing those directly:

| Problem                    | SecondHand                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------- |
| Fees revealed at checkout  | **All-in price on every card**: one buyer fee, shown upfront (DMCC Act-compliant)     |
| Sellers lose a cut         | **Sellers keep 100%** of their price; standard payouts are free                       |
| Unfair, automated disputes | **Evidence locker, both sides heard, human decision**, one appeal                     |
| Vague sizing               | **Required measurements** per category and an "exact matches only" filter             |
| No community               | **Scenes** and swap meet-ups, plus a share of fee revenue paid back to active members |

Research and rationale: [`docs/01_Research_Competitor_Gaps.md`](docs/01_Research_Competitor_Gaps.md).

## Tech stack

| Layer         | Choice                                                                              |
| ------------- | ----------------------------------------------------------------------------------- |
| Mobile        | React Native + Expo (SDK 58), Expo Router, TypeScript                               |
| State & data  | TanStack Query, Zustand, React Hook Form + Zod                                      |
| Backend       | Supabase: Postgres with Row Level Security, Auth, Storage, Realtime, Edge Functions |
| Payments      | Stripe Connect (Express accounts, held funds, payouts)                              |
| AI            | Claude API (listing assistant, dispute triage)                                      |
| Admin         | React + Vite web console                                                            |
| Quality       | Jest, React Native Testing Library, pgTAP, ESLint, Prettier, GitHub Actions         |
| Observability | Sentry (no PII); PostHog only after consent                                         |
| Delivery      | EAS Build / Submit / Update                                                         |

## Repository layout

```
.
├── apps/
│   ├── mobile/          # Expo app (iOS first, Android from the same codebase)
│   │   └── src/
│   │       ├── app/         # Expo Router routes: every file is a screen
│   │       ├── components/  # Design-system components mirrored from Figma
│   │       ├── lib/         # Supabase client, env validation, Sentry, query client
│   │       └── theme/       # Tokens: colour, spacing, radius, type (Figma variables 1:1)
│   └── admin/           # Web console for moderation and disputes (Vite + React)
├── packages/
│   └── shared/          # @secondhand/shared: fee maths, Zod schemas, generated DB types
├── supabase/
│   ├── migrations/      # SQL migrations, each with RLS policies
│   └── tests/database/  # pgTAP tests for schema and access rules
└── docs/                # Research, SDLC plan, docs checklist, project log
```

## Getting started

### Prerequisites

- **Node 24** (`nvm use` reads [`.nvmrc`](.nvmrc))
- **Docker** (Docker Desktop or OrbStack), which runs Supabase locally
- **Xcode** with an iOS Simulator for the mobile app

### Setup

```bash
git clone https://github.com/CaseyTKing/SecondHand.git
cd SecondHand
npm install

# Start local Supabase (Postgres, Auth, Storage) and apply migrations
npm run db:start
npm run db:reset

# Configure the app: copy the API URL and anon key printed by db:start
cp .env.example apps/mobile/.env.local

# Run the app (development build)
npm run ios
```

> `EXPO_PUBLIC_*` values are bundled into the app and must be safe to expose.
> Server secrets (Stripe, service role, Anthropic) live only in Supabase / EAS secrets.

## Scripts

Run from the repository root.

| Command                        | What it does                                                             |
| ------------------------------ | ------------------------------------------------------------------------ |
| `npm run mobile`               | Start the Expo dev server                                                |
| `npm run ios`                  | Build and run the iOS development client                                 |
| `npm run admin`                | Start the admin console                                                  |
| `npm test`                     | Unit tests across all workspaces                                         |
| `npm run lint`                 | ESLint across the monorepo                                               |
| `npm run typecheck`            | `tsc --noEmit` in every workspace                                        |
| `npm run format`               | Format with Prettier                                                     |
| `npm run db:start` / `db:stop` | Start or stop local Supabase                                             |
| `npm run db:reset`             | Recreate the local database from migrations and seed                     |
| `npm run db:test`              | Run pgTAP database tests                                                 |
| `npm run db:types`             | Regenerate `packages/shared/src/database.types.ts` from the local schema |

## Engineering principles

- **Money is integer pence.** All fee maths lives in `@secondhand/shared` and is unit-tested. Fee rates come from the
  server-side `fee_config` table and are never hard-coded.
- **RLS on every table.** Each migration ships with its policies and pgTAP tests.
- **Generated types are never hand-edited.** Run `npm run db:types` after changing a migration.
- **Figma is the source of truth for design tokens.** Change Figma first, then mirror the variable in `src/theme`.
- **Accessibility is part of done**: WCAG 2.2 AA, Dynamic Type, VoiceOver labels and 44pt touch targets.
- **Privacy by default**: no card data stored, no PII in Sentry, analytics only after consent.

## Roadmap

| Sprint | Goal                                                                          |     |
| ------ | ----------------------------------------------------------------------------- | --- |
| S0     | Monorepo, tooling, CI, `profiles` migration with RLS and pgTAP, design tokens | 🚧  |
| S1     | Auth, onboarding, profiles, fit profile                                       |     |
| S2     | Listings, photo upload, AI listing assistant, measurements                    |     |
| S3     | Feed, exact-match search, item page with all-in price                         |     |
| S4     | Messaging, offers, push notifications                                         |     |
| S5     | Stripe Connect checkout, held funds, payouts                                  |     |
| S6     | Shipping labels, tracking, delivery confirmation                              |     |
| S7     | Disputes, returns, appeals, admin review console                              |     |
| S8     | Reviews, reporting, blocking, moderation                                      |     |
| S9     | Community scenes, events, community share                                     |     |
| S10    | Polish, accessibility, performance, TestFlight beta                           |     |

The full plan, requirements and order state machine are in [`docs/02_SDLC.md`](docs/02_SDLC.md).
Decisions and progress are recorded in [`docs/LOG.md`](docs/LOG.md).

## Design

Wireframes and design tokens live in
[Figma: SecondHand iOS Wireframes](https://www.figma.com/design/FgZEzoXC2WswWKNJAROfKu).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). To report a security issue, follow [SECURITY.md](SECURITY.md).

## License

Proprietary. Copyright © 2026 Casey Tarhan-King. All rights reserved.
