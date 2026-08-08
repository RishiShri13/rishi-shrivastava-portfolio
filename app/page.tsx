import Navbar from "@/components/Navbar/Navbar";
import Loader from "@/components/UI/Loader";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import WhatIBuild from "@/components/WhatIBuild/WhatIBuild";
import HackathonJourney from "@/components/HackathonJourney/HackathonJourney";
import Projects from "@/components/Projects/Projects";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <WhatIBuild />
        <HackathonJourney />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
