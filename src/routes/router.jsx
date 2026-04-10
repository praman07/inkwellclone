import { createBrowserRouter, Navigate } from 'react-router-dom';
import React from 'react';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';
import Dashboard from '../pages/Dashboard';
import CreateArticle from '../pages/CreateArticle';
import ArticleView from '../pages/ArticleView';
import { useAuth } from '../context/AuthContext';

// Guard: redirect to /login if not authenticated
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Guard: only Authors can access Dashboard — Readers go to home
const AuthorRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'Author') return <Navigate to="/" replace />;
  return children;
};

// Guard: redirect logged-in users away from login/signup back to home
const GuestRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (currentUser) {
    return <Navigate to="/" replace />;
  }
  return children;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      // Public routes
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/article/:id',
        element: <ArticleView />,
      },

      // Guest-only routes (redirect if already logged in)
      {
        path: '/login',
        element: (
          <GuestRoute>
            <SignIn />
          </GuestRoute>
        ),
      },
      {
        path: '/signup',
        element: (
          <GuestRoute>
            <SignUp />
          </GuestRoute>
        ),
      },

      // Protected routes (Authors only)
      {
        path: '/dashboard',
        element: (
          <AuthorRoute>
            <Dashboard />
          </AuthorRoute>
        ),
      },
      {
        path: '/dashboard/new',
        element: (
          <AuthorRoute>
            <CreateArticle />
          </AuthorRoute>
        ),
      },
      {
        path: '/dashboard/edit/:id',
        element: (
          <AuthorRoute>
            <CreateArticle />
          </AuthorRoute>
        ),
      },

      // Fallbacks
      {
        path: '/create',
        element: <Navigate to="/dashboard/new" replace />,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
