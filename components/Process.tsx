
import Reveal from "./Reveal";

const steps = [
  ["01", "Send an enquiry", "Message us or fill the form. Tell us what you need."],
  ["02", "Visit and measure", "Meet us at the showroom or at your site for exact measurements."],
  ["03", "Design and quote", "We share a layout, materials and a clear quotation."],
  ["04", "Craft and install", "Built with care and installed neatly in your space."],
];

const benefits = [
  {
    number: "01",
    title: "Made to measure",
    description:
      "Every kitchen and wardrobe is planned around your exact room, not a standard size.",
  },
  {
    number: "02",
    title: "Space-smart ideas",
    description:
      "Storage, fittings and layouts that make a small flat or a busy office feel easy.",
  },
  {
    number: "03",
    title: "Finish you can feel",
    description:
      "Careful material choices and clean detailing, from the first sketch to installation.",
  },
];

export default function Process() {
  return (
    <section id="process" className="overflow-hidden bg-[#F8F6F1]">

      {/* Why Vrikasa */}
      <div className="mx-auto max-w-6xl px-6 pt-16 sm:pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-forest px-7 py-12 text-cream sm:px-12 sm:py-16 lg:px-16">

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="relative z-10 grid gap-12 lg:grid-cols-[0.85fr_1.5fr] lg:gap-16">

              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#D4AD79]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E3B37A]">
                    The Vrikasa difference
                  </span>
                </div>

                <h2 className="max-w-md font-serif text-4xl font-medium leading-[1.12] sm:text-5xl lg:text-[58px]">
                  Smart design.
                  <br />
                  <span className="italic text-[#D5C3A8]">
                    Honest craft.
                  </span>
                </h2>

                <p className="mt-6 max-w-sm text-sm leading-7 text-[#C9D3CC]">
                  Thoughtfully designed spaces, carefully selected materials
                  and craftsmanship that makes everyday living better.
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {benefits.map((benefit, i) => (
                  <Reveal key={benefit.number} delay={i * 0.1}>
                    <div className="h-full border-t border-white/20 pt-5">
                      <span className="font-serif text-3xl text-[#D4AD79]">
                        {benefit.number}
                      </span>

                      <h3 className="mt-5 font-serif text-2xl font-medium">
                        {benefit.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#C9D3CC]">
                        {benefit.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-12 border-t border-white/15 pt-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C9D3CC]">
                Thoughtful spaces · Timeless design · Quality craftsmanship
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Process heading */}
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-32">

        <Reveal className="mb-14 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-brass" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-text">
              A simple process
            </span>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.12] text-forest sm:text-5xl lg:text-6xl">
            From first message
            <br />
            to <span className="italic text-[#8C795D]">finished space.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
            Creating your ideal space should feel effortless. Here's how
            we take your idea from a conversation to reality.
          </p>
        </Reveal>

        {/* Steps */}
        <ol className="grid border-l border-t border-[#DDD5C9] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, description], i) => (
            <li
              key={number}
              className="group relative border-b border-r border-[#DDD5C9] px-6 py-8 transition-colors duration-300 hover:bg-[#F0ECE4] sm:px-7 sm:py-10 lg:px-6"
            >
              <Reveal delay={i * 0.1}>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-[#B49A77] transition-colors duration-300 group-hover:text-forest">
                    {number}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD5C9] text-sm text-[#8C795D] transition-all duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                    ↗
                  </span>
                </div>

                <h3 className="mt-12 font-serif text-2xl font-medium text-forest">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {description}
                </p>

                <div className="mt-8 h-px w-10 bg-brass transition-all duration-500 group-hover:w-full" />
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Bottom note */}
        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs tracking-wide text-muted">
            Your space. Your ideas. Our craftsmanship.
          </p>

          <a
            href="#enquire"
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:text-brass-text"
          >
            Start your project
            <span>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
