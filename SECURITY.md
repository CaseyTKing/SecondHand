# Security policy

SecondHand handles payments, identity checks and personal data, so security reports are taken seriously.

## Reporting a vulnerability

**Please do not open a public issue.** Report privately through
[GitHub private vulnerability reporting](https://github.com/CaseyTKing/SecondHand/security/advisories/new).

Include what you found, how to reproduce it, and the impact you expect. You'll get an acknowledgement within
3 working days and a status update within 10.

## Scope

- The mobile app, the admin console, and Supabase migrations and policies in this repository
- Edge Functions and their handling of Stripe and Claude API calls

## Practices

- Row Level Security on every table, each covered by pgTAP tests
- No card data is stored; payments go through Stripe
- Secrets live only in Supabase / EAS secret stores, never in the app bundle or this repository
- No personal data is sent to Sentry; analytics run only after consent
