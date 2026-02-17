
export type UserRole = 'SUPER_ADMIN' | 'PROJECT_ADMIN' | 'PROJECT_USER';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  mustChangePasswordOnFirstLogin: boolean;
  avatarUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  consultantName: string;
  contractorName: string;
  designConsultantName: string;
  value: string;
  builtUpArea: string;
  buildingType: string;
  projectType: string;
  images: string[];
  status: 'active' | 'archived';
}

export interface Folder {
  id: string;
  projectId: string;
  parentId: string | null;
  name: string;
  type: 'DRAWINGS' | 'CHECKLISTS';
}

export interface ProjectFile {
  id: string;
  folderId: string;
  name: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  type: string;
  url: string;
  version: number;
}
