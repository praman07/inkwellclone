import React from 'react';
import { Link } from 'react-router-dom';

const Icons = {
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  )
};

const BlogCard = ({ blog }) => {
  const parseTags = (tags) => {
    if (!tags) return [];
    return tags.split(/[,\s]+/).map(t => t.trim()).filter(t => t.length > 0).slice(0, 5);
  };

  const tags = parseTags(blog.tags);
  const preview = blog.excerpt || blog.content || '';

  return (
    <Link
      to={`/article/${blog.id}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm transition-all hover:border-[#005bb5] dark:hover:border-[#059669] hover:shadow-md"
    >
      {tags.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="rounded-full bg-gray-100 dark:bg-zinc-800 px-3 py-1 text-xs font-semibold text-gray-700 dark:text-zinc-300 transition-colors group-hover:bg-gray-200 dark:group-hover:bg-zinc-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <h3 className="mb-3 text-[1.2rem] font-bold text-gray-900 dark:text-white leading-tight line-clamp-2 transition-colors group-hover:text-[#005bb5] dark:group-hover:text-[#059669]">
        {blog.title}
      </h3>

      <p className="mb-8 flex-grow text-[0.9rem] text-gray-500 dark:text-zinc-400 leading-relaxed line-clamp-3">
        {preview}
      </p>

      <div className="flex items-center gap-4 mt-auto text-sm text-gray-500 dark:text-zinc-500">
        <div className="flex items-center gap-1.5">
          <Icons.User />
          <span>{blog.authorName || 'Anonymous'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icons.Calendar />
          <span>{blog.date}</span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
