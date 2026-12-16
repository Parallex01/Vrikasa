"use client";
import { useState } from "react";
import { brand } from "@/lib/config";

const interests = ["Home furniture", "Office furniture", "Modular kitchen", "Wardrobe"];

export default function Enquiry({ message, setMessage }: { message: string; setMessage: (m: string) => void }) {
  const [interest, setInterest] = useState(interests[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Vrikasa, I am ${name || "interested"}${phone ? ` (${phone})` : ""}. Looking for: ${interest}. ${message}`.trim();
    if (brand.whatsapp) {
      window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    setPrepared(text);
    setCopied(false);
  };

  const input = "h-12 w-full border border-ink/25 bg-white px-4 text-base outline-none focus:border-forest focus:ring-2 focus:ring-brass/60";

  return (
    <section id="enquire" className="bg-sand">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-16 px-6 py-24">
        <div className="flex min-w-[280px] flex-1 basis-[380px] flex-col gap-5">
          <span className="text-[13px] font-semibold uppercase tracking-[0.22em] text-brass-text">Enquire</span>
          <h2 className="font-serif text-5xl font-medium leading-[1.05] text-forest">Tell us about your space</h2>
          <p className="max-w-md text-[17px] leading-relaxed text-muted">
            Share a few details and we will get back to you. You can also DM us on Instagram at {brand.handle}.
          </p>
          <a href={brand.instagram} className="self-start border-b border-forest pb-1 font-semibold text-forest">Message on Instagram</a>
        </div>
        <div className="min-w-[280px] flex-1 basis-[440px] bg-cream p-8 sm:p-10">
          {prepared === null ? (
            <form onSubmit={submit} className="flex flex-col gap-5">
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-semibold">I am looking for</legend>
                <div className="flex flex-wrap gap-2">
                  {interests.map((t) => (
                    <button key={t} type="button" aria-pressed={interest === t} onClick={() => setInterest(t)}
                      className={`min-h-11 rounded-full border border-forest px-5 text-sm font-medium transition-colors ${interest === t ? "bg-forest text-cream" : "text-forest hover:bg-sand"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="flex flex-col gap-2 text-sm font-semibold">Your name
                <input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">Phone number
                <input className={input} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">Tell us about your space
                <textarea className={`${input} h-28 py-3`} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" className="min-h-[52px] bg-forest font-semibold text-cream transition-colors hover:bg-ink">Send enquiry</button>
            </form>
          ) : (
            <div className="flex flex-col gap-4 py-2">
              <h3 className="font-serif text-4xl font-semibold text-forest">Thank you.</h3>
              <p className="leading-relaxed text-muted">
                {brand.whatsapp
                  ? "Your enquiry opened in WhatsApp. Press send there to reach the team."
                  : "Demo mode: no WhatsApp number is set yet, so nothing was sent. Here is the message that will be sent to the team:"}
              </p>
              <p className="border-l-2 border-brass bg-sand p-4 text-[15px] leading-relaxed">{prepared}</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="min-h-11 border border-forest px-5 font-semibold text-forest"
                  onClick={async () => { try { await navigator.clipboard.writeText(prepared); setCopied(true); } catch {} }}>
                  {copied ? "Copied" : "Copy message"}
                </button>
                <a href={brand.instagram} className="inline-flex min-h-11 items-center bg-forest px-5 font-semibold text-cream">Open Instagram</a>
                <button type="button" className="min-h-11 px-3 text-muted underline" onClick={() => setPrepared(null)}>Back to form</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
