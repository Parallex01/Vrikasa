
"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import RoomScene from "./RoomScene";
import { brand } from "@/lib/config";

const services = [
  "Custom Furniture",
  "Modular Kitchens",
  "Wardrobes",
  "Complete Interiors",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden bg-cream pt-28"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType === "touch") return;

        const rect = el.getBoundingClientRect();

        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }}
    >
      {/* Background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(450px circle at var(--mx, 75%) var(--my, 40%), rgba(197,138,74,0.10), transparent 75%)",
        }}
      />

      {/* Main hero */}
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-20 pt-12 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-16 lg:pb-24 lg:pt-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col items-start">

          {/* Brand introduction */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-9 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-brass" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-text sm:text-xs">
              Thoughtful spaces. Timeless living.
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="font-serif text-[clamp(3.7rem,6.8vw,6.8rem)] font-medium leading-[0.94] tracking-[-0.045em] text-forest">
            <motion.span
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Furniture
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-1 block italic text-brass-text"
            >
              that feels
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              like home.
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-8 max-w-[430px] text-base leading-[1.9] text-muted sm:text-lg"
          >
            From statement furniture to thoughtfully designed
            interiors, we create spaces that reflect your style,
            complement your lifestyle and feel uniquely yours.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <a
              href="#collections"
              className="group inline-flex items-center gap-5 bg-forest px-7 py-[18px] text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-ink"
            >
              Explore collections
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#studio"
              className="group inline-flex items-center gap-2 border-b border-forest/30 py-3 text-sm font-semibold text-forest transition-all hover:border-brass hover:text-brass-text"
            >
              Customise your space
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-12 flex items-center gap-3"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#A87942"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>

            <span className="text-xs tracking-wide text-muted">
              Visit our studio · {brand.address}
            </span>
          </motion.div>
        </div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            delay: 0.25,
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative min-w-0 lg:pl-2"
        >
          {/* Main image */}
          <div className="relative">

            {/* Offset frame */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full border border-brass/30 sm:-right-5 sm:-top-5"
            />

            <div className="relative overflow-hidden bg-[#e8dfd1]">
              <RoomScene />
            </div>

            {/* Image corner label */}
            <div className="absolute left-5 top-5 bg-cream/90 px-4 py-3 backdrop-blur-sm sm:left-7 sm:top-7">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-brass-text">
                The art of living
              </p>
              <p className="mt-1 font-serif text-lg italic text-forest">
                Designed around you.
              </p>
            </div>
          </div>

          {/* Floating caption */}
          <div className="absolute -bottom-7 right-4 bg-forest px-6 py-5 shadow-xl sm:right-9 sm:px-9">
            <p className="font-serif text-2xl italic text-cream">
              Made to belong.
            </p>
            <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#d5b88f]">
              Your space, your story
            </p>
          </div>

          {/* Decorative side text */}
          <span className="absolute -right-9 top-12 hidden text-[9px] font-semibold uppercase tracking-[0.3em] text-brass-text [writing-mode:vertical-rl] lg:block">
            Designed with intention
          </span>
        </motion.div>
      </div>

      {/* SERVICES STRIP */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="relative border-t border-sand/80"
      >
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-8 gap-y-5 px-6 py-7 sm:px-10 lg:px-16">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass-text">
            What we create
          </span>

          {services.map((service, i) => (
            <div key={service} className="flex items-center gap-3">
              <span className="h-1 w-1 rounded-full bg-brass" />
              <span className="text-xs font-medium tracking-wide text-forest sm:text-sm">
                {service}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
