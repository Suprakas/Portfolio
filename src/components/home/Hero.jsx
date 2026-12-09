import ButtonLink from '@/components/ui/ButtonLink';
import Icon from '@/components/ui/Icon';
import { profile } from '@/data/profile';

const Hero = () => (
  <section
    aria-labelledby="hero-heading"
    className="flex flex-wrap items-center gap-10 pt-14 pb-10 sm:pt-20 lg:gap-16"
  >
    <div className="motion-safe:animate-rise flex min-w-0 flex-[999_1_480px] flex-col gap-5">
      <p className="text-accent text-sm font-semibold tracking-[0.14em] uppercase">
        {profile.role} · {profile.location}
      </p>
      <h1
        id="hero-heading"
        className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl"
      >
        {profile.name}
      </h1>
      <p className="text-body max-w-xl text-xl leading-relaxed">{profile.tagline}</p>

      <div className="mt-2 flex flex-wrap gap-3">
        <ButtonLink to="/#projects">View projects</ButtonLink>
        <ButtonLink href={profile.cvUrl} variant="secondary" download>
          <Icon name="download" />
          Download CV
        </ButtonLink>
      </div>

      <ul className="flex flex-wrap gap-5 text-[15px] font-medium">
        <li>
          <a href={profile.github} className="text-accent inline-flex items-center gap-2 hover:underline">
            <Icon name="github" />
            GitHub
          </a>
        </li>
        <li>
          <a
            href={`mailto:${profile.email}`}
            className="text-accent inline-flex items-center gap-2 hover:underline"
          >
            <Icon name="mail" />
            Email
          </a>
        </li>
      </ul>
    </div>

    <img
      src={profile.photo}
      alt={profile.photoAlt}
      width="600"
      height="800"
      fetchPriority="high"
      className="border-line-strong aspect-[3/4] w-full max-w-[200px] flex-[1_1_200px] rounded-3xl border object-cover object-[center_20%] shadow-[0_20px_40px_rgba(20,22,26,0.14)] sm:max-w-[300px]"
    />
  </section>
);

export default Hero;
