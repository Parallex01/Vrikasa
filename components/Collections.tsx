
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const items = [
  {
    title: "Home furniture",
    text: "Sofas, beds, dining sets and storage in finishes that suit your home.",
    detail: "Living · Bedroom · Dining",
    image: "/furniture.png",
  },
  {
    title: "Office furniture",
    text: "Workstations, cabins and seating that keep a team comfortable and focused.",
    detail: "Desks · Chairs · Cabins",
    image: "/office.png",
  },
  {
    title: "Modular kitchens",
    text: "Planned around how you cook, with smart storage and clean lines.",
    detail: "L-shape · Straight · Parallel",
    image: "/kitchen.png",
  },
  {
    title: "Wardrobes",
    text: "Sliding and hinged wardrobes built to the inch for your bedroom.",
    detail: "Sliding · Hinged · Walk-in",
    image: "/wardrobe.png",
  },
];

export default function Collections() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="collections"
      className="mx-auto max-w-7xl px-6 pb-20 pt-28 lg:px-10"
    >
      {/* Section heading */}
      <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-brass-text">
            Explore our collections
          </span>

          <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-forest sm:text-5xl lg:text-6xl">
            Thoughtful furniture.
            <br />
            <span className="italic text-brass-text">
              Beautifully lived in.
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            Discover thoughtfully crafted furniture and interior solutions
            designed to bring comfort, functionality and character to every space.
          </p>
        </div>

        <a
          href="#enquire"
          className="group inline-flex items-center gap-3 border-b border-forest pb-2 text-sm font-semibold text-forest transition-colors hover:border-brass hover:text-brass-text"
        >
          Request full catalogue
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </Reveal>

      {/* Collection cards */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <motion.article
              onHoverStart={() => setActive(i)}
              onHoverEnd={() => setActive(null)}
              className="group"
            >
              {/* Image container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#e8dfd1]">
                <Image
                  src={it.image}
                  alt={it.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Image overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-60"
                  }`}
                />

                {/* Bottom detail */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-5 transition-all duration-500 ${
                    active === i
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <span className="text-xs font-medium tracking-wide text-cream">
                    {it.detail}
                  </span>
                </div>

                {/* Number */}
                <span className="absolute right-5 top-5 font-serif text-sm italic text-white/90">
                  0{i + 1}
                </span>
              </div>

              {/* Card content */}
              <div className="pt-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-6 bg-brass transition-all duration-300 group-hover:w-12" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brass-text">
                    Collection
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-forest transition-colors group-hover:text-brass-text">
                  {it.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.8] text-muted">
                  {it.text}
                </p>

                <a
                  href="#enquire"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:text-brass-text"
                >
                  Enquire now
                  <span>↗</span>
                </a>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
