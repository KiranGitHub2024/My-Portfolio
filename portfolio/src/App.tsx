import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import WelcomeGate from "./sections/WelcomeGate";

export default function App() {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <WelcomeGate onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="bg-dark text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
    </div>
  );
}