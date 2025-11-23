// Role definitions - each role has different task categories
export interface Role {
  id: string;
  name: string;
  description: string;
  color: string;
  taskCategories: TaskCategory[];
}

// Task categories group related tasks
export interface TaskCategory {
  id: string;
  name: string;
  type: 'department' | 'internal_project' | 'support' | 'other';
  tasks: Task[];
}

// Individual tasks within a category
export interface Task {
  id: string;
  name: string;
  description: string;
  weeklyPlanHours: number[]; // Hours planned per week (4-5 weeks per month)
}

// Time entry for a specific day
export interface TimeEntry {
  id: string;
  roleId: string;
  taskId: string;
  date: string; // YYYY-MM-DD format
  hours: number; // Minimum 0.5h intervals
}

// Secondary deliverables
export interface LearningActivity {
  id: string;
  roleId: string;
  sessionName: string;
  description: string;
  time: number;
  valueToRole: string;
  integration: string;
  month: string;
}

export interface Resource {
  id: string;
  roleId: string;
  name: string;
  description: string;
  time: number;
  valueToProjects: string;
  sharing: string;
  month: string;
}

export interface ExternalEvent {
  id: string;
  roleId: string;
  eventName: string;
  organizer: string;
  venue: string;
  dateTime: string;
  timeSpent: number;
  role: string;
  valueToOrg: string;
  followUp: string;
  outcome: string;
  month: string;
}

export interface BusinessContact {
  id: string;
  roleId: string;
  businessName: string;
  location: string;
  contactPerson: string;
  contactRole: string;
  contactNo: string;
  businessLevel: string;
  industry: string;
  notes: string;
  month: string;
}

export interface Stakeholder {
  id: string;
  roleId: string;
  fullName: string;
  organization: string;
  engagementRole: string;
  contactNo: string;
  expertise: string;
  commitment: string;
  notes: string;
  month: string;
}

export interface AlumniEngagement {
  id: string;
  roleId: string;
  businessName: string;
  contactPerson: string;
  priorInvolvement: string;
  dataCollected: boolean;
  storyCollected: boolean;
  assistanceProvided: string;
  ecosystemInfo: string;
  month: string;
}

// Performance metrics
export interface PerformanceMetric {
  id: string;
  roleId: string;
  metricName: string;
  evaluation: string;
  month: string;
}

export interface PerformanceNotes {
  roleId: string;
  notes: string;
  month: string;
}

// Non-work time entries
export type NonWorkType =
  | 'learning_development'
  | 'planning_preparation'
  | 'documentation_recording'
  | 'team_days'
  | 'public_holiday'
  | 'annual_leave'
  | 'sick_leave';

export interface NonWorkEntry {
  id: string;
  roleId: string;
  type: NonWorkType;
  date: string;
  hours: number;
}

// Monthly data container
export interface MonthlyData {
  month: string; // YYYY-MM format
  roleId: string;
  timeEntries: TimeEntry[];
  nonWorkEntries: NonWorkEntry[];
  learningActivities: LearningActivity[];
  resources: Resource[];
  externalEvents: ExternalEvent[];
  businessContacts: BusinessContact[];
  stakeholders: Stakeholder[];
  alumniEngagements: AlumniEngagement[];
  performanceMetrics: PerformanceMetric[];
  performanceNotes: PerformanceNotes | null;
}

// App state
export interface AppState {
  roles: Role[];
  activeRoleId: string | null;
  activeMonth: string; // YYYY-MM format
  monthlyData: MonthlyData[];
}
