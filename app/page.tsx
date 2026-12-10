import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Journey } from "@/components/journey/Journey";
import { Services } from "@/components/services/Services";
import { Skills } from "@/components/skills/Skills";
import { Philosophy } from "@/components/philosophy/Philosophy";
import { Projects } from "@/components/projects/Projects";
import { Impact } from "@/components/content/Impact";
import { Beyond } from "@/components/content/Beyond";
import { MicMinds } from "@/components/content/MicMinds";
import { Testimonials } from "@/components/testimonials/Testimonials";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <Journey />
        <Services />
        <Skills />
        <Philosophy />
        <Projects />
        <Impact />
        <Beyond />
        <MicMinds />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
