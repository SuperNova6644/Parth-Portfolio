# Parth Bhalala — Portfolio (React + Tailwind CSS)

A React + Tailwind CSS recreation of the "Nudge" Framer portfolio template.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Stack

- React 18, React Router 6 (client-side routes for every page)
- Tailwind CSS 4 (design tokens live in `src/index.css` under `@theme`)
- Framer Motion for all animations (loader, reveals, sticky folders, drag, scroll-linked motion)

## Pages

| Route | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` (hero, about intro, skills, featured works, let's talk) |
| `/about` | `src/pages/About.jsx` |
| `/case-study`, `/case-study/:slug` | `src/pages/CaseStudies.jsx`, `src/pages/CaseStudy.jsx` |
| `/services` | `src/pages/Services.jsx` |
| `/blog`, `/blog/:slug` | `src/pages/Journal.jsx`, `src/pages/JournalPost.jsx` |
| `/play-ground` | `src/pages/Playground.jsx` |
| `/contact` | `src/pages/Contact.jsx` |

## Making it yours

- Name, email, phone, links, projects: `src/data/site.js`
- Case study snapshot cards (tools, palette, font…): `src/data/caseOverview.js`
- Testimonials: `COMMENTS` in `src/components/LetsTalk.jsx` (placeholders — replace with real quotes)
- Resume download: put your PDF at `public/resume.pdf`
- Case study text: `src/data/caseContent.js`
- Journal posts: `src/data/journal.js`
- Images: `public/images/`

The images, the "Flux Variable" display font (`public/fonts/`) and the sample copy come from the
original template. Replace them with your own content (and check the font licence) before publishing.

## Deploying

This is a single-page app with client-side routing, so the host must serve `index.html` for unknown
paths (Netlify `_redirects`, Vercel rewrites, etc.).
