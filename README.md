# R2Ops Landing & App Showcase

Static portfolio, dedicated app detail pages with 4-screenshot carousels, **Garage POS (FE, BE & Mobile)** technical overview, **Upwork & Contact** sections, and **standalone Privacy Policy pages** for all R2Ops applications—built with **Astro 5 + Tailwind CSS v4** for ultra-low VPS RAM (~10–20 MB on Nginx).

## Pages Included

- `/` — Main R2Ops landing page (Projects grid, Upwork profile, Contact)
- `/apps` — All Projects directory page
- `/apps/garage-pos` — Garage POS Frontend (`Garage-Pos-FE`), REST Backend (`Garage-Pos-BE` `/api/v1`), Android Mobile (`GaragePosMobile`) + 4-screenshot carousel

> **Adding a new project:** Add an entry to `APPS` inside `src/data/apps.ts` — it will automatically appear in the common `Projects` navbar dropdown, `/apps`, the homepage grid, and the footer.
- `/apps/lumi` — Lumi (`com.nebulatech.lumi`) product page + 4-screenshot carousel
- `/apps/installment-pulse` — InstallmentPulse (`com.nebulatech.installmentpulse`) product page + 4-screenshot carousel
- `/apps/exotics-lanka` — Exotics.lk marketplace showcase + 4-screenshot carousel
- `/privacy` — Privacy Policy Center
- `/privacy/garage-pos` — Standalone Garage POS Privacy Policy
- `/privacy/lumi` — Standalone Lumi Privacy Policy
- `/privacy/installment-pulse` — Standalone InstallmentPulse Privacy Policy
- `/privacy/r2ops` — R2Ops Website Privacy Policy

## Quick Customization (Logo, Screenshots, Upwork URL & Domain)

### 1. Update Your Logo
- **Drop-in SVG replacement:** Replace `public/logo.svg` (and optionally `public/favicon.svg`) with your final logo file. Every page uses it automatically via `src/components/BrandLogo.astro`.
- **Using PNG/WebP instead:** Place `public/logo.png` in `public/` and update `logoPath: '/logo.png'` inside `src/data/site.ts`.

### 2. Replace App Screenshots (4 per App)
Each app has its own screenshot directory with 4 dummy SVG placeholders (`screen-1.svg` through `screen-4.svg`):
- `public/screenshots/garage-pos/` (landscape 16:10)
- `public/screenshots/lumi/` (portrait mobile)
- `public/screenshots/installment-pulse/` (portrait mobile)
- `public/screenshots/exotics-lanka/` (landscape 16:10)

You can either overwrite `screen-1.svg`..`screen-4.svg` directly, or add `.png` / `.webp` files in those folders and update the `src` paths and titles inside `src/data/apps.ts`.

### 3. Set Your Upwork Profile URL & Contact Details
Edit `src/data/site.ts`:
- Update `CONTACT.upworkUrl` with your exact Upwork freelancer/agency URL.
- Update `SITE.domain` (and `site` in `astro.config.mjs` + `public/robots.txt`) with your production domain.
- Optionally populate `CONTACT.linkedinUrl` or `CONTACT.whatsappNumber` if you want to display additional channels.

## Local Development & Build

Requires **Node.js 20+** (`.nvmrc` is set to `20`).

```bash
nvm use 20 # or ensure Node 20+ is active in PATH
npm install
npm run dev      # Start local dev server
npm run check    # Run Astro + TypeScript checks
npm run build    # Output static HTML to ./dist
```

## Deploying to a Small Linux VPS (Nginx)

1. Build locally or in CI:
   ```bash
   npm run build
   ```
2. Sync `dist/` to your VPS (for example `/var/www/r2ops/dist`):
   ```bash
   rsync -avz --delete dist/ user@your-vps:/var/www/r2ops/dist/
   ```
3. Configure Nginx using `nginx.conf.example`, test with `sudo nginx -t`, reload Nginx, and enable HTTPS via Certbot (`sudo certbot --nginx -d r2ops.com -d www.r2ops.com`).
