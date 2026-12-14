"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Gamepad2,
  Music,
  Terminal,
  Trophy,
  UtensilsCrossed,
} from "lucide-react";
import { EVENT_CONFIG, type FestivalVibeItem } from "@/config/tournament";
import {
  CodingTerminalOutline,
  MusicFestOutline,
} from "./ThemeCornerDrawings";

function VibeIcon({ id }: { id: FestivalVibeItem["id"] }) {
  switch (id) {
    case "tech":
      return <Terminal className="h-4 w-4 text-frost" aria-hidden="true" />;
    case "games":
      return <Gamepad2 className="h-4 w-4 text-crimson" aria-hidden="true" />;
    case "music":
      return <Music className="h-4 w-4 text-amber" aria-hidden="true" />;
    case "food":
      return (
        <UtensilsCrossed className="h-4 w-4 text-ice" aria-hidden="true" />
      );
  }
}

export function IntroSection() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="introduction"
      className="bg-horizon-grid relative overflow-hidden bg-abyss py-16 text-snow sm:py-20 lg:py-24"
    >
      {/* Subtle dark atmospheric top gradient blend from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-abyss to-transparent"
      />

      {/* Corner Blueprint Outlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <CodingTerminalOutline className="absolute top-4 right-0 w-40 opacity-[0.14] sm:w-52 lg:w-64 lg:opacity-[0.2]" />
        <MusicFestOutline className="absolute bottom-0 left-0 hidden w-44 opacity-[0.14] sm:block lg:w-60 lg:opacity-[0.2]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Asymmetric Spread + Subtle Tech Terminal Tag */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
          <motion.div {...reveal(0)} className="min-w-0 lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-frost uppercase">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
              {EVENT_CONFIG.coOrganizerNote}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-snow sm:text-4xl lg:text-[3.1rem]">
              {EVENT_CONFIG.introHeading}
            </h2>
            <div className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-lg border border-frost/20 bg-storm px-3 py-1.5 font-mono text-[11px] text-mist">
              <span className="text-amber">$</span>
              <span className="break-words">run horizon-fest --year=2027 --campus=bic</span>
            </div>
          </motion.div>

          <motion.div {...reveal(0.08)} className="min-w-0 lg:col-span-7 lg:pt-6">
            <p className="text-base font-normal leading-[1.7] text-mist sm:text-lg lg:text-xl">
              {EVENT_CONFIG.introDescription}
            </p>
          </motion.div>
        </div>

        {/* Two-Day Festival Breakdown (Day 1 Hackathon -> Day 2 Horizon Fest Esports & Carnival) */}
        <motion.div
          {...reveal(0.12)}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12"
        >
          {EVENT_CONFIG.scheduleDays.map((day) => (
            <div
              key={day.dayLabel}
              className={`relative overflow-hidden rounded-3xl border p-6 transition-colors duration-300 sm:p-7 ${
                day.isEsportsMain
                  ? "border-frost/40 bg-gradient-to-br from-navy via-arena to-storm text-snow shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
                  : "border-silver bg-storm/90 text-snow shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-[0.16em] ${
                      day.isEsportsMain
                        ? "bg-crimson text-snow"
                        : "border border-frost/30 bg-arena text-frost"
                    }`}
                  >
                    {day.dayLabel}
                  </span>
                  <span className="font-mono text-xs tracking-[0.12em] text-ice">
                    {day.dateLabel}
                  </span>
                </div>

                {day.isEsportsMain ? (
                  <Trophy className="h-5 w-5 text-amber" aria-hidden="true" />
                ) : (
                  <Terminal className="h-5 w-5 text-frost" aria-hidden="true" />
                )}
              </div>

              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-snow sm:text-2xl">
                {day.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist sm:text-[15px]">
                {day.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {day.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.08em] ${
                      day.isEsportsMain
                        ? "border-frost/25 bg-abyss/50 text-ice"
                        : "border-silver bg-abyss/60 text-mist"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Compact 4-Pillar Festival Vibe Strip: Tech & Coding, Games, Music & Food Fest */}
        <motion.div
          {...reveal(0.16)}
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {EVENT_CONFIG.festivalVibes.map((vibe) => (
            <div
              key={vibe.id}
              className="flex items-start gap-3.5 rounded-2xl border border-silver bg-storm/80 px-4 py-3.5 transition-colors hover:border-frost/40 hover:bg-arena/70"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-frost/20 bg-abyss">
                <VibeIcon id={vibe.id} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-frost/80">
                  {vibe.codeTag}
                </p>
                <p className="font-display text-sm font-bold text-snow">
                  {vibe.label}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-mist">
                  {vibe.detail}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
