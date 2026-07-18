/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { EDUCATION_DATA } from '../data';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase">
            Educational Background
          </h2>
          <p className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-950 dark:text-white">
            About Me & Credentials
          </p>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-indigo-450 mx-auto rounded-full" />
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed pt-2 font-sans">
            I bridge the gap between heavy technical metrics and strategic marketing solutions. With two specialized MBA degrees and rigorous training in Business Intelligence, I am uniquely qualified to translate analytics into business value.
          </p>
        </div>

        {/* Dynamic Education Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EDUCATION_DATA.map((edu, idx) => {
            const isStevens = edu.id === 'edu-1';
            const isIIT = edu.id === 'edu-2';
            
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col h-full rounded-3xl p-6 bg-slate-50 dark:bg-slate-950 border transition-all hover:shadow-sm ${
                  isStevens
                    ? 'border-indigo-200 dark:border-indigo-900 shadow-sm'
                    : isIIT
                    ? 'border-indigo-150 dark:border-indigo-950 shadow-sm'
                    : 'border-slate-200/60 dark:border-slate-800'
                }`}
                id={`edu-card-${edu.id}`}
              >
                {/* Header Info */}
                <div className="flex-1 space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl shadow-sm">
                      <GraduationCap className={isStevens ? "text-indigo-650" : isIIT ? "text-indigo-600" : "text-slate-600"} size={22} />
                    </div>
                    <span className={`text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full ${
                      isStevens
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                        : isIIT
                        ? 'bg-indigo-50/75 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      GPA: {edu.gpa}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-sans font-extrabold text-slate-950 dark:text-white leading-snug">
                      {edu.institution}
                    </h3>
                    <p className="text-sm font-sans font-semibold text-slate-800 dark:text-slate-200">
                      {edu.degree}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {edu.major}
                    </p>
                  </div>

                  {/* Dates & Location */}
                  <div className="space-y-1.5 pt-1 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200/50 dark:border-slate-800/50">
                    <div className="flex items-center space-x-1.5">
                      <Calendar size={13} />
                      <span>{edu.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {/* Coursework if exists */}
                  {edu.coursework.length > 0 && (
                    <div className="space-y-2 pt-3 border-t border-slate-200/50 dark:border-slate-800/50">
                      <div className="flex items-center space-x-1">
                        <Award size={13} className="text-slate-600 dark:text-slate-400" />
                        <span className="text-xs font-sans font-bold text-slate-700 dark:text-slate-300">
                          Relevant Specializations:
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="text-[10px] font-sans px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Philosophy/Bento grid items about credentials */}
        <div className="mt-16 bg-slate-50 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h4 className="text-xl font-sans font-extrabold text-slate-950 dark:text-white">
              Why my Double-Master credentials benefit your team:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <h5 className="text-sm font-sans font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-1.5">
                  <span className="w-1.5 h-1.5 bg-indigo-550 rounded-full" />
                  Analytical Rigor
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Solid programming, databases, and visualization frameworks mastered at Stevens Institute of Technology (B&A Master's).
                </p>
              </div>
              <div className="space-y-1">
                <h5 className="text-sm font-sans font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-1.5">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                  Strategic Synthesis
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Broad understanding of market positioning, digital campaigns, brand building, and corporate finance acquired at IIT Roorkee.
                </p>
              </div>
            </div>
          </div>
          <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white font-black text-2xl rotate-3 shadow-sm">
            <div className="text-center font-sans">
              <div className="text-3xl leading-none">5+</div>
              <div className="text-[10px] font-mono tracking-widest uppercase">Years of Higher Edu</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
