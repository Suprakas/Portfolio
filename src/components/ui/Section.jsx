// Every home-page section: an id for the header links, a labelled heading and consistent spacing.
const Section = ({ id, title, intro, action, children }) => {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="py-16 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 id={headingId} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="text-body mt-3 text-lg">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
};

export default Section;
