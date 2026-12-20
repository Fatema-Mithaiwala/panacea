# PANACEA — Brand & Website Design System

**Version:** 1.1  
**Brand:** PANACEA  
**Positioning:** Creative & Technology Collective  
**Brand statement:** Creativity · Collaboration · Innovation  
**Tagline:** Imagine. Collaborate. Create.  
**Visual direction:** Cinematic Minimalism · Modern Luxury · Experimental Digital Design

---

# 0. Portfolio Adaptation (main branch)

On `main` this system dresses the personal portfolio of Fatema Mithaiwala. Colors, type, spacing, motion and accessibility rules below apply unchanged. Where a later section describes PANACEA content, this section wins.

- **Idea:** one person, three layers of the stack. Sand Touch is frontend, Ice Blue is backend, Bone is data.
- **Figure:** one sculptural human, its ribbons woven from the three colors. It turns towards the pointer. In Skills the same person is rebuilt for each layer.
- **Hero:** the name, one sentence and two buttons. No eyebrow, no supporting paragraph. Pointing at "what you see" or "what you don't" puts the figure in that layer's light.
- **Hero on phones:** the figure fills the space between the header and the name, in stronger light and clear of the fog, so it comes forward. Both buttons sit on one row.
- **Buttons on phones:** slim, 40px high with a 48px touch area and tighter letter spacing. From 1024px wide they keep the sizes in section 8.
- **Intro:** about 7 seconds. It reads as one introduction: Hello, I build interfaces, and the systems behind them, My name is, then the name in the hero. The figure is lit from one side, the other, and whole.
- **Name:** shown large once, in the hero. The header uses the monogram FM.
- **Navigation:** About, Skills, Projects, Experience, Contact.
- **Sections:** hero, About (the ID badge on a lanyard, a short heading, five plain-word qualities, each on its own thread, and three facts; no technical terms here; on wide screens the whole section fits one screen), Skills (scroll-driven, then the full index), Projects, Experience (timeline, then full records), Contact.
- **Phones:** the same scenes as desktop, arranged for one hand: figure above, text below, never text over the figure. In Skills each skill keeps its line to the figure. The text is centred under the figure. The full skill list is a run of large words per group, separated by strokes in the layer color and lit by scrolling. In Projects the text fills the space under the cover: everything centred: title, role, dates, a sentence, short facts in the layer color, then the stack. In Experience the line runs down and all five steps share one screen, year on the left. The header never has a bar of its own, only a black fade.
- **Threads:** the three layer colors tie into one knot at the end of the home page.
- **Work and education on phones:** each job holds one screen. Scrolling runs a light down its thread and opens the achievements one at a time; tapping a title goes to it. Education is one screen. From 1024px wide, achievements scroll past the job and light up, and Education follows in columns.
- **Projects on desktop:** the heading stands inside the gallery, above the project text.
- **Contact on phones** fits one screen: knot, heading, form with labels on the line, then one centred row of round icons.
- **Contact:** the form closes the home page, and has its own address at `/contact`. Details on the left, form on the right. Fields are open lines in Montserrat, not boxes (this replaces the Obsidian backgrounds in section 13). The topic is a row of pills. On phones the chosen one is outlined in Ice Blue with a light tint. A sent message replaces the form: a letter folds into a paper plane, loops once with the three threads tied to its tail and comes to rest. This confirmation is centered and takes the whole width; the contact details step aside until "Write another".

# 1. Brand Identity

PANACEA is a multidisciplinary creative and technology collective bringing together design, technology, innovation and human collaboration.

The website must communicate:

- Creativity and imagination.
- Premium visual craftsmanship.
- Modern technology and innovation.
- Collaboration between different creative minds.
- Confidence, sophistication and originality.

### Brand personality

| Attribute | Direction |
|---|---|
| Personality | Confident, creative, intelligent |
| Visual identity | Minimal, cinematic, sophisticated |
| Mood | Mysterious, immersive, premium |
| Communication | Clear, thoughtful, expressive |
| Design character | Experimental but controlled |
| Audience | Businesses, startups, individuals and creative clients |

Never make PANACEA look like a generic IT services company.

# 2. Color System

The primary inspiration is a dark glacier environment with icy light, charcoal surfaces and warm neutral typography.

## Primary brand colors

| Color | HEX | Usage |
|---|---|---|
| Black Basalt | `#0B1013` | Main background |
| Obsidian | `#1A1F24` | Cards, secondary backgrounds |
| Glacier Mist | `#2E3A40` | Elevated surfaces, borders |
| Bone | `#E8F3F6` | Primary text |
| Ice Blue | `#9CC9E6` | Highlights, interactive accents |
| Stone Gray | `#8A9BA8` | Secondary text |
| Sand Touch | `#D4C4A8` | Premium decorative accents |

## Extended palette

| Color | HEX | Usage |
|---|---|---|
| Deep Black | `#050708` | Deep backgrounds |
| Frost White | `#F7FAFC` | Bright text and surfaces |
| Steel Blue | `#6F8795` | Supporting accent |
| Muted Slate | `#52616A` | Disabled and secondary UI |
| Pale Ice | `#D5EAF4` | Soft highlights |
| Warm Graphite | `#262A2C` | Alternate dark sections |

## Semantic colors

| Purpose | HEX |
|---|---|
| Success | `#8FB8A0` |
| Warning | `#D4B47A` |
| Error | `#D98282` |
| Information | `#9CC9E6` |

## Color usage rules

- Black Basalt must be the primary website background.
- Bone must be the primary heading and body text color.
- Ice Blue should highlight important interactive elements.
- Stone Gray should be used for secondary descriptions.
- Sand Touch should be used sparingly for premium details.
- Obsidian should separate sections and content surfaces.
- Avoid excessive use of bright colors.
- Avoid generic purple-blue gradients.
- Maintain strong contrast between text and backgrounds.
- Muted Slate is for disabled states and decoration only. It is too dark on Black Basalt for text people need to read.
- Each founder owns one color, used for their line, card, lighting and profile: Sand Touch (Creative), Ice Blue (Technology), Bone (Client Relations).

## CSS variables

```css
:root {
  --color-black-basalt: #0B1013;
  --color-obsidian: #1A1F24;
  --color-glacier-mist: #2E3A40;

  --color-bone: #E8F3F6;
  --color-ice-blue: #9CC9E6;
  --color-stone-gray: #8A9BA8;
  --color-sand-touch: #D4C4A8;

  --color-deep-black: #050708;
  --color-frost-white: #F7FAFC;
  --color-steel-blue: #6F8795;
  --color-muted-slate: #52616A;
  --color-pale-ice: #D5EAF4;

  --color-success: #8FB8A0;
  --color-warning: #D4B47A;
  --color-error: #D98282;

  --background-primary: var(--color-black-basalt);
  --background-secondary: var(--color-obsidian);
  --background-elevated: var(--color-glacier-mist);

  --text-primary: var(--color-bone);
  --text-secondary: var(--color-stone-gray);
  --text-accent: var(--color-ice-blue);

  --border-subtle: rgba(232, 243, 246, 0.12);
  --border-strong: rgba(232, 243, 246, 0.24);
}
```

# 3. Typography System

Typography is one of the most important parts of PANACEA's identity.

Use elegant, modern typography with generous spacing and carefully controlled font weights.

## Primary font — Montserrat

**Usage:**
- Hero headings.
- Main section headings.
- Navigation.
- Buttons.
- Large display typography.

Preferred weights:
- 300 Light
- 400 Regular
- 500 Medium
- 600 SemiBold

Hero headings should primarily use Light or Regular weights.

## Secondary font — Inter

**Usage:**
- Paragraphs.
- Descriptions.
- Service details.
- Forms.
- General interface text.

Preferred weights:
- 400 Regular
- 500 Medium
- 600 SemiBold

## Monospace font — Space Mono

**Usage:**
- Technical labels.
- Project metadata.
- Small section identifiers.
- Numbers and coordinates.
- Creative development details.

Use sparingly.

## Font imports

Use optimized local fonts or `next/font/google` where appropriate.

```tsx
import {
  Montserrat,
  Inter,
  Space_Mono,
} from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});
```

## Typography scale

| Element | Desktop | Mobile | Weight |
|---|---:|---:|---|
| Hero title | 88–112px | 42–58px | 300 |
| Display heading | 64–80px | 36–44px | 300 |
| H1 | 56–72px | 36–44px | 400 |
| H2 | 42–52px | 30–36px | 400 |
| H3 | 28–36px | 24–28px | 500 |
| H4 | 22–26px | 20–22px | 500 |
| Body large | 18–20px | 16–18px | 400 |
| Body | 15–17px | 14–16px | 400 |
| Caption | 12–13px | 11–12px | 400 |
| Eyebrow | 10–12px | 10–11px | 500 |

## Letter spacing

- Hero typography: `0.12em – 0.22em`
- Main headings: `0.04em – 0.10em`
- Navigation: `0.12em – 0.18em`
- Eyebrow labels: `0.18em – 0.25em`
- Paragraphs: normal letter spacing.

Do not apply excessive letter spacing to body content.

The smallest readable text is 12px, including eyebrows, captions and navigation. This overrides smaller values elsewhere in this document.

# 4. Backgrounds & Gradients

The website should feel deep, cinematic and atmospheric.

## Approved gradients

```css
:root {
  --gradient-hero:
    linear-gradient(
      90deg,
      rgba(5, 7, 8, 0.95) 0%,
      rgba(11, 16, 19, 0.75) 45%,
      rgba(11, 16, 19, 0.12) 100%
    );

  --gradient-glacier:
    linear-gradient(
      135deg,
      #0B1013 0%,
      #1A1F24 50%,
      #2E3A40 100%
    );

  --gradient-ice:
    linear-gradient(
      135deg,
      #6F8795 0%,
      #9CC9E6 50%,
      #E8F3F6 100%
    );

  --gradient-dark-overlay:
    linear-gradient(
      180deg,
      transparent 0%,
      rgba(5, 7, 8, 0.35) 55%,
      #050708 100%
    );
}
```

Rules:

- Gradients should support imagery, not replace it.
- Use atmospheric light selectively.
- Avoid excessive glowing borders.
- Do not use gradients on every button and card.
- Use dark overlays to maintain text readability over photography.

# 5. Photography & Visual Direction

The visual identity should be cinematic and editorial.

## Preferred imagery

- Glacier caves.
- Dramatic mountains.
- Architectural photography.
- Abstract organic structures.
- Dark natural textures.
- Sculptural surfaces.
- Minimal modern interiors.
- Creative studios.
- Technology and abstract digital environments.
- High-end product and lifestyle photography.

## Image treatment

- Deep shadows.
- Controlled highlights.
- High contrast.
- Muted saturation.
- Cool color temperature.
- Natural cinematic lighting.
- Editorial composition.

Avoid:
- Generic corporate stock photography.
- Overused people-at-laptops images.
- Cartoon illustrations.
- Random unrelated gradients.
- Excessively saturated colors.
- Repeated identical stock images.

Use original brand imagery wherever possible.

# 6. Layout & Spacing System

The website should use a structured grid with generous negative space.

## Spacing tokens

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  --space-32: 128px;

  --container-max: 1440px;
  --container-padding: 6vw;
}
```

## Layout rules

- Maximum content width: approximately 1440px.
- Use a 12-column desktop grid where useful.
- Maintain consistent left and right alignment.
- Use asymmetrical compositions when they improve storytelling.
- Use large visual sections with clear transitions.
- Avoid cramped content.
- Use full-width imagery selectively.
- Keep consistent section spacing.

## Section spacing

- Desktop: 100–160px vertical spacing.
- Tablet: 72–100px.
- Mobile: 56–80px.

# 7. Navigation

Navigation should be minimal, elegant and transparent.

Suggested links:

- Home
- About
- Works
- Services
- Journey
- Contact

Requirements:

- PANACEA wordmark on the left.
- Navigation centered or aligned according to the layout.
- Contact CTA on the right.
- Transparent header over hero imagery.
- Optional background blur or solid background on scroll.
- Subtle active-link indicator.
- Animated mobile navigation.
- Smooth menu open and close transitions.

Navigation typography:
- Montserrat.
- 10–12px.
- Medium weight.
- Uppercase.
- Letter spacing: 0.15em.

# 8. Buttons & Interactions

Buttons should be minimal and premium.

## Primary button

- Background: Ice Blue.
- Text: Black Basalt.
- Rounded pill or carefully designed rectangular shape.
- Smooth hover transition.

## Secondary button

- Transparent background.
- Bone border.
- Bone text.
- Ice Blue hover accent.

## Text button

- Transparent.
- Underlined or arrow-based interaction.
- Subtle directional animation.

Example:

```css
.button-primary {
  background: var(--color-ice-blue);
  color: var(--color-black-basalt);
  border: 1px solid var(--color-ice-blue);
  padding: 14px 26px;
  border-radius: 999px;
  transition:
    background 250ms ease,
    color 250ms ease,
    transform 250ms ease;
}

.button-primary:hover {
  background: var(--color-bone);
  border-color: var(--color-bone);
  transform: translateY(-2px);
}

.button-secondary {
  background: transparent;
  color: var(--color-bone);
  border: 1px solid var(--border-strong);
  padding: 14px 26px;
  border-radius: 999px;
}
```

# 9. Animation & Motion Language

PANACEA should have a distinctive motion identity.

Animation should feel fluid, controlled, cinematic and intentional.

## Motion principles

1. Reveal rather than simply appear.
2. Use smooth easing.
3. Use staggered text entrances.
4. Use scroll-based storytelling where appropriate.
5. Create meaningful hover feedback.
6. Avoid excessive motion.
7. Maintain consistency across pages.

## Animation durations

```css
:root {
  --duration-fast: 180ms;
  --duration-normal: 350ms;
  --duration-slow: 650ms;
  --duration-cinematic: 1000ms;

  --ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-smooth: cubic-bezier(0.76, 0, 0.24, 1);
}
```

## Signature motif: the line

Each founder has a lanyard line. The three lines run through the site and tie into one knot at Contact. ID cards hang from them and swing as damped pendulums: energy comes from the entrance, the pointer or scrolling, and the card then settles to rest. No endless idle loops.

## Animation concepts

- Text reveal with clipping masks.
- Staggered letter or word entrances.
- Image reveal transitions.
- Subtle parallax.
- Scroll-triggered section entrances.
- Magnetic buttons where appropriate.
- Smooth navigation transitions.
- Cinematic image scaling.
- Underline and border animations.
- Animated project transitions.

Use Motion for React for standard UI animation and GSAP for advanced timelines when genuinely needed.

Avoid implementing complex animations through unnecessary React state updates.

# 10. Hero Section

The hero is the most important visual statement of PANACEA.

## Visual composition

- Full viewport height where appropriate.
- The three founders as abstract sculptural 3D figures in fog, with still images as the fallback.
- Dark overlay for readable text.
- PANACEA logo at the top.
- Minimal navigation.
- Small brand statement.
- Large editorial heading.
- Short supporting paragraph.
- One or two CTAs.
- Scroll indicator.

## Suggested content

Eyebrow:

CREATIVITY · COLLABORATION · INNOVATION

Headline:

PANACEA

Statement:

Different minds. One extraordinary vision.

Supporting copy:

We bring creative thinking, thoughtful design and powerful technology together to transform ideas into meaningful experiences.

CTA:

EXPLORE OUR WORLD

Secondary CTA:

MEET THE MINDS

The hero must be visually striking without overwhelming the user.

# 11. Website Sections

Maintain the same visual system throughout the following sections.

## About
- Brand story.
- Three complementary founder capabilities.
- Creative philosophy.
- Minimal editorial composition.

## Services
Organize the services into three pillars:

**Creative & Design**
- UI/UX design.
- Branding and identity.
- Graphic design.
- Digital art direction.
- Visual storytelling.

**Technology & Innovation**
- Website development.
- Mobile applications.
- Backend engineering.
- APIs and integrations.
- Data engineering.
- AI and automation.

**Client Experience & Strategy**
- Client relationships.
- Requirement discovery.
- Project coordination.
- Business strategy.
- Communication.
- Delivery management.

Wedding and event work belongs to Creative & Design.

## Selected Works
- Editorial project layouts.
- Large project imagery.
- Clear project categories.
- Minimal metadata.
- Interactive previews.
- Individual case studies when needed.

## Our Journey
- Creative process.
- Collaboration.
- Discovery.
- Design.
- Development.
- Delivery.

## Contact
- Strong closing headline.
- Simple inquiry form.
- Clear contact CTA.
- Minimal footer.

# 12. Cards & Surfaces

Use cards only where they improve content organization.

Card styles:

- Background: Obsidian.
- Border: subtle white transparency.
- Radius: 8–16px, depending on context.
- Shadows: minimal.
- Hover: subtle elevation or image movement.
- Text: Bone and Stone Gray.

Avoid excessive card-based layouts.

# 13. Forms & Input Elements

Form controls should feel consistent with the dark visual identity.

- Dark Obsidian backgrounds.
- Bone text.
- Muted borders.
- Ice Blue focus state.
- Clear labels.
- Visible validation messages.
- Smooth focus transitions.
- Accessible error handling.

Avoid overly decorative form controls.

# 14. Iconography

Use Lucide icons or custom SVGs.

Guidelines:

- Consistent stroke width.
- Minimal visual complexity.
- Use Bone, Stone Gray or Ice Blue.
- Avoid mixing unrelated icon styles.
- Use icons only when they improve clarity.
- Prefer custom brand graphics for distinctive moments.

# 15. Responsive Design

Desktop, tablet and mobile are all first-class experiences.

## Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {}

/* Desktop */
@media (min-width: 1025px) {}

/* Large desktop */
@media (min-width: 1440px) {}
```

Rules:

- Recompose layouts for mobile rather than shrinking desktop layouts.
- Scale hero typography responsively.
- Reduce complex animation intensity on mobile.
- Keep touch targets accessible.
- Prevent horizontal overflow.
- Optimize images and video for smaller screens.
- Avoid hover-dependent experiences.
- Keep navigation usable on touch devices.

# 16. Accessibility

Accessibility is mandatory.

- Follow WCAG AA contrast targets.
- Support keyboard navigation.
- Use semantic HTML.
- Provide focus indicators.
- Use meaningful image alt text.
- Respect reduced-motion preferences.
- Do not hide important information behind animation.
- Ensure forms have accessible labels.
- Maintain readable text sizes.

# 17. Performance Standards

Visual quality must never compromise website performance.

- Use optimized image formats such as AVIF and WebP.
- Use responsive images.
- Lazy-load non-critical media.
- Avoid unnecessary font weights.
- Load only required font subsets.
- Dynamically import heavy experiences.
- Minimize JavaScript bundle sizes.
- Avoid unnecessary React re-renders.
- Clean up animation timelines and observers.
- Avoid unnecessary DOM elements.
- Avoid excessive scroll listeners.
- Prevent layout shifts.
- Pause nonessential animations when offscreen.
- Provide fallbacks for 3D and video experiences.

Target:
- Excellent Core Web Vitals.
- Strong mobile performance.
- Fast initial rendering.
- Stable layout.
- Smooth interactions.

Do not promise specific Lighthouse scores without testing.

# 18. Technology Selection

Preferred architecture:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Motion for React.
- GSAP when needed.

Optional tools:

- React Three Fiber and Drei: only for one standout 3D experience when justified.
- Rive or Lottie: for animated illustrations and interactive visual assets.
- Lenis: only if smooth scrolling genuinely improves the experience.
- React Router: only for a React SPA; do not add it to Next.js unnecessarily.
- Vercel: optional hosting and GitHub-connected deployments.

Do not install optional dependencies unless they solve an actual requirement.

# 19. Design Tokens & Component Consistency

- All colors must come from design tokens.
- Typography must follow the defined scale.
- Spacing must use shared tokens.
- Buttons must use shared variants.
- Repeated components must be reusable.
- Animations must follow common motion principles.
- Avoid hardcoded inconsistent styles.
- Keep components visually consistent across the entire website.

# 20. Development Agent Rules

These rules are mandatory for every coding task.

1. Always read this `design.md` before changing UI, styles or animations.
2. Inspect existing components and project structure first.
3. Follow the existing implementation wherever possible.
4. Do not randomly change the brand colors or typography.
5. Do not introduce new visual styles without updating this document.
6. Avoid unnecessary refactoring.
7. Do not install libraries without a genuine requirement.
8. Optimize animations for desktop and mobile.
9. Preserve existing functionality.
10. Verify the actual browser output.
11. Check console errors, responsive layouts and production builds.
12. Update this document whenever the established design system changes.

If an implementation conflicts with this design system, follow the design system unless the user explicitly requests a change.

---

# FINAL BRAND DIRECTION

**PANACEA**

CREATIVITY · COLLABORATION · INNOVATION

**Imagine. Collaborate. Create.**

Visual identity:

- Black Basalt backgrounds.
- Bone typography.
- Ice Blue highlights.
- Sand Touch premium accents.
- Montserrat display typography.
- Inter body typography.
- Space Mono technical labels.
- Cinematic imagery.
- Elegant motion.
- Minimal interfaces.
- Performance-first engineering.

**The ultimate design objective: Create a premium, cinematic and memorable digital experience that feels unmistakably PANACEA.**
