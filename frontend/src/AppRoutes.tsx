import { HomePage } from './pages/home/HomePage.tsx';
import { LoginPage } from './pages/LoginPage.tsx';
import {
  Navigate,
  Route,
  RouteProps,
  Routes,
  useLocation,
} from 'react-router-dom';
import React from 'react';
import { RegisterPage } from './pages/RegisterPage.tsx';
import { useAuth } from './providers/AuthProvider.tsx';

export type RouteConfig = RouteProps & {
  /**
   * Required route path.   * E.g. /home
   * */
  path: string;
  /**
   * Specify a private route if the route
   * * should only be accessible for authenticated users
   * */
  isPrivate?: boolean;
};
export const routes: RouteConfig[] = [
  {
    isPrivate: true,
    path: '/',
    element: <Navigate to="/home" replace />,
    index: true,
  },
  {
    isPrivate: true,
    path: '/home',
    element: <HomePage />,
  },
  {
    path: '/auth/login',
    element: <LoginPage />,
  },

  {
    path: '/auth/register',
    element: <RegisterPage />,
  },
];

const renderRouteMap = ({ isPrivate, element, ...restRoute }: RouteConfig) => {
  const authRequiredElement = isPrivate ? (
    <AuthRequired>{element}</AuthRequired>
  ) : (
    element
  );
  return (
    <Route key={restRoute.path} {...restRoute} element={authRequiredElement} />
  );
};

export const AppRoutes = () => {
  return <Routes>{routes.map(renderRouteMap)}</Routes>;
};

const AuthRequired = ({ children }: { children: React.ReactNode }) => {
  const { isLoggedIn } = useAuth();
  const loginPage = '/auth/login';
  const { pathname, search } = useLocation();

  if (!isLoggedIn) {
    return <Navigate to={`${loginPage}?redirect=${pathname}${search}`} />;
  }
  return <>{children}</>;
};
