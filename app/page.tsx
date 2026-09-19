import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import NetworkThread from "@/components/NetworkThread";

export default function Home() {
  return (
    <>
      <Navbar />
      <NetworkThread />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Timeline />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
