import { useState } from 'react';
import { RouterProvider } from 'react-router/dom';
import { ThemeProvider } from '@/theme/ThemeContext';
import { createRouter } from '@/app/router';

const App = () => {
  // Created once per app, not on every render
  const [router] = useState(createRouter);
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;
