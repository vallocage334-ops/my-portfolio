import Navbar from '../Navbar';
import Hero from '../Hero';
import About from '../About';
import Education from '../Education';
import Skills from '../Skills';
import Projects from '../Projects';
import Resume from '../Resume';
import Contact from '../Contact';
import Footer from '../Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
