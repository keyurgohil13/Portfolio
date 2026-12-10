# Keyur Gohil — Personal Brand Portfolio

A dark, editorial personal-brand website for **Keyur Gohil — Software Developer, Full Stack Development Trainer & Mentor**.
Black + bright yellow identity, built around a personal logo, with a fixed outline-logo background, scroll-driven animations and a project showcase.

**Live:** _add your Vercel URL here after deploying_

## Features

- Full-screen hero with animated headline, portrait, and orbiting tech icons
- Sections: About, Journey (timeline), What I Do, Tech marquee, How I Teach, Projects (with detail modal), Learning Impact, Beyond the Classroom, Mic & Minds, Testimonials, Contact
- Sticky navbar that blurs on scroll, animated mobile menu
- Custom cursor + yellow glow (desktop only), magnetic buttons, scroll progress bar, smooth anchor scrolling
- Respects `prefers-reduced-motion`
- Responsive layouts, keyboard-friendly focus states, semantic HTML, skip link
- SEO: Next.js metadata, Open Graph / Twitter tags, `robots.txt`, `sitemap.xml`
- All content lives in `data/` files — no need to touch components to update text

## Tech Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React

## Getting Started

```bash
git clone <your-repo-url>
cd <repo-folder>
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Project Structure

```
app/            layout, page, global styles, robots, sitemap, favicon
components/     navbar, hero, about, journey, services, skills,
                philosophy, projects, content, testimonials, contact, footer, ui
data/           all editable content (see below)
public/logo/    logo, portrait and background stroke images
```

## Editing Content

| File | Controls |
| --- | --- |
| `data/site.ts` | Name, badge, headline, intro, navigation, SEO title/description |
| `data/journey.ts` | Timeline entries |
| `data/projects.ts` | Projects — add `github` / `demo` URLs to enable the buttons |
| `data/skills.ts` | Technology marquee |
| `data/heroTech.ts` | Tech icons around the hero portrait (edit `angle` to move them) |
| `data/social.ts` | Social links (placeholders by default) |
| `data/services.ts`, `data/philosophy.ts` | What I Do, How I Teach, learning steps |
| `data/testimonials.ts` | Testimonials (placeholders by default) |
| `data/micminds.ts` | Mic & Minds section |

## Deploy on Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo.
3. Framework is auto-detected as **Next.js** — keep the default build settings.
4. Add the environment variable `NEXT_PUBLIC_SITE_URL` = your final URL (e.g. `https://your-project.vercel.app`).
5. Click **Deploy**. Every push to `main` redeploys automatically.

To use a custom domain: Project → **Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` to match.

## Credits & Rights

Tech brand icons are from the [simple-icons](https://simpleicons.org) project (CC0). The logo, portrait and personal content are © Keyur Gohil — all rights reserved; please don't reuse them.
