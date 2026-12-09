import clsx from 'clsx';
import Tag from '@/components/ui/Tag';
import ProjectImage from '@/components/projects/ProjectImage';
import ProjectLinks from '@/components/projects/ProjectLinks';

// One card, two sizes: "featured" (big, top of the page) and "compact" (the More projects grid).
const ProjectCard = ({ project, size = 'featured' }) => {
  const featured = size === 'featured';
  const HeadingTag = featured ? 'h3' : 'h4';
  return (
    <article className="border-line bg-card flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-[0_12px_30px_rgba(20,22,26,0.08)]">
      <ProjectImage project={project} className="border-line border-b" />
      <div className={clsx('flex flex-1 flex-col gap-3', featured ? 'p-6' : 'p-5')}>
        <HeadingTag className={clsx('font-display font-semibold', featured ? 'text-2xl' : 'text-xl')}>
          {project.title}
        </HeadingTag>
        <p className={clsx('text-body leading-relaxed', featured ? 'text-[15px]' : 'text-sm')}>
          {project.summary}
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
