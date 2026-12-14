"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Shield, Ticket, User, Users } from "lucide-react";
import type { GameConfig } from "@/config/tournament";
import { ExternalActionLink } from "./ExternalActionContext";
import { GameMotifIcon } from "./GameMotifIcons";

interface GamePanelProps {
  game: GameConfig;
  index: number;
}

export function GamePanel({ game, index }: GamePanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const isSolo = game.teamSize.toLowerCase().includes("solo");

  return (
    <motion.article
      id={`game-${game.id}`}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className={`group relative flex min-h-[480px] scroll-mt-24 flex-col justify-between overflow-hidden rounded-3xl border bg-storm shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_64px_rgba(0,0,0,0.65)] sm:min-h-[510px] ${
        game.isFreeEntry
          ? "border-frost/60 hover:border-ice"
          : "border-silver hover:border-frost/65"
      }`}
    >
      {/* Background Game Artwork with Moody Contrast & Subtle Hover Zoom */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={game.imageSrc}
          alt={game.imageAlt}
          fill
          loading="lazy"
          quality={85}
          sizes="(max-width: 767px) 100vw, 50vw"
          className={`object-cover ${game.imagePosition} brightness-[0.86] contrast-[1.08] transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.05] group-hover:brightness-95`}
        />
      </div>

      {/* Deep Gloomy Esports Contrast Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B14] via-[#071528]/68 to-[#061222]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-[#040A13]/98 via-[#071426]/88 to-transparent"
      />

      {/* Precision Esports Corner Reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-3.5 z-10 h-3.5 w-3.5 border-t border-l border-frost/45 transition-colors duration-300 group-hover:border-ice"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 z-10 h-3.5 w-3.5 border-t border-r border-frost/45 transition-colors duration-300 group-hover:border-ice"
      />

      {/* Top Tournament Metadata Row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 p-6 sm:p-7">
        <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-frost/25 bg-abyss/80 px-3.5 py-1.5 backdrop-blur-md">
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-amber">
            {game.slotCode}
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-frost/25" />
          <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-ice uppercase">
            {game.eyebrow}
          </span>
        </div>

        {/* Distinct Fee Treatment: FREE ENTRY vs Paid */}
        {game.isFreeEntry ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-frost bg-ice px-3.5 py-1.5 font-mono text-xs font-bold tracking-[0.12em] text-navy shadow-sm">
            <Ticket className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            {game.feeLabel}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-frost/25 bg-abyss/80 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-snow backdrop-blur-md">
            {game.feeLabel.toUpperCase()}
          </span>
        )}
      </div>

      {/* Bottom Arena Match Card Details */}
      <div className="relative z-10 mt-auto flex flex-col gap-5 p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-frost/30 bg-arena/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-frost backdrop-blur-sm">
              <Shield className="h-3 w-3 text-amber" aria-hidden="true" />
              {game.formatBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-frost/20 bg-abyss/75 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-mist backdrop-blur-sm">
              <GameMotifIcon gameId={game.id} className="h-3 w-3 text-ice" />
              {game.gearTag}
            </span>
          </div>

          <h3 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-snow sm:text-[2.15rem]">
            {game.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mist sm:text-base">
            {game.description}
          </p>
        </div>

        {/* Structured 3-Cell Registration Spec Strip */}
        <dl className="grid grid-cols-3 gap-2 rounded-2xl border border-frost/20 bg-abyss/85 p-3.5 backdrop-blur-md">
          <div className="min-w-0">
            <dt className="font-mono text-[9px] font-medium tracking-[0.14em] text-frost/80 uppercase">
              Registration
            </dt>
            <dd className="mt-1 truncate text-xs font-semibold text-snow sm:text-[13px]">
              {game.registrationType}
            </dd>
          </div>

          <div className="min-w-0 border-l border-frost/15 pl-2.5 sm:pl-3">
            <dt className="font-mono text-[9px] font-medium tracking-[0.14em] text-frost/80 uppercase">
              Squad
            </dt>
            <dd className="mt-1 flex items-center gap-1.5 truncate text-xs font-semibold text-ice sm:text-[13px]">
              {isSolo ? (
                <User className="h-3.5 w-3.5 shrink-0 text-frost" aria-hidden="true" />
              ) : (
                <Users className="h-3.5 w-3.5 shrink-0 text-frost" aria-hidden="true" />
              )}
              <span className="truncate">{game.teamSize}</span>
            </dd>
          </div>

          <div className="min-w-0 border-l border-frost/15 pl-2.5 sm:pl-3">
            <dt className="font-mono text-[9px] font-medium tracking-[0.14em] text-frost/80 uppercase">
              Entry Fee
            </dt>
            <dd
              className={`mt-1 truncate text-xs font-bold sm:text-[13px] ${
                game.isFreeEntry
                  ? "font-mono tracking-wider text-frost"
                  : "text-snow"
              }`}
            >
              {game.feeLabel}
            </dd>
          </div>
        </dl>

        {/* Action Button */}
        <ExternalActionLink
          url={game.registrationUrl}
          label={game.title}
          constantName={game.configConstantName}
          className={`group/btn inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.14em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ice ${
            game.isFreeEntry
              ? "bg-ice text-navy shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:bg-snow"
              : "bg-snow text-navy shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:bg-ice"
          }`}
        >
          <span>{game.ctaLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            aria-hidden="true"
          />
        </ExternalActionLink>
      </div>
    </motion.article>
  );
}
