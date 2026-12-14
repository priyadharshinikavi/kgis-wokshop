# UI/UX Design Workshop · KGiSL × Pumo Technovation

One-page website for the hands-on UI/UX workshop at KGiSL, led by Rogith M of
[Pumo Technovation](https://pumotechnovation.com/).

**Live site:** https://priyadharshinikavi.github.io/kgis-wokshop/

## What's on the page

- 3D phone that follows the scroll and splits into its design layers
  (wireframe → layout grid → components → visual UI)
- About Pumo Technovation, with a 3D globe of its offices
- Trainer profile, today's agenda on an interactive conveyor belt, the UX process
  and the full course syllabus
- QR code for the feedback form, and team contacts

Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui and React Three Fiber.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying

Every push to `main` builds a static copy of the site and publishes it to GitHub Pages
(see `.github/workflows/deploy.yml`). In the repository's **Settings → Pages**,
**Source** must be set to **GitHub Actions**.

To build the static files yourself: `npm run build` writes them to `out/`.

## Editing

- College name and workshop date: top of `app/page.tsx`
- Agenda topics: `components/site/workshop-belt.tsx`
- Feedback form link and team contacts: `components/site/feedback-qr.tsx`
