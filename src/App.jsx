import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Silk from "./components/Silk";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Blogs from "./components/Blogs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";





function App() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <Silk
          speed={6}
          scale={1}
          color="#552e78bb"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      {/* Content */}
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Education />
      <Experience />
      <Blogs />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;
