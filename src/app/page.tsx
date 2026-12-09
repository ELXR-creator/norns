import { Hero } from "@/components/home/Hero";
import { Work } from "@/components/home/Work";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { Research } from "@/components/home/Research";
import { About } from "@/components/home/About";
import { ContactBand } from "@/components/home/ContactBand";

/**
 * What Norns is, what it has made, what it does, what it is writing, who
 * runs it, and how to reach it. In that order, once each.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <WhatWeDo />
      <Research />
      <About />
      <ContactBand />
    </>
  );
}
