/// <reference types="vite/client" />

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  updateProfile,
  onAuthStateChanged,
  Auth
} from 'firebase/auth';
import { AuthUser } from './types';

// Retrieve environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if Firebase is fully configured
export const isFirebaseConfigured = !!(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);

let app;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    googleProvider = new GoogleAuthProvider();
  } catch (error) {
    console.error("Failed to initialize real Firebase:", error);
  }
} else {
  console.log("Firebase is not fully configured. Running in Mock Auth mode for local preview.");
}

// ----------------------------------------------------
// Mock Auth Database & Helpers (stored in localStorage)
// ----------------------------------------------------
const MOCK_USERS_KEY = 'portfolio_mock_users';
const CURRENT_MOCK_USER_KEY = 'portfolio_current_mock_user';

interface MockUserStore {
  [email: string]: {
    uid: string;
    email: string;
    password?: string;
    displayName: string;
    photoURL: string | null;
  };
}

const getMockUsers = (): MockUserStore => {
  const users = localStorage.getItem(MOCK_USERS_KEY);
  if (!users) {
    // Seed some default users for easier evaluation
    const defaultStore: MockUserStore = {
      'jayashwin108@gmail.com': {
        uid: 'mock-uid-jayashwin',
        email: 'jayashwin108@gmail.com',
        password: 'password123',
        displayName: 'Jayashwin Dal',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
      }
    };
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(defaultStore));
    return defaultStore;
  }
  return JSON.parse(users);
};

const saveMockUser = (email: string, userData: any) => {
  const users = getMockUsers();
  users[email.toLowerCase()] = userData;
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
};

// ----------------------------------------------------
// Custom Authentication Wrappers
// ----------------------------------------------------

export const signUpWithEmailAndPasswordCustom = async (
  email: string,
  password: string,
  displayName: string
): Promise<AuthUser> => {
  if (isFirebaseConfigured && auth) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: userCredential.user.displayName,
      photoURL: userCredential.user.photoURL,
    };
  } else {
    // Mock Signup
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getMockUsers();
        if (users[email.toLowerCase()]) {
          reject(new Error('auth/email-already-in-use'));
          return;
        }

        const newUser = {
          uid: 'mock-uid-' + Math.random().toString(36).substring(2, 9),
          email: email.toLowerCase(),
          password,
          displayName,
          photoURL: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(displayName)}`,
        };

        saveMockUser(email, newUser);
        const authUser: AuthUser = {
          uid: newUser.uid,
          email: newUser.email,
          displayName: newUser.displayName,
          photoURL: newUser.photoURL,
          isMock: true,
        };
        localStorage.setItem(CURRENT_MOCK_USER_KEY, JSON.stringify(authUser));
        // Dispatch custom auth event to notify listeners
        window.dispatchEvent(new Event('mock-auth-changed'));
        resolve(authUser);
      }, 800);
    });
  }
};

export const signInWithEmailAndPasswordCustom = async (
  email: string,
  password: string
): Promise<AuthUser> => {
  if (isFirebaseConfigured && auth) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: userCredential.user.displayName,
      photoURL: userCredential.user.photoURL,
    };
  } else {
    // Mock Sign-In
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getMockUsers();
        const user = users[email.toLowerCase()];
        if (!user || user.password !== password) {
          reject(new Error('auth/invalid-credential'));
          return;
        }

        const authUser: AuthUser = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          isMock: true,
        };
        localStorage.setItem(CURRENT_MOCK_USER_KEY, JSON.stringify(authUser));
        window.dispatchEvent(new Event('mock-auth-changed'));
        resolve(authUser);
      }, 800);
    });
  }
};

export const signInWithGoogleCustom = async (): Promise<AuthUser> => {
  if (isFirebaseConfigured && auth && googleProvider) {
    const userCredential = await signInWithPopup(auth, googleProvider);
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: userCredential.user.displayName,
      photoURL: userCredential.user.photoURL,
    };
  } else {
    // Mock Google Sign-In
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockGoogleUser = {
          uid: 'mock-google-uid-123',
          email: 'jayashwin108@gmail.com',
          displayName: 'Jayashwin Dal',
          photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        };
        saveMockUser(mockGoogleUser.email, mockGoogleUser);
        const authUser: AuthUser = {
          ...mockGoogleUser,
          isMock: true,
        };
        localStorage.setItem(CURRENT_MOCK_USER_KEY, JSON.stringify(authUser));
        window.dispatchEvent(new Event('mock-auth-changed'));
        resolve(authUser);
      }, 800);
    });
  }
};

export const signOutCustom = async (): Promise<void> => {
  if (isFirebaseConfigured && auth) {
    await signOut(auth);
  } else {
    // Mock Sign-Out
    localStorage.removeItem(CURRENT_MOCK_USER_KEY);
    window.dispatchEvent(new Event('mock-auth-changed'));
  }
};

export const onAuthStateChangedCustom = (
  callback: (user: AuthUser | null) => void
): (() => void) => {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        callback({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        });
      } else {
        callback(null);
      }
    });
  } else {
    // Mock Auth Listener
    const handleMockChange = () => {
      const userStr = localStorage.getItem(CURRENT_MOCK_USER_KEY);
      if (userStr) {
        callback(JSON.parse(userStr));
      } else {
        callback(null);
      }
    };

    // Immediate callback for initial state
    handleMockChange();

    window.addEventListener('mock-auth-changed', handleMockChange);
    return () => {
      window.removeEventListener('mock-auth-changed', handleMockChange);
    };
  }
};

export { firebaseConfig };
export default auth;
