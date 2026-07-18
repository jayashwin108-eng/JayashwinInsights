/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  onAuthStateChangedCustom, 
  signOutCustom 
} from './firebase';
import { ActiveView, AuthUser } from './types';
import { PERSONAL_INFO } from './data';

// Import Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check initial user theme preference
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Monitor Dark Mode state & inject document selector
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Monitor Firebase Authentication State Changes
  useEffect(() => {
    const unsubscribe = onAuthStateChangedCustom((authUser) => {
      setUser(authUser);
      setAuthLoading(false);
      
      // If user logs out and was inside dashboard, return to home
      if (!authUser && currentView === 'dashboard') {
        setCurrentView('home');
      }
    });

    return () => unsubscribe();
  }, [currentView]);

  const handleLogout = async () => {
    try {
      await signOutCustom();
      setCurrentView('home');
    } catch (err) {
      console.error("Failed to sign out:", err);
    }
  };

  const handleAuthSuccess = (authenticatedUser: AuthUser) => {
    setUser(authenticatedUser);
    setCurrentView('dashboard');
  };

  // Safe router interceptor
  const handleViewChange = (view: ActiveView) => {
    if (view === 'dashboard' && !user) {
      setCurrentView('login');
    } else {
      setCurrentView(view);
      window.scrollTo({ top: 0 });
    }
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 selection:bg-indigo-500/20 transition-colors duration-200 font-sans">
      
      {/* Navigation Layer */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleViewChange}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Container View Controller */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero
                onContactClick={() => handleScrollToSection('contact')}
                onProjectsClick={() => handleScrollToSection('projects')}
                onLoginClick={() => handleViewChange('login')}
              />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </motion.div>
          )}

          {currentView === 'login' && (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Auth
                onSuccess={handleAuthSuccess}
                onBack={() => handleViewChange('home')}
                initialMode="login"
              />
            </motion.div>
          )}

          {currentView === 'signup' && (
            <motion.div
              key="signup-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Auth
                onSuccess={handleAuthSuccess}
                onBack={() => handleViewChange('home')}
                initialMode="signup"
              />
            </motion.div>
          )}

          {currentView === 'dashboard' && user && (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard
                user={user}
                onLogout={handleLogout}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Shared Footer Panel */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="font-sans font-extrabold text-slate-900 dark:text-white block sm:inline">
              {PERSONAL_INFO.name}
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-slate-700 mx-2">|</span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {PERSONAL_INFO.title}
            </span>
          </div>

          <div className="text-center md:text-right text-xs text-slate-400 dark:text-slate-500 font-sans space-y-1">
            <p>© 2026 Jayashwin Avinash Dal. All Rights Reserved.</p>
            <p className="font-mono text-[10px]">Designed for Google AI Studio • Powered by Firebase Auth</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
