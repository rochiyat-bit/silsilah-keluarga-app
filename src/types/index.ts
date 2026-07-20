/**
 * Core type definitions for the application
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  familyId?: string;
  emailVerified: boolean;
  provider?: 'credentials' | 'google';
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Family {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  settings?: FamilySettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface FamilySettings {
  allowPublicView: boolean;
  defaultTreeLayout: 'horizontal' | 'vertical';
  theme: 'light' | 'dark';
}

export interface Member {
  id: string;
  familyId: string;
  firstName: string;
  lastName?: string;
  nickname?: string;
  gender: 'male' | 'female';
  birthDate?: string;
  birthPlace?: string;
  deathDate?: string;
  deathPlace?: string;
  isAlive: boolean;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
  occupation?: string;
  education?: string;
  bio?: string;
  photoUrl?: string;
  email?: string;
  phone?: string;
  address?: string;
  isAdopted: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Relationship {
  id: string;
  memberId: string;
  relatedMemberId: string;
  relationType: 'parent' | 'spouse' | 'child';
  marriageDate?: string;
  divorceDate?: string;
  isActive: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Photo {
  id: string;
  memberId: string;
  url: string;
  caption?: string;
  isPrimary: boolean;
  uploadedBy: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: string;
  memberId: string;
  type: 'birth_certificate' | 'marriage_certificate' | 'death_certificate' | 'other';
  url: string;
  description?: string;
  uploadedBy: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLog {
  id: string;
  userId: string;
  familyId: string;
  action: string;
  entityType: 'member' | 'relationship' | 'photo' | 'document' | 'family' | 'user';
  entityId?: string;
  description: string;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface Invitation {
  id: string;
  familyId: string;
  email: string;
  token: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  invitedBy: string;
  expiresAt: Date;
  acceptedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Extended types with relations
export interface MemberWithRelations extends Member {
  parents?: Member[];
  children?: Member[];
  spouses?: Member[];
  photos?: Photo[];
  documents?: Document[];
}

export interface FamilyWithMembers extends Family {
  members?: Member[];
  users?: User[];
}

// Pagination types
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  message?: string;
  meta?: PaginationMeta;
}

// Tree node type for visualization
export interface TreeNode {
  id: string;
  type: 'member' | 'spouse-group';
  data: {
    member?: Member;
    members?: Member[]; // For spouse groups
    label: string;
  };
  position: { x: number; y: number };
  style?: Record<string, any>;
}

export interface TreeEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
  style?: Record<string, any>;
}
