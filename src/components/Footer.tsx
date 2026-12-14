"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/tournament";
import { ExternalActionLink } from "./ExternalActionContext";
import { GamepadCrosshairOutline } from "./ThemeCornerDrawings";

function InstagramGlyph() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 text-frost"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-silver bg-[#040A13] text-snow"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <GamepadCrosshairOutline className="absolute right-0 bottom-0 hidden w-44 opacity-[0.12] sm:block" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Summary & Partner Logos */}
          <div className="min-w-0 md:col-span-5">
            <p className="font-display text-xl font-extrabold tracking-[0.06em] text-snow">
              {EVENT_CONFIG.eventName}
            </p>
            <p className="mt-1 font-mono text-xs font-medium tracking-[0.22em] text-frost">
              {EVENT_CONFIG.subheading}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              Organized by{" "}
              <span className="font-semibold text-snow">
                {EVENT_CONFIG.organizer}
              </span>{" "}
              <span className="text-mist/80">
                ({EVENT_CONFIG.coOrganizerNote})
              </span>
              <br />
              {EVENT_CONFIG.institution}
            </p>

            {/* Transparent Institutional & Organizer Logos */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Image
                src="/images/logo-ai-horizon.png"
                alt="AI Horizon"
                width={769}
                height={384}
                loading="lazy"
                className="h-9 w-auto object-contain sm:h-10"
              />
              <span aria-hidden="true" className="h-7 w-px bg-frost/20" />
              <Image
                src="/images/logo-bic.png"
                alt="Biratnagar International College"
                width={345}
                height={229}
                loading="lazy"
                className="h-9 w-auto object-contain sm:h-10"
              />
              <span aria-hidden="true" className="h-7 w-px bg-frost/20" />
              <Image
                src="/images/logo-ing.png"
                alt="ing"
                width={235}
                height={139}
                loading="lazy"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </div>
          </div>

          {/* Event Schedule & Venue */}
          <div className="min-w-0 md:col-span-4">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-frost uppercase">
              Event Information
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-snow">
              <li>
                <span className="text-mist">Event date:</span>{" "}
                <span className="font-medium">
                  1–2 January 2027 · {EVENT_CONFIG.startTime}
                </span>
              </li>
              <li className="text-mist">
                Day 1: 24-Hour Hackathon · Day 2: Esports, Music &amp; Food Fest
              </li>
              <li className="text-mist">
                {EVENT_CONFIG.venueName}
                <br />
                {EVENT_CONFIG.venueAddress}
              </li>
            </ul>
          </div>

          {/* Contact / Instagram */}
          <div className="min-w-0 md:col-span-3 md:text-right">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-frost uppercase">
              Instagram
            </p>
            <div className="mt-4 flex md:justify-end">
              <ExternalActionLink
                url={EVENT_CONFIG.instagramUrl}
                label="BIC AI HORIZON Instagram"
                constantName="SOCIAL_URLS.instagram"
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-frost/25 bg-storm px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-snow transition-all duration-200 hover:border-frost/60 hover:bg-arena focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost"
              >
                <InstagramGlyph />
                <span>{EVENT_CONFIG.instagramHandle}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-mist transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-snow"
                  aria-hidden="true"
                />
              </ExternalActionLink>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-silver pt-8 text-xs text-mist sm:flex-row sm:items-center">
          <p>{EVENT_CONFIG.copyright}</p>
          <p className="font-mono tracking-[0.14em] uppercase">
            {EVENT_CONFIG.organizer} · {EVENT_CONFIG.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
