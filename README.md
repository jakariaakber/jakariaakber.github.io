# Jakaria Akber — Portfolio Website

Premium, professional portfolio for **Jakaria Akber** — AI Automation Developer |
Python Developer | Workflow Automation Specialist.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**. Minimal
dependencies, dark theme by default with a light/dark toggle, mobile-first and
responsive, SEO-ready.

> Honesty rule: this site never invents experience, clients, testimonials, or
> results. Projects marked **Planned** or **In Progress** are exactly that.
> Only completed, tested projects are shown as Completed.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # lint
```

Requires Node.js 18.18+.

## Update your personal information

Edit **`src/data/site.ts`** — the single config file:

- `name`, `title`, `email`, `location`, `github`, `linkedin`
- Hero headline / description / intro
- About paragraphs and focus points
- Services (title, description, problem, technologies, status)
- Skills (grouped, no percentage bars — add/remove freely)
- Work process steps and "Why Work With Me" points

## Replace your profile photo

1. Prepare a square photo (1024×1024 JPG/PNG works best).
2. Save it as **`public/images/jakaria-akber-profile.jpg`** — overwrite the
   existing file, keeping the same filename.
3. Restart the dev server if it is running.

The photo is used in the Hero and About sections. If the file is missing or
fails to load, a graceful **"JA" initials avatar** is shown instead — no fake
portrait is ever generated.

## Add a new project

1. Open **`src/data/projects.ts`**.
2. Copy one project entry and paste it at the end of the `projects` array.
3. Give it a unique `slug` (lowercase, hyphens only, e.g. `my-new-project`).
4. Fill in: `title`, `category`, `description`, `problem`, `solution`,
   `features`, `technologies`, `status`.
5. Leave `demoUrl` and `githubUrl` as `""` until real links exist — empty
   links are simply not shown, never faked.
6. Save. The home page, roadmap, sitemap, and the case-study page at
   `/projects/<slug>` update automatically.

## Change a project status

In `src/data/projects.ts`, change the project's `status`:

- `"Planned"` → `"In Progress"` → `"Completed"`

Only mark a project **Completed** once it is built, tested, and working.
To feature a completed project on the home page, also set `featured: true`.

## Update social links

Edit `github` and `linkedin` in `src/data/site.ts`. The header, hero, contact,
and footer links all update automatically.

## Configure the contact form

The form (Name / Email / Subject / Message) posts to `src/app/api/contact/route.ts`,
which has server-side validation, input sanitisation, length limits, a honeypot
field, and in-memory rate limiting (5 submissions per IP per 10 minutes).

**Without an email provider configured**, the form does NOT pretend the message
was sent: it returns a clear message and shows a mailto fallback.

To make it actually deliver email:

1. Create a free [Resend](https://resend.com) account and verify a sender
   domain/address.
2. Copy `.env.example` to `.env.local` and fill in:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` — the inbox that receives messages
   - `CONTACT_FROM_EMAIL` — your verified sender address
3. Set the same variables in your hosting provider (e.g. Vercel → Project
   Settings → Environment Variables).
4. Restart and test the form.

Never commit `.env.local` — it is gitignored. Never put keys in frontend code.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In [Vercel](https://vercel.com), **Add New → Project → Import** the repo.
3. Framework preset: **Next.js** (auto-detected). No build command changes needed.
4. Add environment variables from `.env.local` (see above) and set
   `NEXT_PUBLIC_SITE_URL` to your live domain (no trailing slash).
5. Deploy. Every push to the main branch redeploys automatically.

## Project structure

```
src/
  app/
    page.tsx              Home — Hero, About, Services, Skills, Featured,
                          Roadmap, Process, Why Work With Me, Contact
    layout.tsx            Metadata, Open Graph, JSON-LD, theme script
    globals.css           Tailwind + focus states + reduced-motion
    sitemap.ts / robots.ts
    projects/[slug]/page.tsx   Case-study template (11 sections)
    privacy/page.tsx  terms/page.tsx  not-found.tsx
    api/contact/route.ts  Contact form API
  components/             Header, Footer, ThemeToggle, ProfilePhoto,
                          ContactForm, ui (StatusBadge, SectionHeading…)
  data/
    site.ts               Personal info, services, skills, process
    projects.ts           All projects — the single source of truth
public/
  images/jakaria-akber-profile.jpg   Real profile photo
  favicon.svg             Simple "JA" mark
```

## Security

See **`SECURITY.md`** for the full notes and the production checklist.
In short: secrets live only on the server (env vars), secure headers + a
restrictive CSP are set in `next.config.ts`, inputs are validated and
sanitised server-side, and the contact form is rate-limited and honeypot-protected.

**This site is not claimed to be 100% secure.** See the checklist in
`SECURITY.md` for what still needs to be configured at deployment (HTTPS,
email provider, dependency updates, monitoring).
