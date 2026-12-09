import { Link, useParams } from 'react-router';
import Icon from '@/components/ui/Icon';
import Tag from '@/components/ui/Tag';
import ProjectImage from '@/components/projects/ProjectImage';
import ProjectLinks from '@/components/projects/ProjectLinks';
import NotFoundPage from '@/pages/NotFoundPage';
import { caseStudies } from '@/data/caseStudies';
import { findProject, neighbours } from '@/lib/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const Block = ({ title, children }) => (
  <section className="border-line border-t py-10">
    <h2 className="font-display mb-5 text-2xl font-semibold">{title}</h2>
    {children}
  </section>
);

const BulletList = ({ items }) => (
  <ul className="text-body list-disc space-y-2.5 pl-5 text-[17px] leading-relaxed marker:text-[var(--color-accent)]">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const CaseStudyPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  const study = project ? caseStudies[slug] : null;
  useDocumentTitle(project ? `${project.title} case study` : 'Page not found');

  if (!project || !study) return <NotFoundPage />;
  const { prev, next } = neighbours(slug);

  return (
    <article className="mx-auto max-w-4xl px-5 pt-10 pb-16 sm:px-6">
      <Link
        to="/#projects"
        className="text-accent inline-flex items-center gap-2 text-sm font-semibold hover:underline"
      >
        <Icon name="arrowLeft" size={16} />
        All projects
      </Link>

      <header className="mt-6 flex flex-col gap-4">
        <p className="text-accent text-sm font-semibold tracking-[0.14em] uppercase">Case study</p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="text-body text-xl leading-relaxed">{study.intro}</p>
        <ProjectLinks project={project} showCaseStudy={false} />
      </header>

      <ProjectImage project={project} eager className="border-line mt-8 rounded-2xl border" />

      <dl className="border-line bg-card mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-5 rounded-2xl border p-6">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-muted text-xs font-semibold tracking-wider uppercase">{fact.label}</dt>
            <dd className="mt-1 text-[15px] font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>

      <div className="mt-10">
        <Block title="Key features">
          <BulletList items={study.features} />
        </Block>

        <Block title="How it works">
          <p className="text-body mb-6 text-[17px]">{study.howItWorks.text}</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            {study.howItWorks.points.map((point) => (
              <div key={point.title} className="border-line bg-card rounded-xl border p-5">
                <h3 className="font-display font-semibold">{point.title}</h3>
                <p className="text-body mt-2 text-[15px] leading-relaxed">{point.body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title={`A hard problem: ${study.problem.title.toLowerCase()}`}>
          <div className="text-body space-y-4 text-[17px] leading-relaxed">
            {study.problem.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Block>

        <Block title="Testing and quality">
          <BulletList items={study.quality} />
        </Block>

        <Block title="What I'd improve next">
          <BulletList items={study.next} />
        </Block>
      </div>

      <nav
        aria-label="More case studies"
        className="border-line flex flex-wrap justify-between gap-4 border-t pt-8"
      >
        <Link to={`/projects/${prev.slug}`} className="group flex flex-col">
          <span className="text-muted text-sm">Previous</span>
          <span className="text-accent font-display text-lg font-semibold group-hover:underline">
            {prev.title}
          </span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group flex flex-col text-right">
          <span className="text-muted text-sm">Next</span>
          <span className="text-accent font-display text-lg font-semibold group-hover:underline">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
};

export default CaseStudyPage;
