import clsx from 'clsx';
import { useSearchParams } from 'react-router';
import Section from '@/components/ui/Section';
import ProjectCard from '@/components/projects/ProjectCard';
import { PROJECT_FILTERS } from '@/data/projects';
import { featuredProjects, isValidFilter, moreProjects } from '@/lib/projects';

const Projects = () => {
  // The filter lives in the URL (?type=frontend), so a filtered view can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('type');
  const filter = isValidFilter(requested, PROJECT_FILTERS) ? requested : 'all';
  const more = moreProjects(filter);

  const chooseFilter = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('type');
    else next.set('type', value);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="Three projects I can walk you through in detail. Each has a short case study on the decisions behind it."
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
        {featuredProjects().map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold">More projects</h3>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => chooseFilter(f.value)}
              className={clsx(
                'min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors',
                filter === f.value
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line-strong bg-card text-body hover:text-ink',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {more.length} {more.length === 1 ? 'project' : 'projects'}
      </p>

      {more.length ? (
        <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5">
          {more.map((project) => (
            <ProjectCard key={project.slug} project={project} size="compact" />
          ))}
        </div>
      ) : (
        <p className="text-muted mt-6">No projects in this group yet.</p>
      )}
    </Section>
  );
};

export default Projects;
