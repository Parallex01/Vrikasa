import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vrikasa | Furniture & Living, Lucknow",
  description:
    "Smart living, beautifully crafted. Home and office furniture, modular kitchens and wardrobes. Opposite Lulu Mall, Lucknow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
