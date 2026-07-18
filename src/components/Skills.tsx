/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SKILLS_DATA } from '../data';

export default function Skills() {
  const technicalSkills = SKILLS_DATA.filter(s => s.category === 'technical');
  const softSkills = SKILLS_DATA.filter(s => s.category === 'soft');

  const renderIcon = (iconName: string) => {
    // Dynamically retrieve lucide icon or fallback to default Sparkles icon
    const LucideIcon = (Icons as any)[iconName] || Icons.Sparkles;
    return <LucideIcon className="w-5 h-5" />;
  };

  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
            Specialized Toolset
          </h2>
          <p className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-950 dark:text-white">
            Skills & Capabilities
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed pt-2 font-sans">
            A comprehensive toolbox spanning modern analytics frameworks, digital marketing execution, and corporate governance principles.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Column 1: Technical Mastery */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400">
                <Icons.Database size={18} />
              </div>
              <h3 className="text-lg font-sans font-extrabold text-slate-900 dark:text-white">
                Technical Mastery & Tools
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {technicalSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex items-center space-x-3.5 p-3.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl hover:border-indigo-300 dark:hover:border-indigo-900/60 shadow-sm hover:shadow-md transition-all cursor-default"
                  id={`skill-tech-${idx}`}
                >
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 rounded-lg transition-colors">
                    {renderIcon(skill.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-bold text-slate-900 dark:text-white">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                      Core competency
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Strategic Capabilities */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400">
                <Icons.Target size={18} />
              </div>
              <h3 className="text-lg font-sans font-extrabold text-slate-900 dark:text-white">
                Strategic & Soft Leadership
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {softSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex items-center space-x-3.5 p-3.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl hover:border-indigo-300 dark:hover:border-indigo-900/60 shadow-sm hover:shadow-md transition-all cursor-default"
                  id={`skill-soft-${idx}`}
                >
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 rounded-lg transition-colors">
                    {renderIcon(skill.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-bold text-slate-900 dark:text-white">
                      {skill.name}
                    </h4>
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                      Professional skill
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Extra summary of continuous learning */}
            <div className="p-5 bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white rounded-3xl space-y-2 shadow-sm">
              <div className="flex items-center space-x-2">
                <Icons.Sparkles size={16} />
                <h4 className="text-sm font-sans font-bold uppercase tracking-wider">Continuous Growth</h4>
              </div>
              <p className="text-xs leading-relaxed opacity-90 font-sans">
                Trained through Stevens' high-performance Analytics sandbox and IIT Roorkee's Management Lab. Expert in merging statistical modelling with consumer behavioural insight to solve hard operational problems.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
