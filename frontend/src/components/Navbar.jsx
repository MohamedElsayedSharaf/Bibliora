import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { tokenStorage } from '../api';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = !!tokenStorage.get();

  const handleLogout = () => {
    tokenStorage.remove();
    navigate('/login');
  };

  return (
    <nav className='bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800'>
      <div className='max-w-6xl mx-auto px-6 h-14 flex items-center justify-between'>

        {/* Logo */}
        <Link to='/' className='flex items-center gap-2.5'>
          <div className='w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-medium'>
            B
          </div>
          <span className='text-slate-900 dark:text-white font-medium text-[15px] tracking-tight'>
            Bibliora
          </span>
        </Link>

        {/* Desktop */}
        <div className='hidden sm:flex items-center gap-2'>
          {isLoggedIn ? (
            <>
              {/* Avatar */}
              <div className='w-7 h-7 rounded-full bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 flex items-center justify-center text-[11px] font-medium'>
                MX
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className='ml-1 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-red-50 hover:border-red-200 hover:text-red-600 dark:hover:bg-red-950 dark:hover:border-red-800 dark:hover:text-red-400 transition-all duration-150'
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
                </svg>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to='/login'
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150
                  ${location.pathname === '/login'
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
              >
                Login
              </Link>

              <div className='w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1' />

              <Link
                to='/signup'
                className='px-3 py-1.5 rounded-lg text-[13px] font-medium bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-150'
              >
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className='sm:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className='sm:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-3 flex flex-col gap-1'>
          {isLoggedIn ? (
            <button
              onClick={() => { handleLogout(); setMenuOpen(false); }}
              className='text-left px-3 py-2 rounded-lg text-sm text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors'
            >
              Logout
            </button>
          ) : (
            <>
              <Link to='/login' onClick={() => setMenuOpen(false)}
                className='px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors'>
                Login
              </Link>
              <Link to='/signup' onClick={() => setMenuOpen(false)}
                className='px-3 py-2 rounded-lg text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors'>
                Get started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;