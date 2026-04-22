
export enum UserRole {
  CHILD = 'CHILD',
  PARENT = 'PARENT',
  TUTOR = 'TUTOR',
  ADMIN = 'ADMIN'
}

export enum Tier {
  TIER1 = 'TIER1', // Ages 4-6
  TIER2 = 'TIER2', // Ages 7-9
  TIER3 = 'TIER3'  // Ages 10-13
}

export interface FamilyMember {
  name: string;
  relation: 'Parent' | 'Sibling' | 'Guardian';
  avatar?: string;
}

export interface LearningGroup {
  id: string;
  name: string;
  subject: string;
  tutorName: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  tier: Tier;
  stars: number;
  coins: number;
  avatar: string;
  streak: number;
  pin?: string;
  screenTimeLimit?: number; // minutes
  // New extended fields
  parents: string[]; // Names/Emails
  family: FamilyMember[];
  tutor: {
    name: string;
    avatar: string;
    specialty: string;
  };
  groups: LearningGroup[];
  skills: {
    math: number;
    language: number;
    art: number;
    bible: number;
    music: number;
    lifeSkills: number;
  };
}

export type ModuleType = 'HOME' | 'MATH' | 'LANGUAGE' | 'ART' | 'BIBLE' | 'MUSIC' | 'REWARDS' | 'LIVE_SESSION' | 'PROFILE' | 'BADGES' | 'TASKS' | 'LIFE_SKILLS' | 'STATS';

export interface Task {
  id: string;
  title: string;
  points: number;
  category: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  icon: string;
}
