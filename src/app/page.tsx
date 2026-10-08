import { Hero } from "@/components/Hero";
import { AiDemo } from "@/components/AiDemo";
import { Work } from "@/components/Work";
import { About } from "@/components/About";
import { Contact, Footer } from "@/components/Contact";
import { Design } from "@/components/Design";

export default function Home() {
  return (
    <>
      <main id="main" className="flex-1">
        <Hero />
        <Work />
        <Design />
        <AiDemo />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
