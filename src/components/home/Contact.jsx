import Section from '@/components/ui/Section';
import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import { profile } from '@/data/profile';

const Contact = () => (
  <Section id="contact" title="Get in touch">
    <div className="border-line bg-card flex flex-wrap items-center justify-between gap-6 rounded-2xl border p-8">
      <div className="max-w-xl">
        <p className="text-body text-lg leading-relaxed">
          Open to frontend roles. The quickest way to reach me is email, and my CV has the rest of my details.
        </p>
        <p className="text-ink mt-2 font-medium break-all">{profile.email}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}`}>
          <Icon name="mail" />
          Email me
        </ButtonLink>
        <ButtonLink href={profile.github} variant="secondary">
          <Icon name="github" />
          GitHub
        </ButtonLink>
        <ButtonLink href={profile.cvUrl} variant="secondary" download>
          <Icon name="download" />
          Download CV
        </ButtonLink>
      </div>
    </div>
  </Section>
);

export default Contact;
