"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import RoomScene from "./RoomScene";
import { brand } from "@/lib/config";

const line1 = ["Smart", "living."];
const line2 = ["Beautifully", "crafted."];

function Words({ words, base }: { words: string[]; base: number }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: base + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden pt-28"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(420px circle at var(--mx, 30%) var(--my, 30%), rgba(197,138,74,0.18), transparent 70%)" }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-6 pb-24 pt-10">
        <div className="flex min-w-[300px] flex-1 basis-[460px] flex-col gap-7">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text"
          >
            Furniture &amp; Living · Lucknow
          </motion.span>
          <h1 className="font-serif text-6xl font-medium leading-[0.98] text-forest sm:text-7xl lg:text-[84px]">
            <Words words={line1} base={0.2} /><br />
            <Words words={line2} base={0.5} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.7 }}
            className="max-w-md text-lg leading-relaxed text-muted"
          >
            Home and office furniture, modular kitchens and wardrobes, made to fit your space and the way you live in it.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#studio" className="rounded-sm bg-brass px-7 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5">
              Design your piece
            </a>
            <a href="#collections" className="rounded-sm border border-forest px-7 py-[15px] font-semibold text-forest transition-colors hover:bg-forest hover:text-cream">
              Explore collections
            </a>
          </motion.div>
          <p className="flex items-center gap-2 text-[15px] text-muted">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8A5A24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            {brand.address}
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.9 }}
          className="min-w-[280px] flex-1 basis-[400px]"
        >
          <RoomScene />
        </motion.div>
      </div>
    </section>
  );
}
