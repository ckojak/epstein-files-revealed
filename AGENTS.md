# Architecture rules
- Keep the event landing isolated from the news and payment flows; the legacy home is preserved verbatim at /noticias to avoid checkout regressions.
- Scope the event palette to `.event-theme` using existing semantic tokens so other pages retain their visual identity.
- Keep event availability and informational plan data in `src/config/evento.ts`; WhatsApp is the only event conversion action and payment availability must not enable checkout automatically.
- Keep event speaker and partner identities in `src/config/palestrantes.ts`; render optional names and Instagram links only when supplied to avoid fabricated identities.
