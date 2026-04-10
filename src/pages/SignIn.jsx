import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Icons = {
  PenNib: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 5 2.25"/><path d="m11 15.5 1.5 1.5"/><path d="m15 11.5 1.5 1.5"/>
    </svg>
  )
};

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.email || !formData.password) {
      setError('Email and Password are required.');
      return;
    }
    try {
      login(formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4 bg-gray-50 dark:bg-zinc-950 transition-colors duration-200">
      <div className="w-full max-w-[440px] rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-8 sm:p-10 shadow-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#005bb5] dark:bg-[#059669]">
            <Icons.PenNib />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Welcome Back</h2>
          <p className="mt-2 text-[0.95rem] text-gray-500 dark:text-zinc-400">
            Sign in to your account to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-zinc-200">Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2.5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-zinc-200">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2.5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <div className="text-sm font-medium text-red-500">{error}</div>}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full rounded-md bg-[#005bb5] dark:bg-[#059669] py-2.5 text-sm font-semibold text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm"
            >
              Sign In
            </button>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500 dark:text-zinc-400">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#005bb5] dark:text-[#059669] hover:underline font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
