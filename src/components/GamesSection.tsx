"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GAMES_CONFIG } from "@/config/tournament";
import { GamePanel } from "./GamePanel";
import {
  CarAndFootballOutline,
  TacticalRifleOutline,
} from "./ThemeCornerDrawings";

export function GamesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="games"
      className="bg-horizon-dots relative overflow-hidden border-y border-silver bg-storm py-16 text-snow sm:py-22"
    >
      {/* Subtle atmospheric gloom radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(16,44,80,0.35),transparent_70%)]"
      />

      {/* Corner Gaming Weapons, Car & Football Blueprint Outlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <TacticalRifleOutline className="absolute top-3 right-0 w-48 opacity-[0.16] sm:w-64 lg:w-76 lg:opacity-[0.24]" />
        <CarAndFootballOutline className="absolute bottom-2 left-0 w-48 opacity-[0.16] sm:w-64 lg:w-76 lg:opacity-[0.24]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.22em] text-frost uppercase">
              <span className="h-2 w-2 rounded-full bg-crimson" aria-hidden="true" />
              Day 02 Esports Lineup · 4 Featured Titles
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-snow sm:text-5xl lg:text-[3.5rem]">
              CHOOSE YOUR BATTLE
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-mist sm:text-lg">
            Select your game and secure your place in the tournament.
          </p>
        </motion.div>

        {/* Equal-Priority 2x2 Arena Grid (1 col mobile, 2 cols tablet & desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {GAMES_CONFIG.map((game, index) => (
            <GamePanel key={game.id} game={game} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
