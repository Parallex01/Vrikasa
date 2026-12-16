export const brand = {
  name: "VRIKΛSΛ",
  tagline: "Smart Living. Beautifully Crafted.",
  address: "Opposite Lulu Mall, Lucknow",
  instagram: "https://www.instagram.com/vrikasa/",
  handle: "@vrikasa",
  // Set NEXT_PUBLIC_WHATSAPP in Vercel (digits only, with country code, e.g. 919XXXXXXXXX)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
};

export const finishes = [
  { id: "walnut", name: "Walnut", color: "#6B4430" },
  { id: "oak", name: "Natural Oak", color: "#C9A26B" },
  { id: "ivory", name: "Ivory", color: "#EDE6D8" },
  { id: "charcoal", name: "Charcoal", color: "#33373A" },
  { id: "forest", name: "Forest", color: "#2F4A3B" },
] as const;

export type Finish = (typeof finishes)[number];
