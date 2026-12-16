import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collections from "@/components/Collections";
import StudioEnquiry from "@/components/StudioEnquiry";
import Process from "@/components/Process";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee />
      <Collections />
      <StudioEnquiry />
      <Process />
      <Visit />
    </main>
  );
}
