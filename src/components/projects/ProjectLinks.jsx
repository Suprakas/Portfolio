import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';

// Live / Code / Case study. A link is skipped when its URL is missing.
// Each link names its project for screen readers ("OpenAisle live demo"), since "Live" alone is ambiguous.
const ProjectLinks = ({ project, showCaseStudy = true }) => (
  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
    {project.live && (
      <li>
        <a href={project.live} className="text-accent inline-flex items-center gap-1.5 hover:underline">
          Live<span className="sr-only"> demo of {project.title}</span>
          <Icon name="external" size={15} />
        </a>
      </li>
    )}
    {project.code && (
      <li>
        <a href={project.code} className="text-accent inline-flex items-center gap-1.5 hover:underline">
          Code<span className="sr-only"> for {project.title} on GitHub</span>
          <Icon name="code" size={15} />
        </a>
      </li>
    )}
    {showCaseStudy && project.caseStudy && (
      <li>
        <Link
          to={`/projects/${project.slug}`}
          className="text-accent inline-flex items-center gap-1.5 hover:underline"
        >
          Case study<span className="sr-only">: {project.title}</span>
          <Icon name="arrowRight" size={15} />
        </Link>
      </li>
    )}
  </ul>
);

export default ProjectLinks;
