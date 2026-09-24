# CHÂTEAU — Luxury Chocolate Showcase

A cinematic, full-screen scroll-snap React site for four artisan chocolate collections: White, Dark, Silk and Pista.

## Stack

React 18 · Vite · TypeScript · Tailwind CSS 3 · Framer Motion · lucide-react · react-intersection-observer

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm run images   # regenerate the product WebP images in public/images
```

## Structure

- `src/App.tsx`: holds `currentTheme` and the fixed radial-gradient background, which swaps with `AnimatePresence`
- `src/components/ChocolateSection.tsx`: the split layout, entrance animations, floating effect and 3D mouse parallax
- `src/components/Navbar.tsx`: transparent navbar that tightens its padding on scroll and takes the active theme's text color
- `src/components/ParticleSystem.tsx`: 25 CSS-transform particles per section, colored to match the theme
- `src/data.ts`, `src/types.ts`: section content, gradients and theme helpers

The product images in `public/images` are stand-ins drawn by `scripts/generate-images.mjs`. To use real photography, replace them with transparent WebP files that have the same names.
