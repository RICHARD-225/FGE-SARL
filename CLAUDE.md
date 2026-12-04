# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website for Fraternité Groupe Entreprise SARL (FGE SARL), a company in Côte d'Ivoire. All user-facing content is in **French**; keep new copy in French. Originally scaffolded with Bolt (`bolt-vite-react-ts` template). Per `.bolt/prompt`: designs should be polished and production-grade, use Tailwind + `lucide-react` for icons, and avoid adding UI/icon packages unless necessary (note `react-icons` and `framer-motion` are already in use).

## Commands

```bash
npm run dev        # Vite dev server (http://localhost:5173)
npm run build      # Production build to dist/
npm run preview    # Serve the built dist/
npm run lint       # ESLint (flat config, eslint.config.js)
npm run typecheck  # tsc --noEmit -p tsconfig.app.json
```

There is no test suite.

## Architecture

- **Stack**: Vite + React 18 + TypeScript + Tailwind CSS (no theme extensions; plain Tailwind utility classes) + React Router v7 + framer-motion.
- **Routing** (`src/App.tsx`): a single `BrowserRouter` with all routes declared inline. The site has two sections sharing the same `Navbar`/`Footer`/`WhatsAppButton` layout:
  - Main business (IT, stationery, printing, real estate): `/`, `/services`, `/galerie`, `/avis`, `/contact` → `src/pages/`
  - BTP (construction / public works) sub-site: `/btp`, `/btp/services`, `/btp/devis`, `/btp/projets`, `/btp/chantiers` → `src/pages/btp/`, with `Btp*` components in `src/components/`
- **Page titles** are set by the `TitleManager` component in `App.tsx` via a path→title map. When adding a route, also add it there, to `Navbar.tsx` if it needs a nav entry, and to `public/sitemap.xml`.
- **Content is hard-coded**: services, testimonials, stats, gallery items, etc. are arrays defined inside each page component (no CMS/API). `@supabase/supabase-js` is a dependency but is not used.
- **Images** are static files under `public/assets/images/` referenced by absolute paths like `/assets/images/btp/chantier/duplex.jpeg`. Some filenames contain spaces (e.g. `villard .jpeg`) — match them exactly.
- **Forms**:
  - `ContactForm.tsx` sends email via EmailJS; keys come from `src/config/emailjs.ts`, which reads `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` from `.env.local`. Template variables: `from_name`, `from_email`, `message`. See `SETUP_EMAILJS.md` / `TROUBLESHOOTING_EMAILJS.md`.
  - `BtpDevisForm.tsx` (quote request) does not email; it builds a message and opens WhatsApp (`wa.me`). The WhatsApp number `2250778020803` is duplicated in `BtpDevisForm.tsx`, `WhatsAppButton.tsx`, and `Contact.tsx`.
- **SEO** lives in `index.html` (meta/Open Graph/JSON-LD), plus `public/robots.txt` and `public/sitemap.xml` (domain `fraternitegroupesarl.com`).
- **Deployment**: Netlify (`netlify.toml`) builds `npm run build`, publishes `dist/`, and rewrites `/*` → `/index.html` for SPA routing.

## Notes

- `templates/mutable/*.tmpl` are unrelated Flutter/Dart code-generation templates, not part of the website.
- `QUICK_START.md` and `public/assets/images/README.md` describe an older setup (Pexels images, hard-coded EmailJS keys); the code now uses local images and env vars.
