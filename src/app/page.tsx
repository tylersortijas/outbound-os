import { Contact } from "@/components/studio/contact";
import { Engagements } from "@/components/studio/engagements";
import { Faq } from "@/components/studio/faq";
import { SiteFooter } from "@/components/studio/footer";
import { Hero } from "@/components/studio/hero";
import { Nav } from "@/components/studio/nav";
import { Notes } from "@/components/studio/notes";
import { Parts } from "@/components/studio/parts";
import { Process } from "@/components/studio/process";
import { Services } from "@/components/studio/services";
import { Sprite } from "@/components/studio/sprite";
import { StudioMotion } from "@/components/studio/studio-motion";
import { Workforce } from "@/components/studio/workforce";

export default function Home() {
  return (
    <>
      <Sprite />
      <Nav />
      <main id="main">
        <Hero />
        <Parts />
        <Services />
        <Workforce />
        <Process />
        <Engagements />
        <Notes />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <StudioMotion />
    </>
  );
}
