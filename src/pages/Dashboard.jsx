import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBlogs } from '../context/BlogContext';
import { Link, useNavigate } from 'react-router-dom';

const Icons = {
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="M12 5v14"/>
    </svg>
  ),
  MoreHorizontal: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
    </svg>
  ),
  Eye: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  EyeOff: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>
    </svg>
  ),
  FileText: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 dark:text-zinc-600">
      <path d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/><path d="M14 3v5h5"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>
    </svg>
  ),
  Pencil: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>
    </svg>
  ),
  Trash2: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>
    </svg>
  )
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { blogs, updateBlog, deleteBlog } = useBlogs();
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const userBlogs = blogs.filter(b => b.authorId === currentUser?.id);
  const total = userBlogs.length;
  const published = userBlogs.filter(b => b.status === 'published').length;
  const drafts = userBlogs.filter(b => b.status === 'draft').length;

  const toggleMenu = (id, event) => {
    event.stopPropagation();
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleStatusChange = (id, newStatus) => {
    updateBlog(id, { status: newStatus });
    setActiveMenu(null);
  };

  const initDelete = (blog) => {
    setBlogToDelete(blog);
    setDeleteModalOpen(true);
    setActiveMenu(null);
  };

  const confirmDelete = () => {
    if (blogToDelete) deleteBlog(blogToDelete.id);
    setDeleteModalOpen(false);
    setBlogToDelete(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-zinc-950 transition-colors duration-200">

      {/* Delete Modal */}
      {deleteModalOpen && blogToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Delete Article</h3>
            <p className="text-sm text-gray-600 dark:text-zinc-400 mb-6">
              Are you sure you want to delete "<span className="font-semibold text-gray-900 dark:text-white">{blogToDelete.title}</span>"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12 max-w-[1000px]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-[0.95rem] text-gray-500 dark:text-zinc-400 mt-1">
              Manage your articles, {currentUser?.name}
            </p>
          </div>
          <Link
            to="/dashboard/new"
            className="inline-flex items-center gap-2 rounded-md bg-[#005bb5] dark:bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm self-start sm:self-auto"
          >
            <Icons.Plus />
            New Article
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 mb-2">Total Articles</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{total}</p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 mb-2">Published</p>
            <p className="text-3xl font-bold text-[#005bb5] dark:text-[#059669]">{published}</p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <p className="text-xs font-medium text-gray-500 dark:text-zinc-400 mb-2">Drafts</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{drafts}</p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Your Articles</h2>

        {userBlogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-16 text-center shadow-sm">
            <div className="mb-4"><Icons.FileText /></div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">No articles yet</h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mb-6">Start writing your first article</p>
            <Link
              to="/dashboard/new"
              className="inline-flex items-center gap-2 rounded-md bg-[#005bb5] dark:bg-[#059669] px-4 py-2 text-sm font-medium text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm"
            >
              <Icons.Plus /> Create Article
            </Link>
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
            {userBlogs.map((blog, index) => (
              <div
                key={blog.id}
                className={`flex items-start justify-between p-6 ${index !== userBlogs.length - 1 ? 'border-b border-gray-100 dark:border-zinc-800' : ''}`}
              >
                <div className="flex flex-col gap-1.5 w-full pr-8">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white leading-tight max-w-sm sm:max-w-xl">
                      {blog.title}
                    </h3>
                    {blog.status === 'published' ? (
                      <span className="inline-flex items-center rounded-full bg-[#005bb5] dark:bg-[#059669] px-2.5 py-0.5 text-[0.65rem] font-bold text-white uppercase tracking-wider">
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 px-2.5 py-0.5 text-[0.65rem] font-bold text-gray-600 dark:text-zinc-400 uppercase tracking-wider">
                        Draft
                      </span>
                    )}
                  </div>
                  {blog.excerpt && (
                    <p className="text-sm text-gray-500 dark:text-zinc-400 truncate mt-0.5">{blog.excerpt}</p>
                  )}
                  <p className="text-xs text-gray-400 dark:text-zinc-600 mt-1">
                    Last updated: {blog.updatedAt || blog.date}
                  </p>
                </div>

                {/* Action Menu */}
                <div className="relative mt-1 shrink-0">
                  <button
                    onClick={(e) => toggleMenu(blog.id, e)}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 dark:text-zinc-500 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Icons.MoreHorizontal />
                  </button>

                  {activeMenu === blog.id && (
                    <div
                      ref={menuRef}
                      className="absolute right-0 top-full mt-1 w-44 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl z-10 py-1 overflow-hidden"
                    >
                      {blog.status === 'published' && (
                        <button
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#005bb5] dark:hover:bg-[#059669] hover:text-white"
                          onClick={() => { navigate(`/article/${blog.id}`); setActiveMenu(null); }}
                        >
                          <Icons.Eye /> View
                        </button>
                      )}
                      <button
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#005bb5] dark:hover:bg-[#059669] hover:text-white"
                        onClick={() => { navigate(`/dashboard/edit/${blog.id}`); setActiveMenu(null); }}
                      >
                        <Icons.Pencil /> Edit
                      </button>
                      {blog.status === 'published' ? (
                        <button
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#005bb5] dark:hover:bg-[#059669] hover:text-white"
                          onClick={() => handleStatusChange(blog.id, 'draft')}
                        >
                          <Icons.EyeOff /> Unpublish
                        </button>
                      ) : (
                        <button
                          className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#005bb5] dark:hover:bg-[#059669] hover:text-white"
                          onClick={() => handleStatusChange(blog.id, 'published')}
                        >
                          <Icons.Eye /> Publish
                        </button>
                      )}
                      <button
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        onClick={() => initDelete(blog)}
                      >
                        <Icons.Trash2 /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
