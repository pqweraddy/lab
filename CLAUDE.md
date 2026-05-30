# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also validates TypeScript)
npm run start    # Serve the production build
npm run lint     # ESLint
```

## Architecture

Next.js 15 App Router with TypeScript and Tailwind CSS. All pages are statically generated (no server-side rendering or API routes).

### Content Sources

| What | Where | Format |
|------|-------|--------|
| Lab members | `data/members.json` | JSON array of `Member` objects |
| Publications | `data/publications.json` | JSON array of `Publication` objects |
| News posts | `content/news/*.md` | Markdown with YAML front matter |

Types for members and publications are defined in [lib/types.ts](lib/types.ts).

### News / Markdown Pipeline

`lib/posts.ts` reads `content/news/` at build time using `gray-matter` (front matter) and `remark` + `remark-html` (body → HTML). Front matter fields: `title`, `date` (YYYY-MM-DD), `author`, `excerpt`. Files are sorted newest-first by `date`.

News post filenames follow `YYYY-MM-DD-slug.md`. The slug becomes the URL: `/news/YYYY-MM-DD-slug`.

### Members Page

Members are grouped by role in a fixed display order defined in `app/members/page.tsx`: PI → Postdoc → PhD Student → Masters Student → Undergrad → Alumni. The `role` field in `members.json` must match one of these exactly.

### Key Files to Edit

- **Lab name / branding**: [components/Navbar.tsx](components/Navbar.tsx), [components/Footer.tsx](components/Footer.tsx), [app/layout.tsx](app/layout.tsx) (metadata), [app/page.tsx](app/page.tsx) (hero text)
- **Research areas on home page**: `researchAreas` array at the top of [app/page.tsx](app/page.tsx)
- **Member photos**: Place images in `public/images/members/` and update the `photo` field in `members.json`

## Deployment

The build output is fully static (`output` is default Next.js static export compatible with Vercel/Netlify). Deploy by pushing to a git remote connected to Vercel or Netlify — no additional configuration required.
