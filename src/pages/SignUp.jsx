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

const SignUp = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'Author'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      signup(formData.name, formData.email, formData.password, formData.role);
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Create an Account</h2>
          <p className="mt-2 text-[0.95rem] text-gray-500 dark:text-zinc-400">
            Join Inkwell to start reading or writing
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-zinc-200">Name</label>
            <input
              name="name"
              type="text"
              placeholder="John Doe"
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2.5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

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
              placeholder="Create a password"
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2.5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-900 dark:text-zinc-200">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-md border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2.5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-colors"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="text-sm font-medium text-gray-900 dark:text-zinc-200 block">Account Type</label>
            <div className="grid grid-cols-2 gap-3">
              {['Reader', 'Author'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setFormData({ ...formData, role })}
                  className={`flex flex-col items-center justify-center rounded-lg border p-3 transition-colors ${
                    formData.role === role
                      ? 'border-[#005bb5] dark:border-[#059669] bg-[#005bb5]/10 dark:bg-[#059669]/20'
                      : 'border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{role}</span>
                  <span className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                    {role === 'Reader' ? 'Read articles' : 'Write & publish'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {error && <div className="text-sm font-medium text-red-500">{error}</div>}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full rounded-md bg-[#005bb5] dark:bg-[#059669] py-2.5 text-sm font-semibold text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm"
            >
              Create Account
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-zinc-400">
          Already have an account?{' '}
          <Link to="/login" className="text-[#005bb5] dark:text-[#059669] hover:underline font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
