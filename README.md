# Fatema Mithaiwala, portfolio

Personal portfolio of a full-stack developer. The PANACEA site it grew from is on the `signature-experience` branch.

## Run it

```sh
npm install
npm run dev
```

`npm run build` creates the production site, and `npm start` serves it.

## Contact form

Messages are emailed through Gmail. Create `.env.local` with `GMAIL_USER` (the Gmail address) and `GMAIL_APP_PASSWORD` (a [Google app password](https://myaccount.google.com/apppasswords)). No `.env` file is in git. When you deploy, add the same variables in the hosting settings.

## Stack

- Next.js, React and TypeScript
- Tailwind CSS for styling
- Three.js and React Three Fiber for the figure
- Motion for interface animations
- GSAP and ScrollTrigger for scroll-driven animations
- Lenis for smooth scrolling

## Edit the content

All text and projects live in `src/data/`, based on the resume in `public/resume/`. To update the resume, replace that PDF and edit `src/data/resume.ts`. Colors are set in `src/app/globals.css`.

Set `indexable` to `false` in `src/data/site.ts` to keep search engines from listing the site.
