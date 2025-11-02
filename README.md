# Concave Carousel — 3D-style slider (Vite + React 19)

A small Vite + React 19 demo that shows a concave / 3D-style carousel built with Swiper.
This repo contains a minimal MVP app that mounts a Swiper-based slider component and demonstrates autoplay, multiple visible slides, and simple styling hooks for a concave visual effect.

This README summarizes what's in the code, how to run it, and a few notes about known TypeScript/Swiper typing issues that are handled in the project.

## What this app shows

- A responsive carousel powered by `swiper` (v9) used from React via `swiper/react`.
- Autoplay with a 2.2s delay and continuous sliding behavior.
- Multiple slides visible at once (6 slides per view in the default configuration).
- Example images are pulled from https://picsum.photos to quickly demonstrate layout.

## Key files

- `src/slider.tsx` — the slider component. Important bits:
  - Imports `Swiper` and `SwiperSlide` from `swiper/react` and the `Autoplay` module from `swiper`.
  - Uses `modules={[Autoplay]}` and `autoplay={{ delay: 2200, disableOnInteraction: false }}`.
  - Renders 20 slides using `Array.from(...).map(...)` with images from Picsum.
- `src/App.tsx` — minimal app shell that renders the `Slider` component and a heading.
- `src/global.d.ts` — local ambient module declarations to allow importing CSS (and a small `swiper` declaration). This avoids type errors caused by a mismatch between installed `@types/swiper` (older) and `swiper` v9.
- `index.html` / `vite.config.ts` / `package.json` — project scaffolding and scripts.

## Tech stack

- Vite (bundler/dev server)
- React 19 (JSX runtime)
- TypeScript
- Swiper v9 for the carousel
- TailwindCSS present in dependencies (project may use it for styling)

## Quick start (run locally)

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the app at the port Vite prints (commonly http://localhost:5173).

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes and troubleshooting

- Runtime error fixed during development: "Class constructor Swiper cannot be invoked without 'new'" — this was caused by incorrect module usage when importing Swiper/its modules. The `slider.tsx` in this repo imports the Autoplay module as a named import (`import { Autoplay } from 'swiper'`) and passes it in `modules={[Autoplay]}` which is compatible with Swiper v9 usage in React.

- TypeScript typings: this repo contains a small `src/global.d.ts` file that declares CSS modules and a minimal `swiper` module shape. This is to avoid conflicts when an older `@types/swiper` package is present (the repo historically had `@types/swiper@5.x` in devDependencies). If you prefer to rely on real library types, remove the older `@types/swiper` dependency and let Swiper's bundled types apply.

- CSS warnings during build: Vite/optimizer may show warnings about unexpected tokens when CSS contains `//` single-line comments (SCSS-style) inside non-SCSS contexts. Replace `//` comments with `/* ... */` or move SCSS-only syntax into `.scss` files processed by the proper preprocessor.

## Possible improvements

- Remove `@types/swiper` from `devDependencies` if you're using Swiper v9 (it ships its own types). This will reduce mismatches.
- Add explicit TypeScript types for the slider props and returned JSX for better type checking.
- Add controls, pagination, and responsive breakpoints for a more production-ready slider.

## License

This project is provided as-is for learning and experimentation. No license file is included; add one if you plan to publish or share this repo.

---

If you'd like, I can:

- remove the outdated `@types/swiper` from `package.json` and run `npm install` for you,
- start the dev server and check the slider visually, or
- fix the CSS warnings by adjusting the commented lines producing the warnings.

Tell me which of the above you'd like me to do next.
