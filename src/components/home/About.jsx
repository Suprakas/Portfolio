import Section from '@/components/ui/Section';
import { about } from '@/data/profile';

const About = () => (
  <Section id="about" title="About me">
    <div className="text-body max-w-3xl space-y-5 text-lg leading-relaxed">
      {about.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>
  </Section>
);

export default About;
