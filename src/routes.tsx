import MainPage from './pages/MainPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Tokenize',
    path: '/',
    element: <MainPage />
  }
];

export default routes;
