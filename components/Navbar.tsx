"use client";
import { useEffect, useState } from "react";
import { brand } from "@/lib/config";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#studio", label: "Design studio" },
  { href: "#process", label: "Process" },
  { href: "#visit", label: "Visit" },
];

function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 29V15" /><path d="M16 21c-5 0-8-3-8-8 5 0 8 3 8 8z" /><path d="M16 16c0-5 3-8 8-8 0 5-3 8-8 8z" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-cream/90 backdrop-blur border-b border-sand" : "bg-transparent"}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3 text-forest">
          <Mark />
          <span className="font-serif text-2xl font-semibold tracking-[0.18em]">{brand.name}</span>
        </a>
        <ul className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="transition-colors hover:text-brass-text">{l.label}</a></li>
          ))}
          <li><a href="#enquire" className="rounded-sm bg-forest px-5 py-3 text-cream transition-colors hover:bg-ink">Enquire now</a></li>
        </ul>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center md:hidden"
        >
          <span className="relative block h-3.5 w-6">
            <span className={`absolute left-0 h-0.5 w-6 bg-forest transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-forest transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      {open && (
        <div className="border-t border-sand bg-cream px-6 pb-6 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg">{l.label}</a>
              </li>
            ))}
            <li className="pt-2"><a href="#enquire" onClick={() => setOpen(false)} className="inline-block rounded-sm bg-forest px-5 py-3 text-cream">Enquire now</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
