# Agent instructions

The `main` branch is the personal portfolio of Fatema Mithaiwala, a full-stack developer. The PANACEA collective's site, which it grew from, stays on the `signature-experience` branch. Next.js (App Router), React, TypeScript and Tailwind CSS 4.
Claude Code and Antigravity both work in this folder, so these rules apply to both.

## Required reading

Read both files in full before any UI, frontend or animation task:

- `design.md`: the brand and design system. It is the source of truth for how the site looks and moves. Do not conflict with it. When a significant design decision is made, update it to match, and tell the user.
- `development.md`: the React, animation, performance, accessibility and testing standards.

Content comes from the resume PDF in `public/resume/`. Do not add a claim, number, client or skill that is not in it, except "open to full-stack and frontend roles", which the user confirmed, and the five qualities in About, which the user asked for in plain, non-technical words. The phone number stays off the page.

`brief.md` and `storyboard.md` describe the PANACEA site. They do not apply on `main`.

## Working side by side

- Run `git status` and `git diff` before editing. Uncommitted changes may be the other agent's work: build on them, and never revert, stash or overwrite them without asking.
- Re-read a file right before editing it. It may have changed since you last saw it.
- Only one agent edits a given file at a time. If the task overlaps with uncommitted changes, ask first.
- Keep changes to what was asked. Do not reformat or refactor unrelated files.
- Commit or push only when the user asks. Stage files by name, not with `git add -A`.
- If a dev server is already running, use it instead of starting another.

## Open tasks

Tasks for a specific agent are in `handoff/`. Files listed in an open task belong to that agent until it is done.

## Commands

- `npm run dev`: dev server
- `npm run lint`: oxlint
- `npm run build`: type-check and production build

Run lint and build before calling a change finished, then go through the "After implementing" checklist in `development.md`. Only report checks you actually ran.

## Where things go

- Text: `src/data/`, not hardcoded in components. `resume.ts` holds jobs, education and skills; `projects.ts`, `layers.ts` and `site.ts` the rest
- Design tokens: the `@theme` block in `src/app/globals.css`. Fonts load in `src/app/layout.tsx`
- Page sections: `src/components/`, composed in `src/app/page.tsx`
- A layer's color (frontend, backend, data): set `accentColor()` on a parent, then use `var(--accent)`

## Animation

- Motion handles entrance and hover animations. GSAP with ScrollTrigger handles scroll-driven ones. Do not animate the same property of one element with both.
- Do not use ScrollTrigger's `once: true`: it removes triggers while others are being measured, and crashes the page when it opens already scrolled. Without it an entrance still plays only once.
- Use `useGSAP` with a `scope`, not `useEffect`, so animations clean up.
- Lenis runs on GSAP's ticker in `src/hooks/useSmoothScroll.ts`. Do not create a second Lenis instance or animation loop. GSAP plugins are registered there too.
- Every animation must respect reduced motion: `gsap.matchMedia()` for GSAP, `MotionConfig reducedMotion="user"` for Motion, `motion-safe:` for Tailwind.
- The 3D scene in `src/components/stage/` draws only on request. Write to `stage` in `state.ts`, then call `invalidateStage()`. The only other canvas is the sculpture in `src/components/skills/`, which works the same way through `morph.ts`. Do not add more.
- There is one human figure, in the hero and in Skills. The user rejected three figures and an abstract 3D stack of objects.
- The hero is the name, one line and two buttons. The user asked for no eyebrow and no extra text there, and for the name to appear once on the page (the header shows `FM`).
- The intro (`src/components/intro/`) is a layer over the finished hero and must end on exactly the hero's resting state.
- The contact form is at the end of the home page, where the user wants it, and at `/contact`; both use `ContactPanel`. Its server action (`src/app/contact/actions.ts`) checks the form (`src/lib/inquiry.ts`), limits how often one visitor can send (`rateLimit.ts`) and emails it through Gmail (`mailer.ts`). Secrets live in `.env.local`. Git ignores every `.env*` file, the example included, at the user's request. Never print, commit or ask for them.
- The header has no bar or background color, at the user's request: only a black fade once the page scrolls.
- The knot in `Contact` is drawn by `src/lib/threads.ts`, which also holds the thread colors.
- Phones get the same scenes as desktop, at the user's request: most visitors are on one. Never simplify a section there. Pointer effects follow a finger through `followPointer()` in `src/lib/pointer.ts`. Check 320px to 430px wide, and short heights.
- `Journey` is scroll-driven: the section holds the screen (runway `staged:h-[360svh]`, media query in the component must match) while scrolling moves a point of light along the line of five steps, resting on each (its outlined year fills ice blue, a ring breathes on its dot, a soft spotlight sits behind it and the other steps dim). The page moves on only after the last step. On narrow screens the line runs down with all five steps on one screen; the user rejected one large step at a time. No images or 3D: the user rejected threads, a lamp, a 3D sculpture and a camera move here.
- Desktop and phone designs are separate: a request about one must not change the other, at the user's instruction. Use `max-lg:` and `lg:` for it.
- Work has two versions: `WorkList.tsx` from 1024px, a list that scrolls past, and `JobRecord.tsx` below it, one screen per job that opens one achievement at a time.
- About fits one screen on desktop. On phones Education and Contact do too.
- `Skills` is scroll-driven: progress 0 to 100 drives both the text timeline and the 3D, with shared timings in `morph.ts`. Its media query and the `staged` variant in `globals.css` must match. Stills of each step are in `public/skills/`.
- `Works` is a scroll-driven corridor. `works/gallery.ts` places the covers in one straight row, so change positions there. Keep it orderly: text left, covers right, vertical threads. It uses the same `staged` variant as `Skills`. Covers grow into project pages with React's `ViewTransition`; the names in `Works.tsx` and `work/[slug]/page.tsx` must match.
- Project covers are illustrations and are labelled so on the project page, except where `coverIsReal` is set.
- Cards swing through `Hanging` and `src/lib/pendulum.ts`. Add movement with `kick()`; they must always come to rest.
- Sound is on by default, at the user's request, and the visitor can turn it off. Browsers block it until the first click, tap or key press, so the intro rests on its greeting for up to 5 seconds (`sound.waiting` in `cues.ts`). The score is synthesized in `src/components/sound/score.ts`; trigger effects with `playCue()`. Do not add audio files without a license.
- `public/stage/` holds stills of the 3D figure. If the figure or the hero composition change, capture them again.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
