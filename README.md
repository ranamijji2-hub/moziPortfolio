# Muazzam Rana — Cyberpunk 3D Portfolio

A responsive, multi-page Next.js portfolio with a cyberpunk visual system, animated UI, project detail pages, and a real-time 3D hero scene powered by Three.js / React Three Fiber.

## Pages
- `/` — Home, 3D hero, selected work and contact CTA
- `/projects` — Project index
- `/projects/[slug]` — Individual project case-study pages
- `/about` — About / approach
- `/skills` — Editable technology groups
- `/contact` — Contact and social links

## Run locally
Requires Node.js 18.17+.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Important personalization before publishing
1. Edit `lib/projects.ts` to add the real live/demo URLs, GitHub repositories, confirmed feature lists and accurate descriptions for Problem Solver, GraphLab and Mozi Hub.
2. Replace `hello@muazzam.dev` in `app/contact/page.tsx`, `components/Shell.tsx` and the footer with your preferred public email.
3. Replace the generic GitHub and LinkedIn profile URLs in `app/contact/page.tsx` with your own profiles.
4. Update `app/skills/page.tsx` so it lists only technologies you can confidently discuss.
5. Add real project screenshots when available. Current project art is generated with CSS, not fake screenshots.

## Deploy to Vercel
Push the project to a GitHub repository, import it into Vercel, keep the framework preset as Next.js, and deploy. No environment variables are required for this starter portfolio.

## Notes
- The Three.js hero is dynamically imported and rendered client-side.
- Reduced-motion preferences are respected for CSS animations.
- Project descriptions are intentionally conservative placeholders where exact product details or links were not supplied.
