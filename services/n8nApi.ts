// n8n API service for communicating with the n8n instance
// Uses environment variables for production deployment
const N8N_BASE_URL = import.meta.env.VITE_N8N_BASE_URL || ''; // Use environment variable or empty for proxy
const API_KEY = import.meta.env.VITE_N8N_API_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkZTU0NjJkMi0xOGZlLTQyNjEtYjRhNS1hN2JmOGM2MzRmYTQiLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzY0MjcyNDAyfQ.JXTzs8LAO_golbabN5UFti7mAt5M8V6DbR6hXk59IOg';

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

export interface N8nExecutionData {
    data: {
        resultData: {
            runData: {
                [nodeName: string]: Array<{
                    startTime: number;
                    executionTime: number;
                    data?: {
                        main: Array<Array<{
                            json: any;
                        }>>;
                    };
                    error?: {
                        message: string;
                        stack: string;
                    };
                }>;
            };
        };
    };
}

class N8nApiService {
    private headers = {
        'X-N8N-API-KEY': API_KEY,
        'Content-Type': 'application/json',
    };

    async getWorkflows(): Promise<N8nWorkflow[]> {
        try {
            const response = await fetch(`${N8N_BASE_URL}/api/v1/workflows`, {
                headers: this.headers,
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch workflows: ${response.statusText}`);
            }

            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error('Error fetching workflows from n8n:', error);
            throw error;
        }
    }

    async getWorkflowExecutions(workflowId: string, limit: number = 10): Promise<N8nWorkflowExecution[]> {
        try {
            const response = await fetch(
                `${N8N_BASE_URL}/api/v1/executions?workflowId=${workflowId}&limit=${limit}`,
                {
                    headers: this.headers,
                }
            );

            if (!response.ok) {
                throw new Error(`Failed to fetch executions: ${response.statusText}`);
            }

            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error('Error fetching workflow executions:', error);
            throw error;
        }
    }

    async executeWorkflow(workflowId: string): Promise<{ executionId: string }> {
        try {
            const response = await fetch(`${N8N_BASE_URL}/api/v1/workflows/${workflowId}/run`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({}),
            });

            if (!response.ok) {
                // If /run endpoint doesn't work, try the webhook URL directly
                if (response.status === 404) {
                    // Try to trigger via webhook - use environment variable for base URL or fallback to localhost
                    const webhookBaseUrl = N8N_BASE_URL || 'http://localhost:5678';
                    const webhookResponse = await fetch(`${webhookBaseUrl}/webhook/${workflowId}`, {
                        method: 'POST',
                        headers: this.headers,
                    });

                    if (!webhookResponse.ok) {
                        throw new Error(`Failed to execute workflow via webhook: ${webhookResponse.statusText}`);
                    }

                    return { executionId: `webhook-${Date.now()}` };
                }
                throw new Error(`Failed to execute workflow: ${response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error executing workflow:', error);
            throw error;
        }
    }

    async activateWorkflow(workflowId: string, active: boolean): Promise<void> {
        try {
            const response = await fetch(`${N8N_BASE_URL}/api/v1/workflows/${workflowId}`, {
                method: 'PATCH',
                headers: this.headers,
                body: JSON.stringify({ active }),
            });

            if (!response.ok) {
                throw new Error(`Failed to update workflow status: ${response.statusText}`);
            }
        } catch (error) {
            console.error('Error updating workflow status:', error);
            throw error;
        }
    }

    async getExecutionData(executionId: string): Promise<N8nExecutionData> {
        try {
            const response = await fetch(`${N8N_BASE_URL}/api/v1/executions/${executionId}`, {
                headers: this.headers,
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch execution data: ${response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching execution data:', error);
            throw error;
        }
    }

    // Helper method to get workflow statistics
    async getWorkflowStats(workflowId: string) {
        try {
            const executions = await this.getWorkflowExecutions(workflowId, 50);

            const totalExecutions = executions.length;
            const successfulExecutions = executions.filter(e => e.status === 'success').length;
            const failedExecutions = executions.filter(e => e.status === 'error').length;
            const lastExecution = executions[0] || null;

            return {
                totalExecutions,
                successfulExecutions,
                failedExecutions,
                lastExecution,
                successRate: totalExecutions > 0 ? (successfulExecutions / totalExecutions) * 100 : 0,
            };
        } catch (error) {
            console.error('Error calculating workflow stats:', error);
            return {
                totalExecutions: 0,
                successfulExecutions: 0,
                failedExecutions: 0,
                lastExecution: null,
                successRate: 0,
            };
        }
    }
}

export const n8nApiService = new N8nApiService();