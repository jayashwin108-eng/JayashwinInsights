/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Kanban, BarChart3, TrendingUp, DollarSign, Calendar, ArrowRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'analytics' | 'marketing' | 'finance'>('all');

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'analytics':
        return <BarChart3 className="text-indigo-600 dark:text-indigo-400" size={16} />;
      case 'marketing':
        return <TrendingUp className="text-indigo-500" size={16} />;
      case 'finance':
        return <DollarSign className="text-emerald-500" size={16} />;
      default:
        return <Kanban className="text-slate-500" size={16} />;
    }
  };

  return (
    <section
      id="projects"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
            Hands-on Portfolio
          </h2>
          <p className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-950 dark:text-white">
            Academic & BI Projects
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed pt-2 font-sans">
            Explore interactive research and analytics blueprints completed during my academic terms at Stevens Institute of Technology and IIT Roorkee.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="project-filters">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'analytics', label: 'Business Intelligence & BI' },
            { id: 'marketing', label: 'Marketing & Consumer Analytics' },
            { id: 'finance', label: 'Corporate Finance & Ops' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filter === btn.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
              id={`filter-btn-${btn.id}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Grid Container with AnimatePresence */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group"
                id={`project-card-${project.id}`}
              >
                {/* Card Header */}
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 px-3 py-1.5 rounded-xl shadow-xs">
                      {getCategoryIcon(project.category)}
                      <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 text-xs font-mono text-slate-400">
                      <Calendar size={12} />
                      <span>{project.date}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-950 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Bullet points detailing experience */}
                  <ul className="space-y-2.5 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                    {project.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer tags */}
                <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 rounded-lg"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
