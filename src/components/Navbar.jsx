import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Icons = {
  PenNib: ({ isDark }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? '#059669' : '#005bb5'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 5 2.25"/><path d="m11 15.5 1.5 1.5"/><path d="m15 11.5 1.5 1.5"/>
    </svg>
  ),
  Sun: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
    </svg>
  ),
  Moon: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>
  ),
  Logout: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>
    </svg>
  ),
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>
    </svg>
  )
};

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const getInitial = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  return (
    <nav className="w-full border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 relative z-50 transition-colors duration-200">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8 max-w-[1200px]">
        <Link to="/" className="flex items-center gap-2">
          <Icons.PenNib isDark={isDark} />
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
            Inkwell
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
              isDark
                ? 'text-zinc-400 hover:bg-[#059669] hover:text-white'
                : 'text-gray-600 hover:bg-[#059669] hover:text-white'
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Icons.Sun /> : <Icons.Moon />}
          </button>

          {currentUser ? (
            <div className="relative" ref={dropdownRef}>
              <button
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005bb5] dark:bg-[#059669] text-sm font-bold text-white">
                  {getInitial(currentUser.name)}
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white hidden sm:block">
                  {currentUser.name}
                </span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden">
                  {/* User info */}
                  <div className="p-4 border-b border-gray-100 dark:border-zinc-800">
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 truncate">{currentUser.email}</p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 capitalize">{currentUser.role || 'User'}</p>
                  </div>
                  {/* Dashboard — Authors only */}
                  {currentUser.role === 'Author' && (
                    <div className="px-2 pt-1">
                      <button
                        onClick={() => { navigate('/dashboard'); setDropdownOpen(false); }}
                        className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#059669] hover:text-white"
                      >
                        <Icons.Dashboard />
                        Dashboard
                      </button>
                    </div>
                  )}
                  {/* Logout */}
                  <div className="p-2">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-red-500 dark:text-red-400 transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800"
                    >
                      <Icons.Logout />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 transition-colors hover:bg-[#059669] hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-md bg-[#005bb5] dark:bg-[#059669] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004a94] dark:hover:bg-[#047857] transition-colors shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
