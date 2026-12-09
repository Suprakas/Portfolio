import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Link, useLocation } from 'react-router';
import Icon from '@/components/ui/Icon';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { useActiveSection } from '@/hooks/useActiveSection';
import { profile } from '@/data/profile';

const NAV_LINKS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const onHome = pathname === '/';
  const active = useActiveSection(onHome ? NAV_LINKS.map((l) => l.id) : []);

  // Close the mobile menu after navigating to another page (adjusting state during render,
  // instead of an effect, avoids an extra render)
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkClass = (id) =>
    clsx(
      'rounded-lg px-3 py-2 text-[15px] font-medium transition-colors',
      active === id ? 'text-accent' : 'text-body hover:text-ink',
    );

  const links = NAV_LINKS.map((link) => (
    <li key={link.id}>
      <Link
        to={`/#${link.id}`}
        className={linkClass(link.id)}
        aria-current={active === link.id ? 'true' : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <header className="border-line bg-page/85 sticky top-0 z-40 border-b backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6"
      >
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          {profile.shortName}
          <span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 md:flex">{links}</ul>
          <ThemeToggle />
          <button
            type="button"
            className="border-line-strong bg-card text-body grid size-11 cursor-pointer place-items-center rounded-full border md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="border-line flex flex-col gap-1 border-t px-3 py-3 md:hidden">
          {links}
        </ul>
      )}
    </header>
  );
};

export default Header;
