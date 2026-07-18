/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, ShieldCheck, HelpCircle } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
            Work History
          </h2>
          <p className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-950 dark:text-white">
            Professional Experience
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed pt-2 font-sans">
            My practical industry involvement combining enterprise solutions with commercial forecasting models.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="max-w-4xl mx-auto space-y-8" id="experience-timeline">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm relative overflow-hidden group"
              id={`experience-card-${exp.id}`}
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none" />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                
                {/* Left side: Role, Company, Location */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400 shrink-0">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-950 dark:text-white leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-sans font-semibold text-slate-800 dark:text-slate-200">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <div className="flex items-center space-x-1.5">
                      <Calendar size={13} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <MapPin size={13} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right side status badge */}
                <div className="shrink-0 self-start">
                  <span className="inline-flex items-center space-x-1 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-bold">
                    <ShieldCheck size={12} />
                    <span>Lead Role</span>
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-sans font-medium mt-6 leading-relaxed">
                {exp.description}
              </p>

              {/* Detailed Bullet Points */}
              <ul className="mt-4 space-y-3 border-t border-slate-200/50 dark:border-slate-800/50 pt-4">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Industry Context helper */}
              <div className="mt-6 flex items-start gap-2.5 p-3.5 bg-slate-50 dark:bg-slate-950/50 border border-slate-200/40 dark:border-slate-800/60 rounded-2xl">
                <HelpCircle size={15} className="text-slate-400 shrink-0 mt-0.5" />
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                  <strong>About Labelmaster:</strong> Labelmaster provides software, consulting, and products that assist global shipping networks in safely complying with hazardous material transportation regulations. Our analysis optimized their B2B positioning.
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
