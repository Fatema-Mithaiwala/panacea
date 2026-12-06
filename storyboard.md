# PANACEA: storyboard and build plan

**Status:** approved by the user on 2026-12-03. Build in the order of section 10, and stop for review after step 2.

**Progress:** steps 1 and 2 are built and approved by the user, except the sound effects, which Antigravity is redoing (`handoff/sound.md`). Step 3, the rest of the home page, is built. The user is now reviewing and improving it one section at a time: Capabilities, Works and How we collaborate have been rebuilt. How we collaborate is waiting for review, and About is suggested next. Project pages and profile pages are first versions. Sharing, the full profiles and page transitions are not built yet.
Answers Stage 1 of `brief.md`. Visual rules come from `design.md`, engineering rules from `development.md`.

## 1. The idea: three lines, one knot

An ID card hangs from a lanyard, and the lanyard is a line. That line is the visual thread of the whole site.

- Three lines drop out of the dark, one per founder. Each carries a card.
- The lines return through the page: they underline the capabilities, run through the process, and frame the projects.
- At the contact section the three lines meet and tie into one. The last thing a visitor sees is the idea of the brand, drawn.

Each founder owns one color from the existing palette. It appears in their line, card, lighting and profile page, and nowhere else as a theme.

| | Founder 01 | Founder 02 | Founder 03 |
|---|---|---|---|
| Dummy name | Sophia Ross | Alex Morgan | Jordan Lee |
| Role | Creative Director, UI/UX Designer | Technology Director, Backend and Data Engineer | Client Relations, Business and Operations |
| Color | Sand Touch `#D4C4A8` | Ice Blue `#9CC9E6` | Bone `#E8F3F6` |
| Figure built from | Flowing contour ribbons | Stacked horizontal strata | Nested, interlocking arcs |
| Pose | Head tilted, looking up | Square to camera, still | Turned toward the other two |
| Card swing | Loose and long | Short and tightly damped | Medium, settles last |
| Card number | PNC-001 | PNC-002 | PNC-003 |

### The characters

Sculptural head-and-shoulders figures, not realistic people. All three share one scale and material, so they read as a set, but each is constructed differently, so the silhouettes are never confused. They are generated in code, which means no model downloads and no stock avatars.

`characterModel` and `profileImage` in the data allow real models or portraits to replace them later.

## 2. Intro storyboard

About 9 seconds. The last frame of the intro **is** the hero, so nothing resets.

| Time | Picture | Text | Sound, if on |
|---|---|---|---|
| 0.0–1.2 | Deep Black. A cold light slowly finds fog. | PANACEA wordmark, letters revealed by a mask | Low drone rises |
| 1.2–2.6 | Three lines fall from above at different speeds and pull taut. | THREE MINDS. | Three soft string hits |
| 2.6–5.0 | Camera drifts sideways. Light crosses each figure in turn, in that founder's color. | THREE PERSPECTIVES. | One note per figure |
| 5.0–7.2 | Cards drop down the lines, overshoot, swing and settle in their own time. | Names and roles on the cards | Muted impact per card |
| 7.2–9.0 | Camera pulls back until all three share the frame. | ONE CREATIVE FORCE., which gives way to the hero copy | Notes resolve into one chord |

Rules:

- Starts at once, with no loading screen. If the 3D is not ready, the fog, type, lines and cards play without it and the figures fade in when they arrive.
- A Skip button is visible and focusable from the first frame. Escape and scrolling also skip.
- Plays once per browser session. The footer has "Replay intro".
- Plays only on the home page, never on a shared profile or project link.
- Reduced motion: no intro, straight to the finished hero.
- The page's real text is in the HTML underneath, so search engines and screen readers never wait for it.

## 3. Sound

- Silent by default. A labelled "Sound off / Sound on" control sits in the bottom right corner at all times, on every page.
- Turning it on mid-intro joins the score at that point. "Replay intro" plays it from the start.
- The preference is remembered. After a reload, sound still waits for the first interaction, as browsers require.
- The score and effects are composed for the site and played live by the browser, so there is nothing to license and no audio file. The player downloads only after sound is turned on.
- Sound fades out when the tab is hidden.

## 4. Home page

Navigation: Home, Minds, Works, Services, Journey, About. "Let's create" on the right goes to Contact.

| # | Section | Composition | Signature motion |
|---|---|---|---|
| 02 | **Hero** | Figures stand right of center in fog. Text holds the lower left. PANACEA is the heading, "Different minds. One extraordinary vision." sits below it. | Three depths of pointer and scroll parallax. The scroll cue is a short line that drops and pulls taut. |
| 03 | **Meet the minds** | Three large cards hang from the top edge of the section at three different heights. No grid, no boxes. | The swing, described below. |
| 04 | **Capabilities** | One sculpture fills a held screen. Services sit around it, tied to it by thin lines, with the pillar name below. | Scrolling crumbles the figure into particles and rebuilds it: ribbons, then strata, then arcs, then one whole figure woven from ribbons in all three founder colors. |
| 05 | **Selected works** | One dark gallery holding each founder's own earlier work, in mixed order with identical frames, so it reads as one collection. Each cover hangs from its maker's thread and has a small "By" line. It ends at an empty frame for the first project made together. | Scrolling walks past the covers, which light up as they come near. They stand in one straight row, text always on the left. The empty frame hangs from all three threads. A clicked cover grows into its project page. |
| 06 | **How we collaborate** | The section heading, then five numbered steps on one line, across on desktop and down on mobile. Each step has a large outlined number, a title and one sentence. | Held on desktop while scrolling moves a point of light along the line, resting on each step; a soft ice-blue spotlight travels with it, the number fills ice blue from the bottom, a ring breathes on its dot, the text comes forward and the other steps dim. The page continues only after 05. On mobile the light follows the scroll down the list. Reduced motion shows every step lit. |
| 07 | **About** | One long statement at display size, then story, mission, vision and values in a narrow column. | Words brighten as they are read, carried over from the current site. |
| 08 | **Contact** | "Have an idea? Let's make it real." with the form beside it. | The three lines tie into one knot above the headline. |
| 09 | **Footer** | Wordmark, navigation, services, social links, replay intro, back to top. | "Back to top" pulls the line upward. |

Pacing: the hero, minds and process sections are the loud moments. Capabilities, works and about stay quiet between them.

## 5. The ID cards

**Front:** figure or portrait, name, role, one-line introduction, main expertise, ID number, PANACEA mark.
**On hover, focus or tap:** tools, experience and "Open portfolio".

**Movement**

- Each card is a real pendulum: angle, speed, gravity and damping, with a different line length and damping per founder. They never swing in unison.
- Energy comes from something: the entrance, the pointer, or scroll speed. The card then settles to rest. There is no endless idle loop, which keeps text readable, saves battery and meets the accessibility rule on moving content.
- Limits: about 8° of swing and 6° of tilt toward the pointer on desktop, about half on mobile.
- The simulation stops when cards are at rest or off screen.

**Build:** cards are HTML with CSS 3D transforms, and the lanyards are SVG. Text stays sharp, selectable and readable by screen readers, and each card is an ordinary link. No physics library is needed.

**Opening:** the chosen card straightens and grows into the profile page's header while the others lift away. Where the browser does not support this, the page simply fades.

**Mobile:** cards are stacked one per screen on a single continuous line. First tap shows the details, and "Open portfolio" is always visible as its own button.

## 6. Pages

| Route | Purpose |
|---|---|
| `/` | Home |
| `/people/sophia-ross`, `/people/alex-morgan`, `/people/jordan-lee` | Shareable portfolios |
| `/work/[slug]` | Eight project pages |

**Profile page order:** identity header with the hanging card, personal statement, expertise and tools, selected projects, experience timeline, achievements, contact, then a small "Part of PANACEA" link to the other two. It must make sense to someone who has never seen the home page.

**Sharing:** copy link, the device's share menu where available, LinkedIn, and a downloadable contact card (`.vcf`). Each profile has its own title, description and 1200×630 preview image.

## 7. Dummy content

- Everything lives in `src/data/founders.ts`, `projects.ts`, `services.ts` and `site.ts`, using the types in `brief.md`. Experience becomes a list of entries, because a timeline cannot be built from one string.
- The eight projects from the brief are used and labelled "Concept project".
- Achievements are visibly placeholders, such as "Add an award or milestone". No invented awards, clients, testimonials or results.
- Project covers are original abstract compositions, one idea per project, to be replaced with real imagery.
- While the content is dummy, pages tell search engines not to index them. One switch in `site.ts` turns indexing on at launch.

## 8. Technical decisions

**Move from Vite to Next.js.** Social networks read a page's HTML without running its JavaScript, so each profile needs its own pre-built page for link previews to work. Next.js does this, along with image optimization and routing, and `design.md` already prefers it. The current site is a small starter, so this is the cheapest time to move.

| Dependency | Decision |
|---|---|
| Next.js | Add, replaces Vite |
| Motion, GSAP | Keep. Motion for UI and hover, GSAP for the intro timeline and scroll scenes |
| Lenis | Keep for pointer devices only. Native scrolling on touch |
| Three.js and React Three Fiber | Add for two lazy-loaded scenes: the three figures in the hero, and the sculpture in Capabilities |
| Drei, physics, post-processing, Rive, Lottie | Not added. Depth comes from fog and layered blur |

**One 3D scene, shared by the intro and hero.** It loads after the page is readable, caps pixel density, and stops rendering off screen. Phones with limited power, missing WebGL and reduced motion get still images of the same figures.

**Accessibility adjustments to `design.md`**

- Muted Slate is for disabled states and decoration only. It is too dark on Black Basalt for text people need to read.
- The smallest readable text is 12px, including labels and navigation.

## 9. Differences between the brief and design.md

Approved. `design.md` has been updated to match.

| Topic | `design.md` 1.0 | `brief.md` | Decision |
|---|---|---|---|
| Hero headline | Imagine beyond boundaries. | Different minds. One extraordinary vision. | Use the brief |
| Third pillar | Experiences & Celebrations | Client Experience & Strategy | Use the brief. Wedding and event work appears under Creative & Design and through the EVERMOMENT project |
| Hero background | Photo or video | 3D characters | Use the 3D figures |

## 10. Build order

1. **Foundation:** Next.js, design tokens, fonts, data files, routes, shared buttons and motion utilities.
2. **Signature:** intro, figures and swinging cards. **Stop for review.**
3. **Home page:** hero through footer.
4. **Profiles and project pages,** including sharing.
5. **Refinement:** sound, transitions, parallax, device testing, performance and production build.

Each stage ends with lint, a production build, and browser checks at phone, tablet and desktop sizes, including reduced motion.

## 11. Needed before launch, not before building

- Real founder names, portraits, histories and links
- Real projects and images
- Contact email, and a service to deliver the inquiry form. Until then the form opens the visitor's email app with the message filled in
- The domain name, which share links and preview images need
