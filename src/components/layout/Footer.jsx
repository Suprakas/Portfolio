import { profile } from '@/data/profile';

const Footer = () => (
  <footer className="border-line border-t">
    <div className="text-muted mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm sm:px-6">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>
        Built with React, Vite and Tailwind CSS ·{' '}
        <a href={profile.portfolioRepo} className="text-ink underline underline-offset-4 hover:no-underline">
          View the code
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
