// Core business data types for Andy's Business Management System

// User and Authentication
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
}

export type UserRole = 'admin' | 'manager' | 'team_member' | 'accountant';

// Daily Feed
export interface DailyFeedEntry {
  id: string;
  date: Date;
  agency: string;
  projectName: string;
  amount: number;
  paymentType: 'cash' | 'credit';
  balance: number;
  expenditure: number;
  takeHome: number;
  notes?: string;
  projectId?: string;
  createdBy: string;
  createdAt: Date;
}

// Project Management
export interface Project {
  id: string;
  name: string;
  clientId: string;
  status: ProjectStatus;
  startDate: Date;
  expectedEndDate?: Date;
  actualEndDate?: Date;
  totalAmount: number;
  paidAmount: number;
  creditAmount: number;
  description?: string;
  teamMembers: string[]; // User IDs
  equipment: string[]; // Equipment IDs
  dailyFeedEntries: string[]; // Daily feed entry IDs
  deliverables: Deliverable[];
  files: ProjectFile[];
  createdAt: Date;
  updatedAt: Date;
}

export type ProjectStatus = 'planning' | 'in_progress' | 'post_production' | 'review' | 'completed' | 'cancelled';

export interface Deliverable {
  id: string;
  type: DeliverableType;
  title: string;
  description?: string;
  status: DeliverableStatus;
  assignedTo?: string; // User ID
  dueDate?: Date;
  completedDate?: Date;
  fileUrl?: string;
  notes?: string;
}

export type DeliverableType = 'short_video' | 'full_video' | 'photos' | 'raw_footage' | 'other';
export type DeliverableStatus = 'not_started' | 'in_progress' | 'review' | 'completed' | 'delivered';

export interface ProjectFile {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedBy: string;
  uploadedAt: Date;
}

// Execution Statement
export interface ExecutionStatement {
  id: string;
  projectId: string;
  labour: number;
  shooters: number;
  sound: number;
  equipmentHire: number;
  transport: number;
  fuel: number;
  editing: number;
  other: number;
  totalExpenditure: number;
  staffPayouts: StaffPayout[];
  createdAt: Date;
  updatedAt: Date;
}

export interface StaffPayout {
  id: string;
  staffId: string;
  category: 'labour' | 'shooting' | 'sound' | 'editing' | 'other';
  amount: number;
  notes?: string;
}

// Client Management (CRM)
export interface Client {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  address?: Address;
  projects: string[]; // Project IDs
  totalRevenue: number;
  creditOwed: number;
  lifetimeValue: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Staff Management
export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  skills: string[];
  hourlyRate: number;
  totalEarnings: number;
  projects: string[]; // Project IDs
  availability: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type StaffRole = 'shooter' | 'editor' | 'sound_engineer' | 'labour' | 'coordinator';

// Equipment Management
export interface Equipment {
  id: string;
  name: string;
  type: EquipmentType;
  model: string;
  serialNumber?: string;
  status: EquipmentStatus;
  condition: EquipmentCondition;
  purchaseDate?: Date;
  purchasePrice?: number;
  currentValue?: number;
  maintenanceHistory: MaintenanceRecord[];
  bookings: EquipmentBooking[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type EquipmentType = 'camera' | 'gimbal' | 'light' | 'microphone' | 'tripod' | 'lens' | 'drone' | 'other';
export type EquipmentStatus = 'available' | 'booked' | 'in_use' | 'maintenance' | 'retired';
export type EquipmentCondition = 'excellent' | 'good' | 'fair' | 'poor';

export interface MaintenanceRecord {
  id: string;
  date: Date;
  type: 'routine' | 'repair' | 'upgrade';
  description: string;
  cost: number;
  performedBy: string;
}

export interface EquipmentBooking {
  id: string;
  projectId: string;
  startDate: Date;
  endDate: Date;
  bookedBy: string;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
}

// Financial Management
export interface FinancialRecord {
  id: string;
  date: Date;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string;
  projectId?: string;
  clientId?: string;
  paymentMethod?: string;
  reference?: string;
  createdBy: string;
  createdAt: Date;
}

export interface FinancialSummary {
  period: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date;
  endDate: Date;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  outstandingCredit: number;
}

// Reports and Analytics
export interface ReportData {
  period: string;
  revenue: number;
  expenses: number;
  profit: number;
  projectsCompleted: number;
  clientsServed: number;
  staffPayouts: number;
  equipmentUtilization: number;
}

// Daily Feed Activity
export interface DailyFeedActivity {
  id: string;
  type: 'task_update' | 'project_milestone' | 'equipment_update' | 'team_note' | 'client_interaction' | 'general';
  title: string;
  description: string;
  timestamp: Date;
  author: string;
  projectId?: string;
  priority?: 'low' | 'medium' | 'high';
  status?: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
}

// System Settings
export interface SystemSettings {
  companyName: string;
  companyLogo?: string;
  currency: string;
  dateFormat: string;
  timezone: string;
  defaultProjectDuration: number; // in days
  autoBackup: boolean;
  emailNotifications: boolean;
  financialCategories: string[];
  projectTypes: string[];
}