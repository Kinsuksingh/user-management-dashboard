import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users as UsersIcon, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/users', label: 'Users', icon: UsersIcon },
    { path: '/schedule', label: 'Schedule', icon: Calendar },
  ];

  return (
    <header className="h-20 bg-[#FDFDFD]/80 backdrop-blur-xl border-b border-zinc-100 flex items-center justify-between px-4 sm:px-10 shrink-0 z-50 sticky top-0">
      
      {/* Logo */}
      <div className="flex items-center gap-3 text-zinc-900">
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-zinc-900 blur-sm opacity-20 rounded-lg"></div>
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-700/50 flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.2)]">
            <div className="w-4 h-4 border-[2px] border-white/90 rounded-sm transform rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white/90 rounded-[1px]"></div>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex flex-col leading-none">
          <span className="tracking-tight text-[15px] font-black uppercase text-zinc-900">Admin</span>
          <span className="tracking-widest text-[9px] font-semibold uppercase text-zinc-500">System</span>
        </div>
      </div>
      
      {/* Navigation Capsule */}
      <nav className="flex items-center gap-1 sm:gap-2 bg-zinc-100/50 p-1 rounded-full border border-zinc-200/50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <NavLink 
              key={item.path}
              to={item.path} 
              className="relative px-3 sm:px-5 py-2 sm:py-1.5 rounded-full text-sm font-medium transition-colors"
              title={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 bg-zinc-900 rounded-full shadow-md"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <div className={`relative z-10 flex items-center gap-2 transition-colors duration-300 ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-800'}`}>
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </div>
            </NavLink>
          );
        })}
      </nav>

    </header>
  );
}
