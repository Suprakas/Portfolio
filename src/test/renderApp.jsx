import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from '@/theme/ThemeContext';
import { routes } from '@/app/router';

// Renders the real app routes at a given URL, without a browser
export const renderApp = (url = '/') => {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  const utils = render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
  return { ...utils, router };
};
