"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const items = [
  { title: "Home furniture", text: "Sofas, beds, dining sets and storage in finishes that suit your home.", detail: "Living · Bedroom · Dining", tone: "#E4DACB" },
  { title: "Office furniture", text: "Workstations, cabins and seating that keep a team comfortable and focused.", detail: "Desks · Chairs · Cabins", tone: "#D9CFBF" },
  { title: "Modular kitchens", text: "Planned around how you cook, with smart storage and clean lines.", detail: "L-shape · Straight · Parallel", tone: "#E4DACB" },
  { title: "Wardrobes", text: "Sliding and hinged wardrobes built to the inch for your bedroom.", detail: "Sliding · Hinged · Walk-in", tone: "#D9CFBF" },
];

function Icon({ i }: { i: number }) {
  const common = { fill: "none", stroke: "#1F3A2E", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
      {i === 0 && (<g {...common}><rect x="14" y="52" width="92" height="36" rx="10" /><rect x="22" y="38" width="76" height="24" rx="8" /><path d="M26 88v10M94 88v10" /></g>)}
      {i === 1 && (<g {...common}><rect x="12" y="44" width="96" height="10" rx="2" /><path d="M24 54v42M96 54v42" /><rect x="40" y="54" width="40" height="26" rx="2" /><path d="M50 22h20l4 14H46z" /></g>)}
      {i === 2 && (<g {...common}><rect x="12" y="20" width="96" height="26" rx="2" /><rect x="12" y="66" width="96" height="34" rx="2" /><path d="M12 58h96M40 20v26M72 20v26M40 66v34M72 66v34" /></g>)}
      {i === 3 && (<g {...common}><rect x="22" y="14" width="76" height="92" rx="2" /><path d="M60 14v92M52 60v8M68 60v8" /></g>)}
    </svg>
  );
}

export default function Collections() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="collections" className="mx-auto max-w-6xl px-6 pb-12 pt-28">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text">Collections</span>
          <h2 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-forest">Furniture for every room you live and work in</h2>
        </div>
        <a href="#enquire" className="border-b border-forest pb-1 font-semibold text-forest">Ask for the full catalogue</a>
      </Reveal>
      <div className="flex flex-wrap gap-6">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08} className="min-w-[240px] flex-1 basis-[250px]">
            <motion.button
              type="button"
              onHoverStart={() => setActive(i)}
              onHoverEnd={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              whileHover={{ y: -6 }}
              className="group flex h-full w-full flex-col gap-5 text-left"
            >
              <span
                className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden"
                style={{ background: it.tone }}
              >
                <motion.span animate={{ scale: active === i ? 1.12 : 1, rotate: active === i ? -3 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 16 }}>
                  <Icon i={i} />
                </motion.span>
                <span className="absolute inset-x-0 bottom-0 bg-forest px-5 py-3 text-sm font-medium text-cream transition-transform duration-300" style={{ transform: active === i ? "translateY(0)" : "translateY(100%)" }}>
                  {it.detail}
                </span>
              </span>
              <span className="font-serif text-3xl font-semibold text-forest">{it.title}</span>
              <span className="text-[15px] leading-relaxed text-muted">{it.text}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
