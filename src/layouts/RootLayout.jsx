import { useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Wraps every page: skip link, header, main content and footer.
const RootLayout = () => {
  const { pathname, hash } = useLocation();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // A link like "/#projects" from a case-study page: scroll to that section once the home page renders
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  // After moving to another page, focus <main> so keyboard and screen-reader users
  // start at the new content instead of the link they just used
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!hash) mainRef.current?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-page sr-only z-50 rounded-lg px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      {/* Hash links scroll to their section; every other navigation starts at the top */}
      <ScrollRestoration getKey={(location) => (location.hash ? location.key : location.pathname)} />
    </div>
  );
};

export default RootLayout;
