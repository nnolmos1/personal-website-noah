import Navbar from "./components/Navbar";
import Starfield from "./components/Starfield";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Design from "./components/Design";
import Contact from "./components/Contact";
import useScrollReveal from "./hooks/useScrollReveal";

export default function App() { 
  const mainRef = useScrollReveal();

  return (
    <>
      <Starfield />
      <Navbar />
      <main ref={mainRef}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Design />
        <Contact />
      </main>
    </>
  )
}
