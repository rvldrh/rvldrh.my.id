# Rivaldo Rizky Habibie, Personal Portfolio

[![Live](https://img.shields.io/badge/Live-rvldrh.my.id-E11D48?style=for-the-badge&logo=vercel)](https://rvldrh.my.id)
[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Portfolio of a frontend and full-stack developer from Malang: an interactive bento home page, every project
with its own case study, certificates and a gallery you can open full size, and a printable CV.

## Pages

| Route | What's there |
| --- | --- |
| `/` | Bento home: intro, numbers, selected work, full-stack flow, all projects, services, certificates, gallery, experience, toolbox, education, contact |
| `/projects` | All projects with category filters |
| `/projects/[slug]` | Case study per project |
| `/certificates` | All certificates with a lightbox (BNSP and Telkom show their back pages) |
| `/gallery` | Screenshots and demo videos with a lightbox |
| `/cv` | Printable CV (Print or save as PDF) |

Old URLs redirect: `/certificate` goes to `/certificates`, `/payment` goes to `/#contact`.

## Stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Font Awesome icons,
Vercel Analytics and Speed Insights, Google Analytics (`NEXT_PUBLIC_GA_ID`), Sentry.

## Editing content

All content lives in `src/content`:

| File | Content |
| --- | --- |
| `profile.ts` | Name, headline, contact links, socials, navigation |
| `projects.ts` | Projects, case study highlights and media |
| `experiences.ts` | Roles shown on the home page and the CV |
| `certificates.ts` | Certificates (add `back` for a second side) |
| `gallery.ts` | Gallery screenshots and videos |
| `services.ts`, `skills.ts` | Services, skill levels and the daily stack |

Media goes in `public/gallery/project` and `public/gallery/serti`. A file listed in the content
but missing from `public` is skipped at build time, so the site never shows a broken image.
Counts on the site (projects, roles, certificates, screens) are computed from these files.

## Themes

Three palettes live in `src/app/globals.css` and are picked from the switcher in the nav:
Crimson & Charcoal (default), Oxblood and Electric Scarlet. The choice is saved in `localStorage`.

## Running locally

```bash
npm install
npm run dev        # http://localhost:4000
npm run typecheck
npm run build
```

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics |
| `NEXT_PUBLIC_RESUME_LINK` | Optional external CV file for "Download CV" (defaults to `/cv`) |
| `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` | Sentry release uploads |

## Contact

- Website: [rvldrh.my.id](https://rvldrh.my.id)
- GitHub: [@rvldrh](https://github.com/rvldrh)
- LinkedIn: [rivaldo rizky](https://www.linkedin.com/in/rivaldo-rizky-09982024a/)
- Email: rivaldo0347t@gmail.com
