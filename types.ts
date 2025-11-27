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
  // Real n8n fields
  n8nWorkflowId?: string;
  n8nActive?: boolean;
  versionId?: string;
  ownedBy?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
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

// Real n8n API types
export interface N8nWorkflow {
  id: string;
  name: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  versionId: string;
  ownedBy?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

export interface N8nWorkflowExecution {
  id: string;
  finished: boolean;
  mode: string;
  retryOf: string | null;
  retrySuccessId: string | null;
  startedAt: string;
  stoppedAt: string | null;
  workflowId: string;
  waitTill: string | null;
  status: 'success' | 'error' | 'running' | 'waiting';
}