import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Activity, Home } from 'lucide-react';
import { clsx } from 'clsx';

const Navbar: React.FC = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/tasbih', icon: Activity, label: 'Tasbih' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-4xl mx-auto flex items-center justify-around md:justify-between">
        <div className="hidden md:flex items-center gap-2 font-bold text-emerald-600 text-xl">
          <BookOpen className="w-6 h-6" />
          <span>Noble Quran</span>
        </div>
        
        <div className="flex items-center gap-8 md:gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                clsx(
                  'flex flex-col md:flex-row items-center gap-1 md:gap-2 text-xs md:text-sm font-medium transition-colors',
                  isActive ? 'text-emerald-600' : 'text-gray-500 hover:text-emerald-500'
                )
              }
            >
              <item.icon className="w-6 h-6 md:w-5 md:h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
