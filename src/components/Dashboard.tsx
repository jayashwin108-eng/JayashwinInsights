/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  User, Mail, ShieldCheck, LogOut, CheckCircle2, 
  Briefcase, GraduationCap, MapPin, Phone, ExternalLink 
} from 'lucide-react';
import { AuthUser } from '../types';
import { PERSONAL_INFO } from '../data';

interface DashboardProps {
  user: AuthUser;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-50/50 dark:bg-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-center md:text-left flex-col md:flex-row">
            {/* User Profile Avatar */}
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'User'}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-600 shadow-md shrink-0 mb-3 md:mb-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mb-3 md:mb-0 border border-indigo-200 dark:border-indigo-900 shadow-sm">
                <User size={28} />
              </div>
            )}

            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <h1 className="text-xl sm:text-2xl font-sans font-black text-slate-950 dark:text-white leading-tight">
                  Welcome, {user.displayName || 'Guest User'}
                </h1>
                <span className="bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-900/40 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1">
                  <ShieldCheck size={11} />
                  <span>Verified Client</span>
                </span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <Mail size={13} />
                <span className="font-mono">{user.email || 'no-email@firebase.com'}</span>
              </div>
            </div>
          </div>

          {/* Logout Trigger */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-1.5 px-5 py-2.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/40 text-red-700 dark:text-red-400 border border-red-200/40 dark:border-red-900/30 rounded-xl text-sm font-semibold transition-all cursor-pointer"
            id="dashboard-logout-btn"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Verification Hub & Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Verified Candidate Record (7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div className="border-b border-slate-200/60 dark:border-slate-800 pb-4">
              <h2 className="text-lg font-sans font-black text-slate-950 dark:text-white flex items-center gap-2">
                <CheckCircle2 size={18} className="text-indigo-600 dark:text-indigo-400" />
                <span>Verified Candidate Credentials</span>
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Official Academic & Contact Parameters</p>
            </div>

            <div className="space-y-6">
              {/* Education Verification Card */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-400 flex items-center gap-2">
                  <GraduationCap size={14} />
                  <span>Academic Verification</span>
                </h3>
                
                <div className="space-y-3">
                  <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/60">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Stevens Institute of Technology</p>
                        <p className="text-xs text-slate-500 font-sans">Master of Business Administration (MBA) • GPA 3.7/4.0</p>
                      </div>
                      <span className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                        VERIFIED
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/40 dark:border-slate-800/60">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Indian Institute of Technology (IIT), Roorkee</p>
                        <p className="text-xs text-slate-500 font-sans">Master of Business Administration (MBA)</p>
                      </div>
                      <span className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Verification Contacts */}
              <div className="space-y-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
                <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-400 flex items-center gap-2">
                  <Briefcase size={14} />
                  <span>Secure Communication Parameters</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
                    <Mail size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-slate-400">Direct Email</p>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold text-slate-800 dark:text-slate-200 hover:underline">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60">
                    <Phone size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-slate-400">Contact Number</p>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200/40 dark:border-slate-800/60 sm:col-span-2">
                    <MapPin size={16} className="text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <div>
                      <p className="text-[10px] font-mono text-slate-400">Authorized Territory Location</p>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Controls (5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            <div className="border-b border-slate-200/60 dark:border-slate-800 pb-4">
              <h2 className="text-lg font-sans font-black text-slate-950 dark:text-white">
                Client Service Actions
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Recruiter & Outreach Resource Kit</p>
            </div>

            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                As a registered client, you have secure direct channel access to coordinate with <strong>{PERSONAL_INFO.name}</strong> regarding Business Intelligence roles, consulting contracts, and technical analytics requests.
              </p>

              <div className="space-y-3 pt-2">
                <a 
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition-all shadow-sm"
                >
                  <span className="font-sans">Connect on LinkedIn</span>
                  <ExternalLink size={14} />
                </a>

                <a 
                  href={`mailto:${PERSONAL_INFO.email}?subject=Inquiry%20from%20Secure%20Client%20Portal&body=Hello%20Jayashwin,%20I%20reviewed%20your%20verified%20profile%20on%20your%20secure%20Client%20Portal...`}
                  className="flex items-center justify-between w-full px-4 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-2xl text-xs sm:text-sm transition-all"
                >
                  <span className="font-sans">Request Resume / Schedule Call</span>
                  <Mail size={14} />
                </a>
              </div>

              {/* Status footer tag */}
              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center space-x-2 text-[10px] font-mono text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Secure SSL Recruiter Session Active</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
