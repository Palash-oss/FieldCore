import React, { useState, useEffect } from 'react';
import { LogOut, Sun, Moon, ClipboardList } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('fieldcore-theme') === 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    localStorage.setItem('fieldcore-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-bg-primary/95 backdrop-blur-md border-b border-border h-[64px] flex items-center transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        <Link to="/projects" className="flex items-center group">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-6 h-6 border border-[#E3642E]/40 rounded overflow-hidden">
               <div className="w-full h-full p-0.5 flex flex-wrap gap-[1px]">
                  <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-70 rounded-[1px]"></div>
                  <div className="w-[45%] h-[45%] bg-[#E3642E] rounded-[1px]"></div>
                  <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-90 rounded-[1px]"></div>
                  <div className="w-[45%] h-[45%] bg-[#E3642E] opacity-50 rounded-[1px]"></div>
               </div>
            </div>
            <span className="font-bold text-[18px] tracking-wide text-text-primary transition-colors">
              FieldCore
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <Link 
              to="/history"
              className="w-8 h-8 flex items-center justify-center border border-border rounded-sm text-text-muted hover:text-accent hover:border-accent transition-colors"
              title="Report History"
            >
              <ClipboardList size={14} strokeWidth={2} />
            </Link>
            <button
              onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center border border-border rounded-sm text-text-muted hover:text-accent hover:border-accent transition-colors"
              title="Toggle theme"
            >
              {isDark ? <Sun size={14} strokeWidth={2} /> : <Moon size={14} strokeWidth={2} />}
            </button>
          </div>
          
          <div className="h-5 w-[1px] bg-border" />

          <div className="flex items-center gap-5">
             <div className="w-8 h-8 flex items-center justify-center border border-border bg-bg-secondary rounded-sm hidden sm:flex">
                <span className="text-accent font-data text-[11px] font-bold tracking-widest uppercase">
                  {user.name ? user.name.split(' ').map(n => n[0]).join('') : 'FC'}
                </span>
             </div>
          
            <button
              onClick={logout}
              className="text-text-muted hover:text-accent transition-colors flex items-center"
              title="Logout"
            >
              <LogOut size={16} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
