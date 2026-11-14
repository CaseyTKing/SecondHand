# Contributing

## Workflow

1. Branch from `main`: `feat/…`, `fix/…`, `chore/…` or `docs/…`.
2. Keep each pull request to one change. Fill in the PR template's Definition of Done.
3. CI must be green (format, lint, typecheck, unit tests, database tests) before merge.

A pre-commit hook (Husky + lint-staged) formats and lints staged files automatically.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(mobile): add size filter chips to search
fix(db): restrict profile updates to own row
chore: bump Supabase CLI
```

## Conventions

- **Dependencies:** install Expo-managed packages with `npx expo install <pkg>` inside `apps/mobile`
  so versions match the SDK. Pin other dependencies to exact versions.
- **Database:** every migration has RLS policies and pgTAP tests in `supabase/tests/database`.
  Run `npm run db:types` after any schema change and commit the result. Never edit generated types by hand.
- **Money:** integer pence only. Use `priceBreakdown` / `formatPence` from `@secondhand/shared`.
- **UI:** use `Text`, `Button` and the other components in `apps/mobile/src/components` and tokens from
  `src/theme`. No hard-coded colours, spacing or font sizes. Change Figma first, then the code.
- **Accessibility:** every touchable has a role and label, and a 44pt minimum touch target.
- **Decisions:** record notable decisions in `docs/LOG.md`, or as an ADR in `docs/adr/`.
