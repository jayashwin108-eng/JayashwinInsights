/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
  onLoginClick: () => void;
}

export default function Hero({ onContactClick, onProjectsClick, onLoginClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 bg-gradient-to-b from-indigo-50/30 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 overflow-hidden"
    >
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-300/10 dark:bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-200/5 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-900/50 rounded-full"
          >
            <span className="w-2 h-2 bg-indigo-600 dark:bg-indigo-400 rounded-full animate-pulse" />
            <span className="text-xs font-mono font-medium tracking-wide text-indigo-700 dark:text-indigo-300">
              Double MBA Graduate • Available for Roles
            </span>
          </motion.div>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-sans font-black tracking-tight text-slate-950 dark:text-white leading-tight"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-500 dark:from-indigo-400 dark:to-indigo-300">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl font-sans font-semibold text-indigo-600 dark:text-indigo-400"
            >
              {PERSONAL_INFO.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-sans"
            >
              {PERSONAL_INFO.summary}
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <button
              onClick={onProjectsClick}
              className="flex items-center space-x-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-sm hover:shadow active:scale-95 transition-all cursor-pointer"
              id="hero-view-projects"
            >
              <span>View My Projects</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={onContactClick}
              className="flex items-center space-x-2 px-6 py-3.5 bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl font-semibold hover:shadow-sm active:scale-95 transition-all cursor-pointer"
              id="hero-contact-me"
            >
              <span>Get In Touch</span>
            </button>

            <button
              onClick={onLoginClick}
              className="flex items-center space-x-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-850 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 rounded-xl font-semibold hover:shadow-sm active:scale-95 transition-all cursor-pointer"
              id="hero-client-portal"
            >
              <span>Interactive Portal</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
