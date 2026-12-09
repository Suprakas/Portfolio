import Hero from '@/components/home/Hero';
import Projects from '@/components/home/Projects';
import Skills from '@/components/home/Skills';
import About from '@/components/home/About';
import Experience from '@/components/home/Experience';
import Contact from '@/components/home/Contact';
import { MODE, experience } from '@/data/profile';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const HomePage = () => {
  useDocumentTitle();
  const showExperience = MODE === 'external' && experience.length > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-6">
      <Hero />
      <Projects />
      {showExperience && <Experience />}
      <Skills />
      <About />
      <Contact />
    </div>
  );
};

export default HomePage;
