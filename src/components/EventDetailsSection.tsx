"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Compass, MapPin } from "lucide-react";
import { EVENT_CONFIG } from "@/config/tournament";
import { FoodFestOutline } from "./ThemeCornerDrawings";

export function EventDetailsSection() {
  const prefersReducedMotion = useReducedMotion();

  const detailItems = [
    {
      label: "DATE",
      primary: EVENT_CONFIG.datesFull,
      secondary: `${EVENT_CONFIG.startTime} · Day 1 Hackathon & Day 2 Esports`,
      Icon: CalendarDays,
      accentBg: "bg-arena text-frost border border-frost/25",
    },
    {
      label: "VENUE",
      primary: EVENT_CONFIG.venueName,
      secondary: EVENT_CONFIG.venueAddress,
      Icon: MapPin,
      accentBg: "bg-crimson/15 text-crimson border border-crimson/35",
    },
    {
      label: "ORGANIZED BY",
      primary: EVENT_CONFIG.organizer,
      secondary: `${EVENT_CONFIG.coOrganizerNote} · ${EVENT_CONFIG.institution}`,
      Icon: Compass,
      accentBg: "bg-amber/15 text-amber border border-amber/35",
    },
  ];

  return (
    <section
      id="event-details"
      className="bg-horizon-grid relative overflow-hidden bg-abyss py-16 text-snow sm:py-22"
    >
      {/* Corner Food & Festival Outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <FoodFestOutline className="absolute top-2 right-0 w-40 opacity-[0.14] sm:w-52 lg:w-60 lg:opacity-[0.2]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-frost uppercase">
              Festival Logistics
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-snow sm:text-5xl">
              SAVE THE DATE
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.16em] text-mist uppercase">
            {EVENT_CONFIG.startTime} · Biratnagar
          </p>
        </motion.div>

        {/* Horizontal 3-Column Event Details Strip */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-silver bg-storm/95 shadow-[0_14px_38px_rgba(0,0,0,0.35)] sm:mt-12">
          <div className="grid grid-cols-1 divide-y divide-silver md:grid-cols-3 md:divide-x md:divide-y-0">
            {detailItems.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={item.label}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 14 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                  className="group flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-arena/65 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-[0.2em] text-frost/85">
                      {item.label}
                    </span>
                    <motion.span
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }
                      }
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-transform duration-300 ${item.accentBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-display text-xl font-bold leading-snug tracking-[-0.015em] text-snow sm:text-2xl">
                        {item.primary}
                      </p>
                      <p className="mt-1.5 text-sm text-mist">
                        {item.secondary}
                      </p>
                    </div>

                    {item.label === "DATE" && (
                      <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                        <span className="inline-flex items-center gap-2 rounded-lg border border-frost/25 bg-abyss/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-frost">
                          <span className="text-amber">JAN 01</span>
                          <span className="text-mist">24H HACKATHON</span>
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-lg border border-crimson/40 bg-crimson/15 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-snow">
                          <span className="text-crimson">JAN 02</span>
                          <span>ESPORTS &amp; FEST</span>
                        </span>
                      </div>
                    )}

                    {item.label === "VENUE" && (
                      <div className="flex shrink-0 items-center gap-2.5">
                        <Image
                          src="/images/logo-bic.png"
                          alt="Biratnagar International College logo"
                          width={345}
                          height={229}
                          loading="lazy"
                          className="h-9 w-auto object-contain"
                        />
                        <Image
                          src="/images/logo-ing.png"
                          alt="ing logo"
                          width={235}
                          height={139}
                          loading="lazy"
                          className="h-6 w-auto object-contain"
                        />
                      </div>
                    )}

                    {item.label === "ORGANIZED BY" && (
                      <Image
                        src="/images/logo-ai-horizon.png"
                        alt="AI Horizon logo"
                        width={769}
                        height={384}
                        loading="lazy"
                        className="h-9 w-auto shrink-0 object-contain"
                      />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Designed Dark Winter Campus Venue Showcase */}
        <motion.figure
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="group relative mt-6 overflow-hidden rounded-3xl border border-frost/25 bg-storm shadow-[0_20px_56px_rgba(0,0,0,0.5)]"
        >
          {/* Subtle HUD Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-20 h-4 w-4 border-t border-l border-frost/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 z-20 h-4 w-4 border-t border-r border-frost/50"
          />

          <div className="relative aspect-[16/9] w-full lg:aspect-[16/8.4]">
            <Image
              src="/images/bic-campus-winter.jpg"
              alt="Biratnagar International College campus illuminated at night during a snowy winter esports festival"
              fill
              loading="lazy"
              quality={90}
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-[50%_50%] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            />

            {/* Bottom courtyard gradient scrim keeping the entire campus & courts cleanly visible */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#040A13]/95 via-[#061120]/60 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-[#040A13]/55 to-transparent"
            />

            <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-5 text-snow sm:flex-row sm:items-end sm:justify-between sm:p-7 lg:px-9 lg:pb-7">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-frost uppercase sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                  Hackathon · Esports · Music · Food Fest
                </p>
                <p className="mt-1 font-display text-base font-semibold tracking-tight sm:text-xl">
                  Two days of coding, competitive gaming, live beats, and winter festival energy at BIC.
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-amber sm:text-xs">
                1–2 JAN 2027 · 10 AM
              </span>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
