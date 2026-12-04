import { About } from "@/sections/About";
import { Challenges } from "@/sections/Challenges";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { Navbar } from "@/sections/Navbar";
import { Process } from "@/sections/Process";
import { Services } from "@/sections/Services";
import { Solutions } from "@/sections/Solutions";
import { Tools } from "@/sections/Tools";
import { Why } from "@/sections/Why";
import { Work } from "@/sections/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Challenges />
        <Services />
        <Solutions />
        <Work />
        <Process />
        <Tools />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
