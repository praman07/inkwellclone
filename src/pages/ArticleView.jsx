import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';

const Icons = {
  ArrowLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
};

const ArticleView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs } = useBlogs();

  const blog = blogs.find(b => b.id === Number(id));

  if (!blog) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-zinc-950 flex items-center justify-center transition-colors duration-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Article Not Found</h2>
          <p className="text-gray-500 dark:text-zinc-400 mb-8">This article doesn't exist or may have been removed.</p>
          <button
            onClick={() => navigate(-1)}
            className="text-[#059669] hover:underline font-medium"
          >
            ← Go back
          </button>
        </div>
      </div>
    );
  }

  const wordCount = blog.content ? blog.content.split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const parseTags = (tags) => {
    if (!tags) return [];
    return tags.split(/[,\s]+/).map(t => t.trim()).filter(t => t.length > 0);
  };
  const tags = parseTags(blog.tags);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-zinc-950 py-12 transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-8 max-w-[780px]">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-10"
        >
          <Icons.ArrowLeft />
          Back to Articles
        </button>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full bg-gray-100 dark:bg-zinc-800 px-3 py-1 text-xs font-semibold text-gray-600 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <article>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight mb-6">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="text-xl text-gray-500 dark:text-zinc-400 mb-8 leading-relaxed border-l-4 border-[#005bb5] dark:border-[#059669] pl-4">
              {blog.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 dark:text-zinc-400 mb-10 pb-8 border-b border-gray-200 dark:border-zinc-800">
            <div className="flex items-center gap-1.5">
              <Icons.User />
              <span>{blog.authorName || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Icons.Calendar />
              <span>{blog.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Icons.Clock />
              <span>{readTime} min read</span>
            </div>
          </div>

          <div className="text-[1.05rem] text-gray-800 dark:text-zinc-200 leading-8 whitespace-pre-wrap">
            {blog.content}
          </div>
        </article>
      </div>
    </div>
  );
};

export default ArticleView;
