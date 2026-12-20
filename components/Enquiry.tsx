
"use client";

import { useState } from "react";
import { brand } from "@/lib/config";

const interests = [
  "Home furniture",
  "Office furniture",
  "Modular kitchen",
  "Wardrobe",
];

export default function Enquiry({
  message,
  setMessage,
}: {
  message: string;
  setMessage: (m: string) => void;
}) {
  const [interest, setInterest] = useState(interests[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hi Vrikasa, I am ${name || "interested"}${
      phone ? ` (${phone})` : ""
    }. Looking for: ${interest}. ${message}`.trim();

    if (brand.whatsapp) {
      window.open(
        `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener"
      );
    }

    setPrepared(text);
    setCopied(false);
  };

  const input =
    "w-full rounded-xl border border-[#D8D0C3] bg-[#FCFBF8] px-4 py-3.5 text-sm text-ink outline-none transition-all placeholder:text-[#A49B8D] hover:border-[#A99B7E] focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/10";

  return (
    <section id="enquire" className="relative overflow-hidden bg-[#EAE4D9]">
      {/* Decorative background details */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#D5CCBE]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#D5CCBE]" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">

        {/* Left content */}
        <div className="flex flex-col items-start">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-brass" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-text">
              Let's create something beautiful
            </span>
          </div>

          <h2 className="max-w-lg font-serif text-4xl font-medium leading-[1.12] tracking-tight text-forest sm:text-5xl lg:text-6xl">
            Tell us about
            <br />
            <span className="italic text-[#8C795D]">your space.</span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-8 text-[#716D64] sm:text-base">
            Every space has a story. Tell us what you have in mind, and
            let's bring your vision to life with thoughtfully designed
            furniture made around you.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9BDAA] text-forest">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                className="h-5 w-5"
              >
                <path d="M4 12.5 12 5l8 7.5V20H4z" />
                <path d="M9 20v-6h6v6" />
              </svg>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-forest">
                Designed around you
              </p>
              <p className="mt-1 text-xs text-[#81796D]">
                Personalised furniture. Thoughtful living.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#D2C8B9] pt-7">
            <p className="text-xs text-[#81796D]">
              Prefer a conversation?
            </p>

            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 border-b border-forest pb-1 text-sm font-semibold text-forest transition-colors hover:text-brass-text"
            >
              Connect with us on Instagram
              <span aria-hidden="true">↗</span>
            </a>

            <p className="mt-2 text-xs text-[#81796D]">
              {brand.handle}
            </p>
          </div>
        </div>

        {/* Enquiry card */}
        <div className="relative rounded-2xl border border-white/70 bg-[#F8F6F1] p-6 shadow-[0_20px_70px_rgba(47,57,43,0.08)] sm:p-10">
          {prepared === null ? (
            <>
              <div className="mb-8 border-b border-[#E5DFD5] pb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass-text">
                  Start a conversation
                </p>

                <h3 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
                  Your enquiry
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  A few details will help us understand what you're looking for.
                </p>
              </div>

              <form onSubmit={submit} className="flex flex-col gap-6">

                {/* Interest selection */}
                <fieldset>
                  <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink">
                    01. What are you looking for?
                  </legend>

                  <div className="flex flex-wrap gap-2">
                    {interests.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={interest === t}
                        onClick={() => setInterest(t)}
                        className={`rounded-full border px-4 py-2.5 text-xs transition-all duration-300 ${
                          interest === t
                            ? "border-forest bg-forest text-cream shadow-sm"
                            : "border-[#D8D0C3] bg-transparent text-[#716D64] hover:border-forest hover:text-forest"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Name */}
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                    02. Your name
                  </span>

                  <input
                    className={input}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Enter your full name"
                  />
                </label>

                {/* Phone */}
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                    03. Phone number
                  </span>

                  <input
                    className={input}
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    placeholder="Enter your contact number"
                  />
                </label>

                {/* Message */}
                <label className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                    04. Tell us about your space
                  </span>

                  <textarea
                    className={`${input} min-h-[125px] resize-y leading-relaxed`}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your ideas, dimensions, preferred style or anything else..."
                  />
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-forest px-6 text-xs font-semibold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:bg-[#263F33] hover:shadow-lg"
                >
                  Send your enquiry
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <p className="text-center text-[10px] tracking-wide text-[#9A9285]">
                  We'll be happy to help bring your ideas to life.
                </p>
              </form>
            </>
          ) : (
            <div className="flex flex-col gap-5 py-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EDE5] text-forest">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass-text">
                  Enquiry prepared
                </p>

                <h3 className="mt-3 font-serif text-4xl font-medium text-forest">
                  Thank you.
                </h3>
              </div>

              <p className="text-sm leading-7 text-muted">
                {brand.whatsapp
                  ? "Your enquiry opened in WhatsApp. Press send there to reach the team."
                  : "Demo mode: no WhatsApp number is set yet, so nothing was sent. Here is the message that will be sent to the team:"}
              </p>

              <div className="rounded-xl border border-[#E5DFD5] bg-white p-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-brass-text">
                  Your message
                </p>

                <p className="border-l-2 border-brass pl-4 text-sm leading-7 text-[#716D64]">
                  {prepared}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="min-h-11 rounded-full border border-forest px-5 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(prepared);
                      setCopied(true);
                    } catch {}
                  }}
                >
                  {copied ? "✓ Copied" : "Copy message"}
                </button>

                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 text-xs font-semibold text-cream transition-colors hover:bg-[#263F33]"
                >
                  Open Instagram ↗
                </a>

                <button
                  type="button"
                  className="min-h-11 px-3 text-xs text-muted underline underline-offset-4 hover:text-forest"
                  onClick={() => setPrepared(null)}
                >
                  Back to form
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
