# Lisha — Portfolio

## Latest update — big content pass

- **Hero rewritten** to sound human, not resume text; title rotation is now AI Engineer / ML Engineer / Computer Vision Enthusiast / Data Science Student / Deep Learning Developer
- **Skills** — badges replaced with animated proficiency bars (self-assessed levels in `lib/data.ts` — adjust the numbers to match your own judgment)
- **About** — added a Quick Facts card and an Education card to balance the empty space; both use only real CV facts, nothing invented
- **GitHub contribution graph** embedded below About, pulling live from your GitHub username
- **Certifications** now show real logos (AWS, Microsoft, IBM, Deloitte, Power BI, Java) via a public logo CDN, with a generic badge fallback for issuers without a logo (YBI Foundation, SachiTech)
- **Research section rebuilt** — bigger two-column layout with a generated paper-cover image, an architecture diagram, an accuracy graph, DOI/PDF buttons (currently TODO — see below), and a working "Cite this paper" copy-to-clipboard button
- **Projects** now have an interactive filter bar: All / ML / CV / NLP / Research / Deployment
- **Navbar** — active section now gets an animated glowing underline as you scroll (scroll-spy)
- **Tech stack marquee** — horizontal auto-scrolling strip under the Hero
- **Testimonials section** — added but intentionally left as clearly-marked placeholders (dashed border, "not a real quote" tag) since I can't fabricate quotes attributed to real people
- **Resume view counter** — real counter via a small API route (`/api/resume-count`), see caveat below
- **Blog section** — added as a "Coming Soon" teaser since you called it a future addition
- Footer: removed "Built with Next.js & TypeScript", added "Designed & Developed by Lisha · [year]" under your tagline
- Cursor glow and scroll progress bar were already built in an earlier pass — no change needed there

## Things that need your real input before this is "done"

1. **Testimonials** (`lib/data.ts` → `testimonials`) — currently placeholder text. Get a real quote + name + role from an internship supervisor or faculty member, or remove the section if you'd rather not include it without real quotes.
2. **Research DOI / PDF link** — `research.doi` and `research.pdfUrl` are empty; the buttons show "TODO" until you add them.
3. **Research figures** — the paper cover, architecture diagram, and accuracy graph in `public/research/` are generated placeholders, clearly labeled as illustrative. Swap them for the real figures from your paper before this goes live to recruiters — presenting placeholder charts as real results would be misleading.
4. **Skill proficiency levels** — the percentages in `skillCategories` are my estimate based on how prominently each tool appears in your CV, not a measurement. Adjust them to reflect your own honest self-assessment.
5. **Resume counter persistence** — the counter works locally, but if you deploy to a serverless host (e.g. Vercel) its filesystem is read-only, so the count will reset on every cold start instead of accumulating. Fine for a demo; for a real persistent count, swap the API route to use a small database (Vercel KV, Supabase, etc.) instead of the JSON file.
6. **GitHub graph** assumes your username is public and has contribution history — double check it renders correctly.
7. **LeetCode / GFG** — not added since you didn't share a handle. Send me your profile link if you want a solved-count badge added.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What's built (Phase 1, 2 + 3 of the plan)

- Full project scaffold, Tailwind design tokens matching the brief (purple/indigo/cyan, Space Grotesk / Inter / JetBrains Mono)
- `lib/data.ts` — filled in with real content from your CV: experience, education, achievements, certifications, skills, research, and 3 fully-written projects (SmritiCare, Text-to-SQL, AgriConnect)
- Real photo (`public/profile/photo.jpg`) and resume (`public/resume/Lisha_Talele_Resume.pdf`) wired in
- Real GitHub / LinkedIn / SmritiCare links
- Navbar (transparent → glass on scroll)
- Hero: typewriter titles, animated stats, tech chips, AI Core photo frame with your real photo, neural network canvas background
- About: intro + timeline
- Skills: categorized dashboard (5 categories from your CV)
- Projects: full grid, expandable cards ("Learn more" reveals problem/solution/results)
- Experience: YBI Foundation + SachiTech cards
- Research: Alzheimer's publication highlight
- Achievements: 7-item badge grid
- Certifications: 8-item grid
- Contact: glass card with links + a working form (falls back to opening your email client — see gaps below)
- Footer
- SEO baked in from day one: `app/layout.tsx` metadata, `sitemap.ts`, `robots.ts`

## Still needs your input

1. **AI Agent, Emotion Detector, Wine Quality Prediction** — these 3 projects are stubbed in `lib/data.ts` with `TODO` placeholders since the CV didn't have details. Send me the tech stack + a result/metric for each and I'll write them up.
2. **Project screenshots** — all 6 images in `public/projects/` are generated placeholders (colored gradient + project name). I couldn't pull the real screenshots from your old Netlify site automatically (it's a client-rendered CRA app, so my tools can't see the images without a browser). Easiest fix: send me the screenshot files directly and I'll drop them in.
3. **OG image** — `public/og-image.png` (1200×630) referenced in `layout.tsx` metadata doesn't exist yet — add one or ask me to generate a placeholder.

Search for remaining TODOs anytime:
```bash
grep -rn "TODO" .
```

## Not built yet (Phase 4 — polish)

Mobile hamburger nav (nav links currently hide below `md` breakpoint with no mobile menu yet), magnetic cursor, hover tilt on cards, EmailJS/Resend wiring for the contact form (currently falls back to `mailto:`), certifications carousel (currently a static grid), swap placeholder project screenshots for real ones.
