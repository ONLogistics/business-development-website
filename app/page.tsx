import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Portfolio from "./components/Portfolio";

export default function Home() {
  return (
    <main>
      
      <Navbar />

      <Hero />
      <Portfolio />
      <Services />
      
      <About />
      <Contact />
      <Footer />
    </main>
  );
}