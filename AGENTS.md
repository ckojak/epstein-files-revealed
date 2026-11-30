# Architecture rules
- Preserve legacy news and thank-you content; extend checkout additively with explicit products so event purchases use their own access route.
- Scope the event palette to `.event-theme` using existing semantic tokens so other pages retain their visual identity.
- Use shared site-config for authoritative prices, event date and configurable URLs; event UI reads plan benefits from evento.ts and checkout never trusts client prices.
- Keep event speaker and partner identities in `src/config/palestrantes.ts`; render optional names and Instagram links only when supplied to avoid fabricated identities.

- Use server-validated guest submissions and private signed uploads; expose only approved public projections, never contact or acceptance data.
- Gate event access with hashed, unguessable purchase tokens and provider-verified payment amounts; URL status flags never grant access.
- Require verified email plus protected admin role server-side and in RLS; publish ads only with verified payment, manual approval and an active display period.
- Define shared lesson, block and quiz types in the course-content directory index so course modules resolve the same typed contract without runtime dependencies.
