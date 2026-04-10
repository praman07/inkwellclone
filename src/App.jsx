import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BlogProvider } from './context/BlogContext';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './routes/router';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BlogProvider>
          <RouterProvider router={router} />
        </BlogProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
