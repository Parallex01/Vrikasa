"use client";
import { useState } from "react";
import Customizer, { defaultConfig, describe, type Config } from "./Customizer";
import Enquiry from "./Enquiry";
import Reveal from "./Reveal";

export default function StudioEnquiry() {
  const [config, setConfig] = useState<Config>(defaultConfig);
  const [message, setMessage] = useState("");

  const onEnquire = () => {
    setMessage(`I like this design: ${describe(config)}. Please share details and a quote.`);
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section id="studio" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="mb-12 max-w-xl">
          <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text">Design studio</span>
          <h2 className="mt-3 font-serif text-5xl font-medium leading-[1.05] text-forest">Try a finish before you visit</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">Pick a piece, change the finish and details, then send it to us as your starting brief.</p>
        </Reveal>
        <Customizer value={config} onChange={setConfig} onEnquire={onEnquire} />
      </section>
      <Enquiry message={message} setMessage={setMessage} />
    </>
  );
}
