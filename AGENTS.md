# Panacea: agent instructions

Website for PANACEA, a creative and technology collective. React, TypeScript, Vite and Tailwind CSS 4.
Claude Code and Antigravity both work in this folder, so these rules apply to both.

## Required reading

Read both files in full before any UI, frontend or animation task:

- `design.md`: the brand and design system. It is the source of truth for how the site looks and moves. Do not conflict with it. When a significant design decision is made, update it to match, and tell the user.
- `development.md`: the React, animation, performance, accessibility and testing standards.

For work on pages, sections or content, also read:

- `brief.md`: what the user wants built.
- `storyboard.md`: the creative direction and build order. Check its status line: do not build from it until the user has approved it.

## Working side by side

- Run `git status` and `git diff` before editing. Uncommitted changes may be the other agent's work: build on them, and never revert, stash or overwrite them without asking.
- Re-read a file right before editing it. It may have changed since you last saw it.
- Only one agent edits a given file at a time. If the task overlaps with uncommitted changes, ask first.
- Keep changes to what was asked. Do not reformat or refactor unrelated files.
- Commit or push only when the user asks. Stage files by name, not with `git add -A`.
- If a dev server is already running, use it instead of starting another.

## Commands

- `npm run dev`: dev server
- `npm run lint`: oxlint
- `npm run build`: type-check and production build

Run lint and build before calling a change finished, then go through the "After implementing" checklist in `development.md`. Only report checks you actually ran.

## Where things go

- Text and projects: `src/data/content.ts`, not hardcoded in components
- Colors and font: the `@theme` block in `src/index.css`
- Page sections: one file each in `src/components/`, composed in `src/App.tsx`

## Animation

- Motion handles entrance and hover animations. GSAP with ScrollTrigger handles scroll-driven ones. Do not animate the same property of one element with both.
- Use `useGSAP` with a `scope`, not `useEffect`, so animations clean up.
- Lenis runs on GSAP's ticker in `src/hooks/useSmoothScroll.ts`. Do not create a second Lenis instance or animation loop. GSAP plugins are registered there too.
- Every animation must respect reduced motion: `gsap.matchMedia()` for GSAP, the existing `MotionConfig` for Motion, `motion-safe:` for Tailwind.
- `Work` is a pinned horizontal gallery on desktop and a vertical list on mobile. Check both when changing it.
