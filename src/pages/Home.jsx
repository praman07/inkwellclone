import React from 'react';
import { useBlogs } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';

const Home = () => {
  const { blogs } = useBlogs();
  const publishedBlogs = blogs.filter(b => b.status === 'published' || !b.status);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-zinc-950 transition-colors duration-200">
      <div className="container mx-auto px-4 py-20 sm:px-8 max-w-[1200px]">
        {/* Hero */}
        <div className="mb-20 text-center">
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-[3.5rem] leading-tight">
            Welcome to <span className="text-[#005bb5] dark:text-[#059669]">Inkwell</span>
          </h1>
          <p className="mx-auto max-w-2xl text-[1.1rem] text-gray-500 dark:text-zinc-400 leading-relaxed">
            Discover thoughtful articles on technology, programming, and software
            <br className="hidden sm:block" /> engineering from passionate writers.
          </p>
        </div>

        {publishedBlogs.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-[2rem] border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-24 text-center shadow-sm">
            <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">No articles yet</h3>
            <p className="text-[1rem] text-gray-500 dark:text-zinc-400 font-medium">Check back later for new content from our writers!</p>
          </div>
        ) : (
          <div>
            <div className="mb-6 flex items-baseline justify-between border-b border-gray-200 dark:border-zinc-800 pb-4">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Latest Articles</h2>
              <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">{publishedBlogs.length} articles</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
