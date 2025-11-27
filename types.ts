export type AutomationStatus = 'active' | 'inactive';
export type ExecutionStatus = 'success' | 'warning' | 'error';

export interface Automation {
  id: string;
  name: string;
  category: string;
  status: AutomationStatus;
  lastRun: string; // ISO date string or relative time
  executionCount: number;
  errorCount: number;
  lastExecutionStatus: ExecutionStatus;
  webhookUrl?: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  status: ExecutionStatus;
  duration: string;
  message: string;
}

export interface DashboardStats {
  total: number;
  active: number;
  inactive: number;
  errors: number;
  totalExecutions: number;
}

export type ViewMode = 'grid' | 'list';