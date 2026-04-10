import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const BlogContext = createContext();

export const useBlogs = () => useContext(BlogContext);

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const { currentUser } = useAuth(); // Ensure AuthProvider wraps BlogProvider

  useEffect(() => {
    const savedBlogs = localStorage.getItem('inkwell_blogs');
    if (savedBlogs) {
      setBlogs(JSON.parse(savedBlogs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('inkwell_blogs', JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = (blogData) => {
    const newBlog = {
      ...blogData, // contains title, excerpt, content, tags, status
      id: Date.now(),
      authorId: currentUser?.id,
      authorName: currentUser?.name || 'Anonymous',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      updatedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
    };
    setBlogs((prev) => [newBlog, ...prev]);
  };

  const updateBlog = (id, updatedBlog) => {
    setBlogs((prev) =>
      prev.map((blog) => {
        if (blog.id === id) {
          return {
            ...blog,
            ...updatedBlog,
            updatedAt: new Date().toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })
          };
        }
        return blog;
      })
    );
  };

  const deleteBlog = (id) => {
    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog, updateBlog, deleteBlog }}>
      {children}
    </BlogContext.Provider>
  );
};
