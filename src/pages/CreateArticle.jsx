import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';

const Icons = {
  ArrowLeft: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  ),
  Save: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
    </svg>
  ),
  Send: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
    </svg>
  )
};

const inputClass = "w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors";

const CreateArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, addBlog, updateBlog } = useBlogs();

  const [formData, setFormData] = useState({ title: '', excerpt: '', content: '', tags: '', status: 'draft' });
  const [error, setError] = useState('');
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      const existing = blogs.find(b => b.id === Number(id));
      if (existing) {
        setFormData({
          title: existing.title || '',
          excerpt: existing.excerpt || '',
          content: existing.content || '',
          tags: existing.tags || '',
          status: existing.status || 'draft'
        });
      } else navigate('/dashboard');
    }
  }, [id, isEdit, blogs, navigate]);

  const handle = (e, newStatus) => {
    e.preventDefault();
    setError('');
    if (!formData.title.trim()) { setError('Title is required.'); return; }
    const payload = { ...formData, status: newStatus };
    if (isEdit) updateBlog(Number(id), payload);
    else addBlog(payload);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-zinc-950 py-10 transition-colors duration-200">
      <div className="container mx-auto px-4 max-w-[860px]">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-6"
        >
          <Icons.ArrowLeft />
          Back to Dashboard
        </Link>

        <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            {isEdit ? 'Edit Article' : 'Create New Article'}
          </h2>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-zinc-200 block">Title</label>
              <input type="text" placeholder="Enter a compelling title..." className={inputClass} value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-zinc-200 block">Excerpt</label>
              <textarea rows="3" placeholder="Write a brief summary of your article..." className={`${inputClass} resize-none`} value={formData.excerpt} onChange={e => setFormData({ ...formData, excerpt: e.target.value })} />
              <p className="text-xs text-gray-400 dark:text-zinc-500">A short description that appears on the blog listing</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-zinc-200 block">Content</label>
              <textarea rows="10" placeholder="Write your article content here ... (Markdown supported)" className={`${inputClass} resize-none font-mono`} value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} />
              <p className="text-xs text-gray-400 dark:text-zinc-500">Supports Markdown: ## for headers, **bold**, *italic*, `code`, etc.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-zinc-200 block">Tags</label>
              <input type="text" placeholder="Add tags (separated by spaces or commas)" className={inputClass} value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} />
              <p className="text-xs text-gray-400 dark:text-zinc-500">Add up to 5 tags to help readers find your article</p>
            </div>

            {error && <div className="text-sm font-medium text-red-500">{error}</div>}

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100 dark:border-zinc-800">
              <button
                onClick={e => handle(e, 'draft')}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-[#059669] hover:text-white dark:hover:bg-[#059669] dark:hover:text-white transition-colors shadow-sm"
              >
                <Icons.Save />
                Save as Draft
              </button>
              <button
                onClick={e => handle(e, 'published')}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#005bb5] dark:bg-[#059669] px-4 py-2 text-sm font-medium text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm"
              >
                <Icons.Send />
                Publish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateArticle;
