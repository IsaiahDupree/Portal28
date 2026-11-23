# Scheduled processing containment

This candidate is based on editorial preview revision `a7bea14`. The current
production CLI upload has not been reconciled with this revision. Other local
branches contain additional cron routes; this change covers only the three
routes present here.

This revision removes the Vercel cron declarations while retaining the
handlers and their existing data. The automation scheduler, general scheduler,
and certificate email handler all return 503 unless
`PORTAL28_CRON_ENABLED=1` and `CRON_SECRET` contains at least 32 characters.
Once enabled, each requires `Authorization: Bearer <CRON_SECRET>`. This switch
is a technical guard, not permission to incur cloud charges or send messages.

With these routes disabled, scheduled automation and certificate email are not
delivered. A 503 does not guarantee a caller will retain or retry an event.
Before restoring processing, reconcile queued and missed work, delivery and
deduplication semantics, callers, authentication, provider charges, customer
expectations, all scheduler routes and the separate provider scheduling
surfaces. Establish an authorized execution plan on owned hardware before
turning on processing; do not place the secret in client-side code or logs.
Preserve course, enrollment and payment flows, Stripe event handling, domains,
and the `/learn` rewrite while reconciling this candidate with production.
