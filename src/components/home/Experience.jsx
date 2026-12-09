import Section from '@/components/ui/Section';
import { experience } from '@/data/profile';

// Only rendered when MODE is 'external' (see HomePage). Entries come from profile.js.
const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-6">
      {experience.map((job) => (
        <li key={`${job.company}-${job.period}`} className="border-line bg-card rounded-2xl border p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-semibold">
              {job.title} · {job.company}
            </h3>
            <p className="text-muted text-sm">{job.period}</p>
          </div>
          <ul className="text-body mt-3 list-disc space-y-1.5 pl-5">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
