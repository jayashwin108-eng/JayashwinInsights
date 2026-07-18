/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ActiveView = 'home' | 'login' | 'signup' | 'dashboard';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isMock?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: 'analytics' | 'marketing' | 'finance';
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  major: string;
  gpa: string;
  date: string;
  location: string;
  coursework: string[];
}

export interface SkillItem {
  name: string;
  category: 'technical' | 'soft';
  icon: string;
}
