import { useEffect } from 'react';
import About from '../components/About';
import Contact from '../components/Contact';
import Hero from '../components/Hero';
import Process from '../components/Process';
import Projects from '../components/Projects';
import Services from '../components/Services';
import TechStack from '../components/TechStack';

export default function Home() {
  useEffect(() => {
    document.title = 'Loki Web Studio | Websites, Creative Content and AI Automation';
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Process />
      <TechStack />
      <Contact />
    </>
  );
}
