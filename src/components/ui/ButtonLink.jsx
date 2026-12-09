import clsx from 'clsx';
import { Link } from 'react-router';

const variants = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  secondary: 'border border-line-strong bg-card text-ink hover:border-ink',
};

// A link styled as a button. Internal paths use <Link> (no page reload); anything else is a normal <a>.
const ButtonLink = ({ to, href, variant = 'primary', className, children, ...rest }) => {
  const classes = clsx(
    'inline-flex min-h-12 items-center gap-2 rounded-xl px-5 font-semibold transition-colors',
    variants[variant],
    className,
  );
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
};

export default ButtonLink;
