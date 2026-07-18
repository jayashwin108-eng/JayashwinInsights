/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, LogIn, LayoutDashboard, LogOut } from 'lucide-react';
import { ActiveView, AuthUser } from '../types';

interface NavbarProps {
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  user: AuthUser | null;
  onLogout: () => void;
}

export default function Navbar({
  currentView,
  setCurrentView,
  darkMode,
  setDarkMode,
  user,
  onLogout
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    if (currentView !== 'home') {
      setCurrentView('home');
      // Delay scrolling slightly to allow DOM to render
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const menuItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center space-x-2.5 font-sans"
              id="logo-button"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-indigo-700 transition-colors">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-bold text-base tracking-tight text-slate-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  JAYASHWIN.DEV
                </span>
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-0.5">
                  BI & Analytics
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {currentView === 'home' && menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}

            {currentView !== 'home' && (
              <button
                onClick={() => setCurrentView('home')}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
                id="nav-home-back"
              >
                ← Back to Portfolio
              </button>
            )}

            {/* Separator */}
            <div className="w-[1px] h-5 bg-slate-200 dark:bg-slate-800 mx-2" />

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
              id="theme-toggle-desktop"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* User Auth Buttons */}
            {user ? (
              <div className="flex items-center space-x-2 pl-2">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    currentView === 'dashboard'
                      ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700'
                      : 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30'
                  }`}
                  id="nav-dashboard-btn"
                >
                  <LayoutDashboard size={15} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                  id="nav-logout-btn"
                >
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="pl-2">
                <button
                  onClick={() => setCurrentView('login')}
                  className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  id="nav-login-btn"
                >
                  <LogIn size={15} />
                  <span>Client Portal</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
              aria-label="Toggle Theme"
              id="theme-toggle-mobile"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Open Menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 absolute top-full left-0 w-full shadow-lg transition-all duration-300" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {currentView === 'home' && menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white"
                id={`nav-mobile-${item.id}`}
              >
                {item.label}
              </button>
            ))}

            {currentView !== 'home' && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  setCurrentView('home');
                }}
                className="block w-full text-left px-3 py-2.5 rounded-md text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white"
                id="nav-mobile-home-back"
              >
                ← Back to Portfolio
              </button>
            )}

            <div className="border-t border-slate-200 dark:border-slate-800 my-2 pt-2" />

            {user ? (
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setCurrentView('dashboard');
                  }}
                  className="flex items-center space-x-2 w-full text-left px-3 py-2.5 rounded-lg text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700"
                  id="nav-mobile-dashboard-btn"
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onLogout();
                  }}
                  className="flex items-center space-x-2 w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
                  id="nav-mobile-logout-btn"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsOpen(false);
                  setCurrentView('login');
                }}
                className="flex items-center justify-center space-x-2 w-full text-center px-4 py-3 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg text-base font-semibold shadow-sm"
                id="nav-mobile-login-btn"
              >
                <LogIn size={18} />
                <span>Client Portal</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
