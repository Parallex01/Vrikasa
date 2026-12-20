
import { brand } from "@/lib/config";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <>
      <section
        id="visit"
        className="relative overflow-hidden bg-[#F8F6F1] py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

          {/* Showroom visual */}
          <Reveal>
            <div className="group relative">
              <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-2xl bg-[#EAE4D9]">

                {/* Decorative architectural lines */}
                <div className="absolute inset-0 opacity-40">
                  <div className="absolute left-[15%] top-0 h-full w-px bg-[#BEB3A1]" />
                  <div className="absolute left-[50%] top-0 h-full w-px bg-[#BEB3A1]" />
                  <div className="absolute left-[85%] top-0 h-full w-px bg-[#BEB3A1]" />
                  <div className="absolute left-0 top-[25%] h-px w-full bg-[#BEB3A1]" />
                  <div className="absolute left-0 top-[75%] h-px w-full bg-[#BEB3A1]" />
                </div>

                {/* Decorative circles */}
                <div className="absolute h-72 w-72 rounded-full border border-[#C8BCA9] sm:h-96 sm:w-96" />
                <div className="absolute h-52 w-52 rounded-full border border-[#C8BCA9] sm:h-72 sm:w-72" />

                {/* Location illustration */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-forest shadow-[0_15px_40px_rgba(31,58,46,0.2)] transition-transform duration-500 group-hover:-translate-y-2">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-11 w-11"
                      fill="none"
                      stroke="#F8F6F1"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <div className="mt-7 text-center">
                    <p className="font-serif text-2xl text-forest">
                      Vrikasa
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-[#81796D]">
                      Find us · Visit us
                    </p>
                  </div>
                </div>

                {/* Bottom label */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-[#C8BCA9] pt-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#81796D]">
                    Our showroom
                  </span>
                  <span className="text-xs text-forest">
                    Experience it in person ↗
                  </span>
                </div>
              </div>

              {/* Floating detail */}
              <div className="absolute -bottom-5 right-5 rounded-xl border border-[#E7E0D5] bg-[#F8F6F1] px-5 py-4 shadow-lg sm:right-8">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#9A9285]">
                  Made for your space
                </p>
                <p className="mt-1 font-serif text-lg text-forest">
                  Designed with care.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Visit information */}
          <Reveal delay={0.15} className="flex flex-col items-start">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-brass" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-text">
                We'd love to meet you
              </span>
            </div>

            <h2 className="max-w-lg font-serif text-4xl font-medium leading-[1.12] text-forest sm:text-5xl lg:text-6xl">
              Come see it
              <br />
              <span className="italic text-[#8C795D]">
                in person.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-muted sm:text-base">
              Some things are best experienced firsthand. Visit us to explore
              our designs, discover materials and discuss ideas for your space.
            </p>

            {/* Address */}
            <div className="mt-9 flex w-full gap-4 border-y border-[#DDD5C9] py-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DDD5C9] text-forest">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A9285]">
                  Find our location
                </p>
                <p className="mt-2 text-sm leading-7 text-forest">
                  {brand.address}
                </p>
              </div>
            </div>

            {/* Instagram */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DDD5C9] text-forest">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A9285]">
                  Connect with us
                </p>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-forest transition-colors hover:text-brass-text"
                >
                  {brand.handle} ↗
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex w-full flex-wrap gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Lulu+Mall+Lucknow"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[54px] flex-1 items-center justify-center gap-3 rounded-full bg-forest px-6 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-all duration-300 hover:bg-[#263F33] hover:shadow-lg"
              >
                Get directions
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-full border border-forest px-5 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition-all duration-300 hover:bg-forest hover:text-cream"
              >
                Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-[#202A24] text-[#C9D3CC]">

        <div className="mx-auto max-w-6xl px-6">

          {/* Main footer */}
          <div className="grid gap-10 py-14 sm:grid-cols-2 sm:items-center">

            <div>
              <a
                href="#"
                className="inline-block font-serif text-3xl font-medium tracking-wide text-cream"
              >
                {brand.name}
                <span className="text-[#C49A6C]">.</span>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-7 text-[#AEBBB2]">
                {brand.tagline}
              </p>
            </div>

            <div className="sm:justify-self-end">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C49A6C]">
                Explore
              </p>

              <div className="mt-5 flex flex-wrap gap-x-7 gap-y-4 text-xs">
                <a href="#studio" className="transition-colors hover:text-cream">
                  Design Studio
                </a>
                <a href="#process" className="transition-colors hover:text-cream">
                  Our Process
                </a>
                <a href="#visit" className="transition-colors hover:text-cream">
                  Visit Us
                </a>
                <a href="#enquire" className="transition-colors hover:text-cream">
                  Enquire
                </a>
              </div>
            </div>
          </div>

          {/* Bottom footer */}
          <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[10px] tracking-wide text-[#89968D] sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {brand.name}. All rights reserved.
            </span>

            <span>
              Designed with intention. Crafted for living.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
