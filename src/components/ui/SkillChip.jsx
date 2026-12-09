// Relative brightness of a hex colour, 0 (black) to 1 (white)
const luminance = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Brand colour for each theme. A logo that would vanish into the background
// (a black logo on dark, a near-white one on light) keeps the normal grey instead.
const brandColours = (hex) => {
  const lum = luminance(hex);
  return {
    '--brand-on-light': lum > 0.85 ? 'var(--color-muted)' : `#${hex}`,
    '--brand-on-dark': lum < 0.2 ? 'var(--color-ink)' : `#${hex}`,
  };
};

// A skill name with an optional small logo in its brand colour.
// The logo is hidden from screen readers: the name is what matters.
const SkillChip = ({ name, icon }) => (
  <li
    className="skill-chip border-line text-body inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm"
    style={icon ? brandColours(icon.hex) : undefined}
  >
    {icon && (
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className="skill-icon shrink-0"
      >
        <path d={icon.path} />
      </svg>
    )}
    {name}
  </li>
);

export default SkillChip;
