import Reveal from "./Reveal";

const steps = [
  ["01", "Send an enquiry", "Message us or fill the form. Tell us what you need."],
  ["02", "Visit and measure", "Meet us at the showroom or at your site for exact measurements."],
  ["03", "Design and quote", "We share a layout, materials and a clear quotation."],
  ["04", "Craft and install", "Built with care and installed neatly in your space."],
];

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 pb-24">
      <div className="mb-8 rounded-sm bg-forest px-8 py-16 text-cream sm:px-14">
        <Reveal className="flex flex-wrap items-start gap-12">
          <div className="min-w-[260px] flex-1 basis-[300px]">
            <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#E3B37A]">Why Vrikasa</span>
            <h2 className="mt-4 font-serif text-5xl font-medium leading-[1.05]">Smart design. Honest craft.</h2>
          </div>
          <div className="flex min-w-[260px] flex-[2_1_520px] flex-wrap gap-10">
            {[["Made to measure", "Every kitchen and wardrobe is planned around your exact room, not a standard size."], ["Space-smart ideas", "Storage, fittings and layouts that make a small flat or a busy office feel easy."], ["Finish you can feel", "Careful material choices and clean detailing, from the first sketch to installation."]].map(([t, d]) => (
              <div key={t} className="min-w-[200px] flex-1 basis-[200px]">
                <h3 className="font-serif text-2xl font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#C9D3CC]">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal className="mb-10 mt-24 max-w-xl">
        <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text">How it works</span>
        <h2 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-forest">From first message to finished space</h2>
      </Reveal>
      <ol className="flex flex-wrap border-t border-forest">
        {steps.map(([n, t, d], i) => (
          <li key={n} className="min-w-[220px] flex-1 basis-[220px] pr-6 pt-7">
            <Reveal delay={i * 0.1}>
              <span className="font-serif text-4xl text-brass-text">{n}</span>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
