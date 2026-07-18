/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, LogIn, ArrowLeft, AlertCircle, HelpCircle, Copy, Check } from 'lucide-react';
import { 
  signInWithEmailAndPasswordCustom, 
  signUpWithEmailAndPasswordCustom, 
  signInWithGoogleCustom, 
  isFirebaseConfigured 
} from '../firebase';
import { ActiveView, AuthUser } from '../types';

interface AuthProps {
  onSuccess: (user: AuthUser) => void;
  onBack: () => void;
  initialMode?: 'login' | 'signup';
}

export default function Auth({ onSuccess, onBack, initialMode = 'login' }: AuthProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [isDomainError, setIsDomainError] = useState(false);

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    if (mode === 'signup' && !displayName) return;

    setIsLoading(true);
    setError(null);
    setIsDomainError(false);

    try {
      let user: AuthUser;
      if (mode === 'login') {
        user = await signInWithEmailAndPasswordCustom(email, password);
      } else {
        user = await signUpWithEmailAndPasswordCustom(email, password, displayName);
      }
      onSuccess(user);
    } catch (err: any) {
      console.error(err);
      // Human-friendly translations for Firebase errors
      if (err.message === 'auth/invalid-credential') {
        setError('Incorrect email address or password. Please try again.');
      } else if (err.message === 'auth/email-already-in-use') {
        setError('This email address is already in use by another account.');
      } else if (err.message === 'auth/weak-password') {
        setError('Password should be at least 6 characters long.');
      } else if (err.message === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(err.message || 'An unexpected error occurred during authentication.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    setError(null);
    setIsDomainError(false);
    try {
      const user = await signInWithGoogleCustom();
      onSuccess(user);
    } catch (err: any) {
      console.error("Google Auth Error:", err);
      const code = err.code || err.message || '';
      
      if (code === 'auth/unauthorized-domain' || (typeof code === 'string' && code.toLowerCase().includes('unauthorized-domain'))) {
        setIsDomainError(true);
        setError(`Unauthorized Domain: Firebase blocks authentication requests from unauthorized domains. Please add this domain to the Authorized Domains list in the Firebase Console.`);
      } else if (code === 'auth/operation-not-allowed' || (typeof code === 'string' && code.toLowerCase().includes('operation-not-allowed'))) {
        setError('Google Sign-In is disabled. Please enable Google as a sign-in provider in Firebase Console (Authentication > Sign-in method).');
      } else if (code === 'auth/popup-closed-by-user') {
        setError('The sign-in popup was closed before completion. Please try again.');
      } else if (code === 'auth/popup-blocked') {
        setError('The popup was blocked by your browser. Please allow popups or open the app in a new tab.');
      } else if (typeof code === 'string' && code.includes('iframe')) {
        setError('Iframe Sign-In Blocked: Browsers restrict sign-in popups inside iframes. Please try opening this app in a new tab to sign in with Google.');
      } else {
        setError(`Google Sign-In failed (${code}). Reasons: 1) "${window.location.hostname}" is not in Firebase's "Authorized Domains" list, 2) Google provider is not enabled in Firebase Console, or 3) Third-party cookies/popups are blocked inside this iframe.`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-gradient-to-b from-indigo-50/30 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 px-4 sm:px-6">
      
      {/* Decorative background blur balls */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-indigo-300/10 dark:bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-indigo-200/5 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative z-10"
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          className="group flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer mb-6"
          id="auth-back-btn"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Portfolio</span>
        </button>

        {/* Banner indicating configured status */}
        <div className={`p-3.5 rounded-2xl border mb-6 flex items-start space-x-2.5 text-xs ${
          isFirebaseConfigured
            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-400'
            : 'bg-amber-50 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-900/40 text-amber-800 dark:text-amber-400'
        }`}>
          <HelpCircle size={15} className="shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">
              {isFirebaseConfigured ? 'Production Connected' : 'Local Preview & Mock Auth'}
            </p>
            <p className="opacity-90 leading-normal">
              {isFirebaseConfigured 
                ? 'Hooked into your custom live Firebase backend. Enjoy safe live sessions.' 
                : 'Pasting your keys is NOT required for evaluating this build! Use demo account "jayashwin108@gmail.com" with password "password123" or register any mock details.'}
            </p>
          </div>
        </div>

        {/* Header Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl mb-6" id="auth-tabs">
          <button
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`flex-1 text-center py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            id="tab-login"
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`flex-1 text-center py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
            }`}
            id="tab-signup"
          >
            Create Account
          </button>
        </div>

        {/* Header Content */}
        <div className="text-center mb-6 space-y-1">
          <h2 className="text-xl sm:text-2xl font-sans font-extrabold text-slate-950 dark:text-white">
            {mode === 'login' ? 'Welcome Back' : 'Get Started'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans">
            {mode === 'login' ? 'Sign in to access your protected dashboard' : 'Register a profile to experience secure user flows'}
          </p>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3.5 bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 rounded-2xl text-red-800 dark:text-red-400 text-xs sm:text-sm mb-6 space-y-3" id="auth-error">
            <div className="flex items-start space-x-2">
              <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
              <div className="space-y-1">
                <span className="font-sans leading-normal font-semibold block">{error}</span>
                {!isDomainError && (
                  <p className="opacity-80 text-[11px] leading-normal font-sans">
                    Tip: If running inside the preview iframe, click the <strong>"Open in New Tab"</strong> icon in the top-right corner of the AI Studio preview to avoid iframe security constraints.
                  </p>
                )}
              </div>
            </div>
            {isDomainError && (
              <div className="pt-2.5 flex items-center justify-between border-t border-red-200/50 dark:border-red-900/20 gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase font-mono text-slate-400 dark:text-slate-500 font-bold mb-0.5">Domain to Authorize</p>
                  <p className="font-mono text-xs text-slate-800 dark:text-slate-200 truncate bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-lg select-all">
                    {window.location.hostname}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.hostname);
                    setCopiedDomain(true);
                    setTimeout(() => setCopiedDomain(false), 2000);
                  }}
                  className="flex items-center space-x-1 px-3 py-2 bg-red-100 hover:bg-red-200/80 dark:bg-red-900/40 dark:hover:bg-red-900/60 rounded-xl text-xs font-bold text-red-900 dark:text-red-300 transition-all cursor-pointer shadow-sm shrink-0"
                >
                  {copiedDomain ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedDomain ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleEmailAuth} className="space-y-4" id="auth-form">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-xs font-sans font-bold text-slate-700 dark:text-slate-300">
                Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User size={15} />
                </div>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                  id="auth-name"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-sans font-bold text-slate-700 dark:text-slate-300">
              Email Address *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail size={15} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                id="auth-email"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-sans font-bold text-slate-700 dark:text-slate-300">
              Password *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock size={15} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your secret password"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                id="auth-password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center space-x-2 w-full px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm disabled:opacity-50 active:scale-95 transition-all cursor-pointer"
            id="auth-submit-btn"
          >
            <LogIn size={15} />
            <span>{isLoading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Sign Up'}</span>
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <div className="relative flex justify-center text-[11px] font-mono uppercase">
            <span className="bg-white dark:bg-slate-950 px-3 text-slate-400">
              Or Connect Instantly
            </span>
          </div>
        </div>

        {/* Google Sign-In */}
        <button
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="flex items-center justify-center space-x-2.5 w-full px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-white rounded-xl font-bold transition-all disabled:opacity-50 active:scale-95 cursor-pointer"
          id="google-signin-btn"
        >
          {/* Custom vector representation of Google "G" */}
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" width="24" height="24">
            <g transform="matrix(1, 0, 0, 1, 0, 0)">
              <path d="M21.35,11.1H12v2.7h5.38c-0.24,1.28 -0.96,2.37 -2.04,3.1l3.15,2.44c1.84,-1.7 2.91,-4.21 2.91,-7.15c0,-0.74 -0.07,-1.46 -0.2,-2.1c0,0 0,0 0,0Z" fill="#4285F4" />
              <path d="M12,20.6c2.43,0 4.47,-0.8 5.96,-2.18l-3.15,-2.44c-0.83,0.56 -1.89,0.89 -2.81,0.89c-2.17,0 -4.01,-1.47 -4.66,-3.45L4.1,15.82c1.49,2.97 4.56,4.78 7.9,4.78Z" fill="#34A853" />
              <path d="M7.34,13.42c-0.16,-0.49 -0.26,-1.01 -0.26,-1.55c0,-0.54 0.1,-1.06 0.26,-1.55L4.1,7.88c-0.54,1.08 -0.85,2.3 -0.85,3.59c0,1.29 0.31,2.51 0.85,3.59l3.24,-2.49c0,0 0,0 0,0Z" fill="#FBBC05" />
              <path d="M12,6.58c1.32,0 2.51,0.45 3.44,1.35l2.58,-2.58C16.46,3.84 14.42,3.3 12,3.3c-3.34,0 -6.41,1.81 -7.9,4.78l3.24,2.49c0.65,-1.98 2.49,-3.45 4.66,-3.45Z" fill="#EA4335" />
            </g>
          </svg>
          <span>Continue with Google</span>
        </button>

      </motion.div>
    </div>
  );
}
