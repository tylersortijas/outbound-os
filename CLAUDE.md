# OutboundOS website

The single-page marketing site for OutboundOS, a software studio for service businesses whose flagship
product is the managed AI Workforce. Its one job is to turn a skeptical shop owner into a booked call through
Calendly, or a project note through the contact form.

@AGENTS.md

## Read before changing

| Changing | Read |
| --- | --- |
| Copy, positioning or audience | `PRODUCT.md` |
| Layout, styling, components or motion | `DESIGN.md` |
| Prices or plan contents | "Pricing Model" in the parent `outboundos_portfolio/CLAUDE.md`, then `src/components/studio/engagements.tsx`; keep the two the same |

`.claude/roles/developer.md` and `README.md` predate the December 2026 redesign. Ignore their Material UI,
theme and page-section guidance.

## Stack

Next.js 16 (App Router), React 19 and TypeScript, hosted on Vercel, with Resend for the contact form.

- **Styling is plain CSS** in `src/app/globals.css`: tokens plus one set of component classes. Use those, not
  raw hex values.
- **Motion** is `framer-motion`, mostly in `src/components/studio/studio-motion.tsx`.
- **Installed but not used in `src/`:** Material UI, Emotion, lucide-react and shadcn, left from the earlier
  site. Don't build with them. Tailwind's
  PostCSS plugin is configured, but no stylesheet imports Tailwind.

## Where things are

- `src/app/page.tsx` sets the section order; each section is a file in `src/components/studio/`.
- `src/lib/site.ts` is the only place for the Calendly link, public contact email and nav links.
- `src/app/api/contact/route.ts` handles the form. It needs `RESEND_API_KEY` and `CONTACT_EMAIL` (where
  inquiries go) and returns 503 without them. Keep both in `.env.local`, never in git.

## Copy rules

- Use only real clients, results, statistics and prices.
- Put a `<Draft>` label next to copy Francisco hasn't approved. It shows locally and on previews. In production
  only the label disappears and **the copy beside it still ships**, so get approval before merging.

## Commands

```bash
npm run dev           # http://localhost:3000
npm run lint
npm run build
npx playwright test   # builds, serves on port 3200 and tests in Chrome
```

Set `E2E_BASE_URL` to test a running site, such as a preview, without the local build.

## Deploying

**Merging to `main` deploys the live site** at https://outboundos.net through Vercel's Git integration.
Pushing a branch creates a preview. There is no separate dev environment.
