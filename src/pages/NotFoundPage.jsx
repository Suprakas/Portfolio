import ButtonLink from '@/components/ui/ButtonLink';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const NotFoundPage = () => {
  useDocumentTitle('Page not found');
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-5 py-24 sm:px-6">
      <p className="text-accent text-sm font-semibold tracking-[0.14em] uppercase">404</p>
      <h1 className="font-display text-4xl font-bold tracking-tight">This page doesn't exist</h1>
      <p className="text-body text-lg">The link may be old, or the address may have a typo.</p>
      <ButtonLink to="/">Back to the home page</ButtonLink>
    </div>
  );
};

export default NotFoundPage;
