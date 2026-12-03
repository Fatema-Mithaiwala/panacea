# Panacea

The website of PANACEA, a creative and technology collective.

## Run it

```sh
npm install
npm run dev
```

`npm run build` creates the production site, and `npm start` serves it.

## Stack

- Next.js, React and TypeScript
- Tailwind CSS for styling
- Three.js and React Three Fiber for the three figures
- Motion for interface animations
- GSAP and ScrollTrigger for scroll-driven animations
- Lenis for smooth scrolling

## Edit the content

All text, founders and projects live in `src/data/`. Everything there is placeholder content for now. Colors are set in `src/app/globals.css`.

Before launch, set `indexable` to `true` in `src/data/site.ts` so search engines can list the site.
