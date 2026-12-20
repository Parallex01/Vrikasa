
"use client";

import { useState } from "react";
import Customizer, {
  defaultConfig,
  describe,
  type Config,
} from "./Customizer";
import Enquiry from "./Enquiry";
import Reveal from "./Reveal";

export default function StudioEnquiry() {
  const [config, setConfig] = useState<Config>(defaultConfig);
  const [message, setMessage] = useState("");

  const onEnquire = () => {
    setMessage(
      `I like this design: ${describe(config)}. Please share details and a quote.`
    );

    document.getElementById("enquire")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <section
        id="studio"
        className="relative overflow-hidden bg-[#F8F6F1] py-24 sm:py-32"
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#EAE4D9]" />
        <div className="pointer-events-none absolute -right-20 top-40 h-[350px] w-[350px] rounded-full border border-[#EAE4D9]" />

        <div className="relative z-10 mx-auto max-w-6xl px-6">

          {/* Section introduction */}
          <Reveal className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-brass" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-text">
                  The Vrikasa Design Studio
                </span>
              </div>

              <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.12] text-forest sm:text-5xl lg:text-6xl">
                Imagine it.
                <br />
                <span className="italic text-[#8C795D]">
                  Make it yours.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-md text-sm leading-8 text-muted sm:text-base">
                Your furniture should fit your space, your lifestyle and your
                taste. Explore different finishes and details to create a
                design that feels like yours.
              </p>
            </div>
          </Reveal>

          {/* Studio information strip */}
          <Reveal delay={0.1} className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-5 border-y border-[#DDD5C9] py-5">
              <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9285]">
                    Step 01
                  </p>
                  <p className="mt-1 text-xs font-semibold text-forest">
                    Choose your furniture
                  </p>
                </div>

                <span className="hidden h-8 w-px bg-[#DDD5C9] sm:block" />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9285]">
                    Step 02
                  </p>
                  <p className="mt-1 text-xs font-semibold text-forest">
                    Personalise the details
                  </p>
                </div>

                <span className="hidden h-8 w-px bg-[#DDD5C9] sm:block" />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9285]">
                    Step 03
                  </p>
                  <p className="mt-1 text-xs font-semibold text-forest">
                    Request your quote
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[#DDD5C9] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#81796D]">
                Personalise your design
              </span>
            </div>
          </Reveal>

          {/* Furniture customizer */}
          <Reveal delay={0.15}>
            <Customizer
              value={config}
              onChange={setConfig}
              onEnquire={onEnquire}
            />
          </Reveal>

          {/* Bottom note */}
          <Reveal delay={0.2} className="mt-8">
            <div className="flex flex-col gap-3 border-t border-[#DDD5C9] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-muted">
                Need help choosing? Our team can guide you through the details.
              </p>

              <a
                href="#enquire"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-brass-text"
              >
                Talk to our team
                <span>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry section */}
      <Enquiry message={message} setMessage={setMessage} />
    </>
  );
}
