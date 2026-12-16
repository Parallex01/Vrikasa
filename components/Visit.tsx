import { brand } from "@/lib/config";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <>
      <section id="visit" className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-6 py-24">
        <Reveal className="min-w-[280px] flex-1 basis-[380px]">
          <div className="flex aspect-[16/10] items-center justify-center rounded-sm bg-sand">
            <svg viewBox="0 0 120 120" className="h-40 w-40" fill="none" stroke="#1F3A2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M60 104s34-30 34-56a34 34 0 0 0-68 0c0 26 34 56 34 56z" /><circle cx="60" cy="48" r="12" /><path d="M20 108h80" />
            </svg>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="flex min-w-[280px] flex-1 basis-[340px] flex-col gap-5">
          <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text">Visit us</span>
          <h2 className="font-serif text-5xl font-medium leading-[1.05] text-forest">Come see it in person</h2>
          <p className="text-[17px] leading-relaxed text-muted">{brand.address}.<br />DM us on Instagram for enquiries.</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.google.com/maps/search/?api=1&query=Lulu+Mall+Lucknow" target="_blank" rel="noopener noreferrer" className="rounded-sm bg-brass px-6 py-3.5 font-semibold text-ink">Get directions</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="rounded-sm border border-forest px-6 py-3 font-semibold text-forest">{brand.handle} on Instagram</a>
          </div>
        </Reveal>
      </section>
      <footer className="bg-ink text-[#C9D3CC]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm">
          <span className="font-serif text-[22px] font-semibold tracking-[0.18em] text-cream">{brand.name}</span>
          <span>{brand.tagline}</span>
          <span>Demo design concept</span>
        </div>
      </footer>
    </>
  );
}
