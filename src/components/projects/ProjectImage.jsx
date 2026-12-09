import clsx from 'clsx';

// Screenshot, or a neutral tile with the project's initials when there is no screenshot yet.
const ProjectImage = ({ project, className, eager = false }) => {
  if (!project.image) {
    return (
      <div
        className={clsx(
          'bg-placeholder text-muted font-display grid aspect-[16/10] w-full place-items-center text-4xl font-bold',
          className,
        )}
        aria-hidden="true"
      >
        {project.title
          .split(' ')
          .map((word) => word[0])
          .join('')
          .slice(0, 3)}
      </div>
    );
  }
  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      width="1200"
      height="750"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={clsx('aspect-[16/10] w-full object-cover object-top', className)}
    />
  );
};

export default ProjectImage;
