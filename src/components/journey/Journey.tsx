"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const { steps } = site.journey;
const LAST = steps.length - 1;

/** Turns even scrolling into steps that rest: s moves between whole numbers, then holds. */
const settle = (raw: number) => {
  const step = Math.min(LAST, Math.floor(raw));
  if (step >= LAST) return LAST;
  const t = gsap.utils.clamp(0, 1, (raw - step - 0.35) / 0.5);
  return step + t * t * (3 - 2 * t);
};

/**
 * Five steps on one line, moved by scrolling. The section holds
 * the screen while a point of light travels from the first year to the last, resting on each step:
 * its year fills with ice blue, a spotlight sits behind it and the others dim.
 * The page moves on only after the last step. On narrow screens the same
 * line runs down, with all five steps on one screen. On very short screens the page simply
 * scrolls past it. With reduced motion every step is lit.
 */
export function Journey() {
  const root = useRef<HTMLElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray<HTMLElement>("[data-step]");

      mm.add(
        {
          // Must match the staged: classes below.
          held: "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
          broad: "(min-width: 1024px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { held, broad, motion } = context.conditions!;
          if (!motion) {
            items.forEach((item) => (item.dataset.on = ""));
            return;
          }
          const wide = broad;
          const ol = list.current!;
          const fill = ol.querySelector<HTMLElement>("[data-fill]")!;
          const spark = ol.querySelector<HTMLElement>("[data-spark]")!;
          const spot = ol.querySelector<HTMLElement>("[data-spot]")!;
          ol.dataset.playing = "";
          const length = () => (wide ? ol.offsetWidth : ol.offsetHeight);
          // Where each step sits along the line, from 0 to 1.
          const marks = () =>
            items.map(
              (item) => (wide ? item.offsetLeft : item.offsetTop) / length(),
            );

          const draw = (s: number) => {
            const m = marks();
            const i = Math.min(LAST, Math.floor(s));
            const at = i >= LAST ? m[LAST] : m[i] + (m[i + 1] - m[i]) * (s - i);
            fill.style.transform = wide ? `scaleX(${at})` : `scaleY(${at})`;
            spark.style.transform = wide
              ? `translateX(${at * length()}px)`
              : `translateY(${at * length()}px)`;
            spark.style.opacity = "1";
            // The spotlight follows the light, centred on the step's text rather than on the line.
            const x = wide
              ? at * length() + items[0].offsetWidth * 0.4
              : ol.offsetWidth * 0.4;
            const y = wide
              ? items[0].offsetTop + items[0].offsetHeight * 0.45
              : at * length() + items[0].offsetHeight * 0.5;
            spot.style.transform = `translate(${x - spot.offsetWidth / 2}px, ${y - spot.offsetHeight / 2}px)`;
            spot.style.opacity = "1";
            const resting = s - Math.floor(s) < 0.02 ? Math.round(s) : -1;
            items.forEach((item, n) => {
              if (s >= n - 0.001) item.dataset.on = "";
              else delete item.dataset.on;
              if (n === resting) item.dataset.active = "";
              else delete item.dataset.active;
            });
          };
          draw(0);

          gsap.from("[data-reveal]", {
            yPercent: 100,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root.current,
              start: "top 70%",
            },
          });

          // Held: the runway is the scroll distance. The last stretch rests on the last step before the page moves on.
          ScrollTrigger.create({
            trigger: held ? runway.current : ol,
            start: held ? "top top" : "top 65%",
            end: held ? "bottom bottom" : "bottom 70%",
            scrub: 0.6,
            onUpdate: (self) =>
              draw(settle(self.progress * (LAST + (held ? 0.7 : 0.4)))),
          });

          return () => {
            for (const node of [fill, spark, spot])
              node.removeAttribute("style");
            delete ol.dataset.playing;
            items.forEach((item) => {
              delete item.dataset.on;
              delete item.dataset.active;
            });
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="experience"
      aria-labelledby="journey-title"
      className="bg-deep-black"
    >
      {/* The runway gives the scroll distance and the inner block stays on screen */}
      <div ref={runway} className="staged:h-[360svh]">
        <div className="gutter overflow-hidden py-24 lg:py-40 staged:sticky staged:top-0 staged:flex staged:h-svh staged:flex-col staged:justify-center staged:py-0 staged:pt-16 staged:max-lg:pb-6 ">
          <div className="shrink-0 overflow-hidden pb-2">
            <div data-reveal className="max-lg:[&_.grid]:gap-2 max-lg:[&_h2]:text-[1.875rem] max-lg:[&_p]:text-[0.9375rem] [@media(max-height:619px)]:max-lg:[&_p]:hidden">
              <SectionHeading
                id="journey-title"
                title={site.journey.title}
                copy={site.journey.copy}
              />
            </div>
          </div>

          <ol
            ref={list}
            className="relative mt-10 grid gap-10 pl-6 staged:max-lg:mt-[min(5svh,3rem)] staged:max-lg:max-h-[36rem] staged:max-lg:flex-1 staged:max-lg:content-between staged:max-lg:gap-0 sm:pl-10 lg:mt-28 lg:grid-cols-5 lg:gap-8 lg:pt-14 lg:pl-0 [@media(max-height:819px)]:lg:mt-16"
          >
            {/* A soft pool of light that travels with the point of light, behind the steps */}
            <span
              aria-hidden
              data-spot
              className="pointer-events-none absolute top-0 left-0 size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(156_201_230/0.13),rgb(156_201_230/0.05)_45%,transparent)] opacity-0 lg:h-[34rem] lg:w-[44rem]"
            />
            {/* The line, its lit part and the point of light at its head */}
            <span
              aria-hidden
              className="absolute top-0 bottom-0 left-0 w-px bg-line-subtle lg:right-0 lg:bottom-auto lg:h-px lg:w-auto"
            />
            <span
              aria-hidden
              data-fill
              className="absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-ice-blue/20 to-ice-blue lg:right-0 lg:bottom-auto lg:h-px lg:w-auto lg:origin-left lg:bg-linear-to-r"
            />
            <span
              aria-hidden
              data-spark
              className="absolute top-0 left-0 mt-2.5 -ml-1 size-2 rounded-full bg-pale-ice sm:mt-4 lg:-mt-1 lg:-ml-0.5 opacity-0 shadow-[0_0_14px_4px_rgb(156_201_230/0.6)]"
            />

            {steps.map((step) => (
              <li key={step.title} data-step className="group relative">
                {/* Where the light meets this step, with a ring that breathes while it rests here */}
                <span
                  aria-hidden
                  className="absolute top-2.5 -left-6 -ml-0.75 sm:top-4 sm:-left-10 size-1.75 rounded-full border border-line-strong bg-deep-black transition-colors duration-650 group-data-on:border-ice-blue group-data-on:bg-ice-blue lg:-top-14 lg:left-0 lg:-mt-0.75 lg:ml-0"
                >
                  <span className="absolute -inset-2 rounded-full border border-ice-blue/60 opacity-0 group-data-active:animate-[journey-ring_2.6s_ease-out_infinite]" />
                </span>
                {/* While the light travels, the steps it is not resting on fall back into shadow */}
                <div className="grid-cols-[4rem_1fr] min-[360px]:grid-cols-[5rem_1fr] in-[li:last-child]:max-lg:pr-12 items-baseline max-lg:grid sm:max-lg:grid-cols-[9rem_1fr] transition-[translate,opacity] duration-1000 ease-standard group-data-active:-translate-y-1 group-in-data-playing:not-group-data-active:opacity-55">
                  {/* The year in outline, filled with ice blue from the bottom up while the light rests here */}
                  <p
                    className="relative w-fit font-display text-2xl leading-none min-[360px]:text-[1.75rem] font-light max-lg:row-span-2 sm:text-[2.75rem] lg:text-[clamp(3.25rem,4.6vw,5rem)]"
                  >
                    <span className="text-transparent transition-[-webkit-text-stroke-color] duration-1000 [-webkit-text-stroke:1px_var(--color-line-strong)] group-data-on:[-webkit-text-stroke-color:var(--color-ice-blue)]">
                      {step.mark}
                    </span>
                    <span aria-hidden className="absolute inset-0 text-ice-blue [clip-path:inset(100%_-2rem_-2rem_-2rem)] transition-[clip-path] duration-1000 ease-standard group-data-active:[clip-path:inset(-2rem)] [text-shadow:0_0_22px_rgb(156_201_230/0.45)]">
                      {step.mark}
                    </span>
                  </p>
                  <h3 className="font-display text-lg leading-tight font-light tracking-[0.04em] sm:text-2xl lg:mt-5 text-stone-gray transition-colors duration-650 group-data-on:text-bone lg:text-[clamp(1.5rem,1.9vw,2rem)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-xs text-sm leading-normal max-[359px]:text-[0.8125rem] lg:mt-3 lg:text-base lg:leading-relaxed text-stone-gray transition-colors duration-650 group-data-active:text-bone/85">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
