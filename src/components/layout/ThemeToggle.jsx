import Icon from '@/components/ui/Icon';
import { useTheme } from '@/theme/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="border-line-strong bg-card text-body hover:text-ink grid size-11 cursor-pointer place-items-center rounded-full border transition-colors"
    >
      <Icon name={isDark ? 'sun' : 'moon'} />
    </button>
  );
};

export default ThemeToggle;
