import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';

const Icons = {
  PenNib: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 5 2.25"/><path d="m11 15.5 1.5 1.5"/><path d="m15 11.5 1.5 1.5"/>
    </svg>
  )
};

const FormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, addBlog, updateBlog } = useBlogs();

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  
  const [error, setError] = useState('');

  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      const existingBlog = blogs.find((b) => b.id === Number(id));
      if (existingBlog) {
        setFormData({ title: existingBlog.title, content: existingBlog.content });
      } else {
        navigate('/');
      }
    }
  }, [id, isEdit, blogs, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Both Title and Content are required.');
      return;
    }

    if (isEdit) {
      updateBlog(Number(id), formData);
    } else {
      addBlog(formData);
    }
    navigate('/');
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#005bb5]">
            <Icons.PenNib />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Article' : 'New Article'}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {isEdit ? 'Update your previously published thoughts' : 'Share something new with the world'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="title" className="text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="Your article title"
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-[#005bb5] focus:outline-none focus:ring-1 focus:ring-[#005bb5] transition-colors"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="content" className="text-sm font-medium text-gray-700">
              Content
            </label>
            <textarea
              id="content"
              rows="6"
              placeholder="Write your content here..."
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-[#005bb5] focus:outline-none focus:ring-1 focus:ring-[#005bb5] transition-colors resize-none"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>

          {error && (
            <div className="text-sm font-medium text-red-500">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-[#005bb5] py-2 text-sm font-medium text-white hover:bg-[#004a94] transition-colors mt-2 shadow-sm"
          >
            {isEdit ? 'Save Changes' : 'Publish Article'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          Changed your mind?{' '}
          <button onClick={() => navigate('/')} className="text-[#005bb5] hover:underline font-medium">
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormPage;
