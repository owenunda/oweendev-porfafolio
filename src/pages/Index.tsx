import { Navbar } from '@/components/home/Navbar';
import { Hero } from '@/components/home/Hero';
import { About } from '@/components/home/About';
import { Projects } from '@/components/home/Projects';
import { Skills } from '@/components/home/Skills';
import { Experience } from '@/components/home/Experience';
import { Contact } from '@/components/home/Contact';
import { Footer } from '@/components/home/Footer';

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
