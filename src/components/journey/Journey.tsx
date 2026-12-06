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
 * Five steps on one line, moved by scrolling. On wide screens the section holds
 * the screen while a point of light travels from 01 to 05, resting on each step:
 * its number fills with ice blue, a spotlight sits behind it and the others dim.
 * The page moves on only after Deliver. On narrow screens the line runs down
 * the list and the light follows the scroll. With reduced motion every step is lit.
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
          // Must match the staged:lg: classes below.
          held: "(prefers-reduced-motion: no-preference) and (min-height: 560px) and (min-width: 1024px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { held, motion } = context.conditions!;
          if (!motion) {
            items.forEach((item) => (item.dataset.on = ""));
            return;
          }
          const wide = held;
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
              : at * length() + 110;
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
              once: true,
            },
          });

          // Held: the runway is the scroll distance. The last stretch rests on Deliver before the page moves on.
          ScrollTrigger.create({
            trigger: wide ? runway.current : ol,
            start: wide ? "top top" : "top 65%",
            end: wide ? "bottom bottom" : "bottom 70%",
            scrub: 0.6,
            onUpdate: (self) =>
              draw(settle(self.progress * (LAST + (wide ? 0.7 : 0.4)))),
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
      id="journey"
      aria-labelledby="journey-title"
      className="bg-deep-black"
    >
      {/* On wide screens the runway gives the scroll distance and the inner block stays on screen */}
      <div ref={runway} className="staged:lg:h-[360svh]">
        <div className="gutter overflow-hidden py-24 lg:py-40 staged:lg:sticky staged:lg:top-0 staged:lg:flex staged:lg:h-svh staged:lg:flex-col staged:lg:justify-center staged:lg:py-0 staged:lg:pt-16">
          <div className="overflow-hidden pb-2">
            <div data-reveal>
              <SectionHeading
                id="journey-title"
                title={site.journey.title}
                copy={site.journey.copy}
              />
            </div>
          </div>

          <ol
            ref={list}
            className="relative mt-16 grid gap-14 pl-10 lg:mt-28 [@media(max-height:819px)]:lg:mt-16 lg:grid-cols-5 lg:gap-8 lg:pt-14 lg:pl-0"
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
              className="absolute top-0 left-0 -mt-1 -ml-1 size-2 rounded-full bg-pale-ice opacity-0 shadow-[0_0_14px_4px_rgb(156_201_230/0.6)]"
            />

            {steps.map((step, i) => (
              <li key={step.title} data-step className="group relative">
                {/* Where the light meets this step, with a ring that breathes while it rests here */}
                <span
                  aria-hidden
                  className="absolute top-2 -left-10 -ml-0.75 size-1.75 rounded-full border border-line-strong bg-deep-black transition-colors duration-650 group-data-on:border-ice-blue group-data-on:bg-ice-blue lg:-top-14 lg:left-0 lg:-mt-0.75 lg:ml-0"
                >
                  <span className="absolute -inset-2 rounded-full border border-ice-blue/60 opacity-0 group-data-active:animate-[journey-ring_2.6s_ease-out_infinite]" />
                </span>
                {/* While the light travels, the steps it is not resting on fall back into shadow */}
                <div className="transition-[translate,opacity] duration-1000 ease-standard group-data-active:-translate-y-1 group-in-data-playing:not-group-data-active:opacity-55">
                  {/* An outlined number, filled with ice blue from the bottom up while the light rests here */}
                  <p
                    aria-hidden
                    className="relative w-fit font-display text-[clamp(3.25rem,5vw,5.5rem)] leading-none font-light"
                  >
                    <span className="text-transparent transition-[-webkit-text-stroke-color] duration-1000 [-webkit-text-stroke:1px_var(--color-line-strong)] group-data-on:[-webkit-text-stroke-color:var(--color-ice-blue)]">
                      0{i + 1}
                    </span>
                    <span className="absolute inset-0 text-ice-blue [clip-path:inset(100%_-2rem_-2rem_-2rem)] transition-[clip-path] duration-1000 ease-standard group-data-active:[clip-path:inset(-2rem)] [text-shadow:0_0_22px_rgb(156_201_230/0.45)]">
                      0{i + 1}
                    </span>
                  </p>
                  <h3 className="mt-5 font-display text-2xl font-light tracking-[0.04em] text-stone-gray transition-colors duration-650 group-data-on:text-bone lg:text-[clamp(1.5rem,1.9vw,2rem)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs leading-relaxed text-stone-gray transition-colors duration-650 group-data-active:text-bone/85">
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
