import { useRef } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import TechStack from "./components/TechStack.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ParticleTrail from "./components/ParticleTrail.jsx";
import useScrollReveal from "./utils/useScrollReveal.js";
import { useLanguage } from "./context/LanguageContext.jsx";

export default function App() {
  const mainRef = useRef(null);
  const { t } = useLanguage();
  useScrollReveal(mainRef);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <ParticleTrail />
      <Navbar />
      <main id="main" ref={mainRef}>
        <Hero />
        <About />
        <TechStack />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
