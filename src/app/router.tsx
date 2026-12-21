import { createBrowserRouter } from 'react-router';
import Layout from './Layout';
import Home from '../pages/Home/Home';

// Home ships in the main bundle; every other page loads on first visit.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/work/:category', lazy: page(() => import('../pages/Work/Work')) },
      { path: '/work/:category/:slug', lazy: page(() => import('../pages/CaseStudy/CaseStudy')) },
      { path: '/cv', lazy: page(() => import('../pages/CV/CV')) },
      { path: '/contact', lazy: page(() => import('../pages/Contact/Contact')) },
      { path: '*', lazy: page(() => import('../pages/NotFound')) },
    ],
  },
]);
