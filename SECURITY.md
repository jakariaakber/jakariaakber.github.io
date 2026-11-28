# Security Notes — Jakaria Akber Portfolio

This site is a static-content portfolio with one server endpoint (the contact
form). It follows practical security best practices for that scope. **It is
not claimed to be 100% secure** — no website is — and the checklist below
lists what still needs attention at deployment.

## Implemented

- **Secrets on the server only.** API keys live in environment variables
  (`.env.local`, never committed). `.env.example` documents the variables
  with no real values. No secrets in frontend code.
- **Secure HTTP headers** in `next.config.ts`: `X-Content-Type-Options:
  nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Permissions-Policy` (camera/mic/geolocation/payment disabled),
  `Strict-Transport-Security`, and a restrictive **Content Security Policy**
  (`default-src 'self'`, no `object-src`, `frame-ancestors 'none'`).
- **Contact form hardening** (`src/app/api/contact/route.ts`):
  - Server-side validation (required fields, email format, length limits)
  - Input sanitisation (angle brackets stripped, newlines collapsed)
  - Honeypot field to catch simple bots
  - In-memory rate limiting: 5 submissions per IP per 10 minutes
  - Body-size limit (6 KB)
  - Generic error messages — no internal details leaked
- **No authentication, no database, no passwords.** There is nothing to
  steal on this site by design — no admin panel, no user accounts.
- **Minimal dependencies.** Next.js + React + Tailwind only; no unnecessary
  packages.
- **No open redirects, no SQL injection surface** (no database, no redirects
  from user input).
- **XSS defence in depth:** React escapes output by default; the CSP blocks
  inline/external scripts; contact-form input is sanitised before any use.

## Production security checklist (do before / after launch)

- [ ] Deploy behind **HTTPS** (Vercel provides this by default; HSTS header
      is already set — it only takes effect over HTTPS).
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real production domain.
- [ ] Configure the contact form provider (Resend) or leave it unconfigured
      — never hard-code a key to "make it work".
- [ ] Keep dependencies updated: run `npm audit` and `npm update`
      regularly; enable Dependabot / Renovate on the GitHub repo.
- [ ] Review the CSP if you add any third-party service (analytics, fonts,
      embeds) — each new source must be added deliberately.
- [ ] The in-memory rate limiter resets on redeploy and does not share state
      across serverless instances. For a high-traffic site, replace it with a
      shared store (e.g. Upstash Redis) or a provider-level WAF / rate limit.
- [ ] If you add analytics, choose a privacy-friendly provider and update
      the Privacy Policy (`src/app/privacy/page.tsx`).
- [ ] Monitor the contact-form endpoint for abuse (Vercel logs) and tighten
      the rate limit if needed.
- [ ] Do not add an admin panel, login, or file uploads unless genuinely
      needed — each one adds attack surface and must be designed separately.

## Reporting a vulnerability

If you find a security issue in this site, please email
jakaria281819@gmail.com with details instead of disclosing it publicly.
