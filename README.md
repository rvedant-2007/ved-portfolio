# Vethantha Vel (Ved) — Personal Portfolio

A warm, editorial personal portfolio for **Vethantha Vel (Ved)**, an independent freelance frontend and creative web developer based in Tamil Nadu, India.

Built with **React**, **Vite**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **React Three Fiber / Three.js**, and **Lucide React**.

## Project structure

```text
src/
  animations/gsapConfig.js   # GSAP & ScrollTrigger registration
  components/
    Navbar.jsx               # Responsive navigation with mobile menu
    HeroSculpture.jsx        # Lazy-loaded lightweight 3D geometric sculpture
    Footer.jsx               # Minimal footer with back-to-top
  config/siteConfig.js       # Personal info, contact details, portrait & form endpoint
  data/
    projects.js              # Four featured personal/unofficial concept projects
    services.js              # Three services + three-step approach
  sections/
    Hero.jsx                 # Editorial hero with line-mask reveal & 3D sculpture
    SelectedWork.jsx         # Pinned horizontal ScrollTrigger showcase (vertical on mobile)
    AboutServices.jsx        # Bio, services editorial list, skills & approach
    Contact.jsx              # Honest contact section with accessible form validation
  styles/index.css           # Design tokens, typography & reduced-motion utilities
  App.jsx
  main.jsx

public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/
    og-preview.svg
    projects/                # Optimized WebP previews from the four project repos
```

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configure missing personal details

Edit `src/config/siteConfig.js`:

1. **`contact.email`** — Add your real email address to display a direct email link and enable the `mailto:`-backed inquiry form.
2. **`contact.formEndpoint`** *(optional)* — Add a real form endpoint (such as Formspree or Web3Forms) to submit the form via `POST` JSON instead of opening the user's email client.
3. **`contact.linkedinUrl` / `contact.xUrl`** *(optional)* — Add social profile URLs when ready.
4. **`portrait.src`** *(optional)* — Place a real photo at `public/images/portrait.webp` and set `portrait.src: '/images/portrait.webp'`.
5. **`siteUrl`** — Set your final domain (for example, `https://yourdomain.com`).

## Replacing project previews

Current WebP previews in `public/images/projects/` were created directly from the real hero imagery in your four local project folders (`redbull`, `sapteaya`, `goofygenchess`, `drdoom`). To replace any preview with a full-page browser screenshot, drop a `1280×800` (16:10) `.webp` file into:

- `public/images/projects/redbull.webp`
- `public/images/projects/sapteaya.webp`
- `public/images/projects/goofygen.webp`
- `public/images/projects/drdoom.webp`

## Deploying on Vercel

1. Push this directory (or connect your GitHub repository) to [Vercel](https://vercel.com).
2. Keep the default Vite settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add your custom domain under **Project Settings → Domains**.

## Final domain & Google Search Console setup

Once your final domain is live:

1. Uncomment and update `<link rel="canonical" href="https://yourdomain.com/" />` in `index.html`.
2. Update `public/sitemap.xml` with your final domain URL.
3. Uncomment and update the `Sitemap:` line in `public/robots.txt`.
4. Open [Google Search Console](https://search.google.com/search-console), add your domain property, and complete DNS verification.
5. Under **Sitemaps**, submit `https://yourdomain.com/sitemap.xml`.
6. Use **URL Inspection** to request indexing of your homepage.

Implementing technical SEO helps search engines understand and index your site, though rankings depend on many external factors and cannot be guaranteed.
