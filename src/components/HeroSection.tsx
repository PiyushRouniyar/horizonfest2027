"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Gamepad2,
  MapPin,
  Terminal,
} from "lucide-react";
import { EVENT_CONFIG, GAMES_CONFIG } from "@/config/tournament";
import { GameMotifIcon } from "./GameMotifIcons";
import { Snowfall } from "./Snowfall";
import {
  CodingTerminalOutline,
  FoodFestOutline,
  GamepadCrosshairOutline,
  MusicFestOutline,
} from "./ThemeCornerDrawings";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.75,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-abyss pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Background Snowy Mountain Landscape — Stormy Dark Winter Grade */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { y: parallaxY, scale: parallaxScale }
        }
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-winter.jpg"
          alt="Snow-covered alpine mountain peaks and pine forest under a stormy winter night sky"
          fill
          preload
          quality={90}
          sizes="100vw"
          className="object-cover object-[50%_40%] brightness-[0.58] contrast-[1.15] saturate-[0.82]"
        />
      </motion.div>

      {/* Deep Gloomy Storm Atmosphere, Vignette & Poster Circuit Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-b from-[#040B14]/82 via-[#071425]/62 to-[#050C17]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_75%_55%_at_50%_42%,transparent_15%,rgba(4,10,19,0.78)_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-horizon-grid pointer-events-none absolute inset-0 z-[6] opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[7] h-56 bg-gradient-to-t from-[#050C17] via-[#050C17]/75 to-transparent"
      />

      {/* Lightweight Foreground Snowfall */}
      <Snowfall />

      {/* Theme Outline Drawings in Hero Corners (Tech, Music, Food, Gaming) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[8] overflow-hidden select-none"
      >
        <CodingTerminalOutline className="absolute top-20 left-0 w-40 opacity-[0.18] sm:top-22 sm:w-52 lg:w-68 lg:opacity-[0.26]" />
        <MusicFestOutline className="absolute top-20 right-0 w-40 opacity-[0.18] sm:top-22 sm:w-52 lg:w-68 lg:opacity-[0.25]" />
        <FoodFestOutline className="absolute bottom-4 left-0 hidden w-44 opacity-[0.18] sm:block lg:w-60 lg:opacity-[0.24]" />
        <GamepadCrosshairOutline className="absolute right-0 bottom-4 hidden w-48 opacity-[0.2] sm:block lg:w-68 lg:opacity-[0.28]" />
      </div>

      {/* Center Editorial + Tech/Esports Arena Stack */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-6xl flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        {/* Official Organizer & Institutional Partners Bar (AI Horizon · BIC · ing) */}
        <motion.div
          {...fadeUp(0.03)}
          className="mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-4 rounded-2xl border border-frost/20 bg-abyss/70 px-5 py-2.5 backdrop-blur-md sm:gap-6 sm:rounded-full sm:px-7"
        >
          <Image
            src="/images/logo-ai-horizon.png"
            alt="AI Horizon"
            width={769}
            height={384}
            preload
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span aria-hidden="true" className="h-6 w-px bg-frost/25" />
          <Image
            src="/images/logo-bic.png"
            alt="Biratnagar International College"
            width={345}
            height={229}
            preload
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span aria-hidden="true" className="h-6 w-px bg-frost/25" />
          <Image
            src="/images/logo-ing.png"
            alt="ing"
            width={235}
            height={139}
            preload
            className="h-6 w-auto object-contain sm:h-7"
          />
        </motion.div>

        {/* Top Organizer & Tech-Esports Code Tag */}
        <motion.div
          {...fadeUp(0.05)}
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-frost/25 bg-abyss/80 px-4 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] text-ice backdrop-blur-md sm:gap-2.5 sm:text-xs sm:tracking-[0.2em]"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
          <span>{EVENT_CONFIG.organizerIntroLabel}</span>
        </motion.div>

        {/* Subtle Terminal Code Vibe Line */}
        <motion.p
          {...fadeUp(0.1)}
          className="mt-3 inline-flex max-w-full flex-wrap items-center justify-center gap-2 px-2 font-mono text-[11px] tracking-[0.04em] text-frost/80 sm:tracking-[0.08em]"
        >
          <Terminal className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
          <span className="break-words">
            &lt;festival mode=&quot;hackathon + esports + music + food&quot; /&gt;
          </span>
        </motion.p>

        {/* Precision HUD Framing Brackets around Hero Monumental Title */}
        <motion.div
          {...fadeUp(0.16)}
          className="relative mt-4 px-4 py-2 sm:px-10 sm:py-3"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-frost/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-frost/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-frost/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-frost/55"
          />

          <h1 className="font-display text-[clamp(2.65rem,9.5vw,7.4rem)] font-extrabold leading-[0.88] tracking-[-0.035em] text-snow drop-shadow-[0_10px_36px_rgba(0,0,0,0.65)]">
            <span className="block">{EVENT_CONFIG.mainHeadingLines[0]}</span>
            <span className="mt-1 block text-ice">
              {EVENT_CONFIG.mainHeadingLines[1]}
            </span>
          </h1>
        </motion.div>

        {/* Esports Subheading with Poster Crimson & Amber Accents */}
        <motion.div
          {...fadeUp(0.24)}
          className="mt-4 inline-flex max-w-full items-center gap-2.5 sm:gap-3"
        >
          <span aria-hidden="true" className="h-px w-4 shrink-0 bg-crimson sm:w-10" />
          <p className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-[0.14em] text-frost sm:text-base sm:tracking-[0.22em] md:text-lg">
            <Gamepad2 className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
            <span>{EVENT_CONFIG.subheading}</span>
          </p>
          <span aria-hidden="true" className="h-px w-4 shrink-0 bg-crimson sm:w-10" />
        </motion.div>

        <motion.p
          {...fadeUp(0.32)}
          className="mt-5 max-w-2xl text-base font-normal leading-relaxed text-mist sm:text-lg"
        >
          {EVENT_CONFIG.heroDescription}
        </motion.p>

        {/* Event Info Strip */}
        <motion.div
          {...fadeUp(0.4)}
          className="mt-7 flex flex-col items-center gap-2.5 rounded-2xl border border-frost/20 bg-abyss/75 px-5 py-3 text-[11px] font-medium tracking-[0.14em] text-snow backdrop-blur-md sm:flex-row sm:gap-6 sm:rounded-full sm:px-7 sm:text-xs"
        >
          <span className="inline-flex items-center gap-2 text-ice">
            <Calendar className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            {EVENT_CONFIG.datesShort}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-frost/25 sm:block"
          />
          <span className="inline-flex items-center gap-2 text-snow">
            <MapPin className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
            {EVENT_CONFIG.institution.toUpperCase()}
          </span>
        </motion.div>

        {/* Highlighted Interactive Primary Hero CTA: REGISTER NOW */}
        <motion.div
          {...fadeUp(0.48)}
          className="mt-8 flex w-full max-w-xs justify-center sm:max-w-none"
        >
          <motion.a
            href="#games"
            whileHover={
              prefersReducedMotion ? undefined : { y: -2, scale: 1.025 }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.975 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className="group relative inline-flex min-h-[56px] w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-snow/80 bg-gradient-to-r from-[#F8FBFF] via-[#DCEEFF] to-[#A8D3F5] px-10 py-4 text-sm font-extrabold tracking-[0.18em] text-navy shadow-[0_14px_38px_rgba(168,211,245,0.42),0_0_0_4px_rgba(168,211,245,0.16)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(168,211,245,0.62),0_0_0_6px_rgba(220,238,255,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost sm:w-auto sm:px-12"
          >
            {/* Interactive hover light sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[180%] -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%]"
            />

            <span className="relative z-10 flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber" />
            </span>
            <span className="relative z-10">REGISTER NOW</span>
            <ArrowUpRight
              className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>

        {/* Equal-Priority 4-Game Roster Bar */}
        <motion.div
          {...fadeUp(0.55)}
          className="mt-8 grid w-full max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {GAMES_CONFIG.map((game) => (
            <a
              key={game.id}
              href={`#game-${game.id}`}
              className="group flex items-center gap-3 rounded-xl border border-frost/20 bg-abyss/80 px-3.5 py-3 text-left backdrop-blur-md transition-all duration-200 hover:border-frost/60 hover:bg-arena/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-frost/20 bg-storm text-frost transition-colors group-hover:border-frost/45 group-hover:text-snow">
                <GameMotifIcon gameId={game.id} className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[9px] font-semibold tracking-[0.16em] text-amber">
                  {game.slotCode}
                </p>
                <p className="truncate font-display text-xs font-bold tracking-wide text-snow sm:text-sm">
                  {game.title}
                </p>
              </div>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-mist transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-snow"
                aria-hidden="true"
              />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        {...fadeUp(0.62)}
        className="relative z-20 mt-6 flex justify-center"
      >
        <a
          href="#introduction"
          aria-label="Scroll down to event introduction"
          className="group inline-flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-mist transition-colors hover:text-snow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost"
        >
          <span>SCROLL</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-frost/25 bg-storm/65"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
