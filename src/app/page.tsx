import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <div className="bg-mesh" aria-hidden="true" />
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />

      <footer className="py-12 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Naresh Chavan Portfolio</p>
      </footer>
    </main>
  );
}
