import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { FilterBar } from './components/FilterBar';
import { AutomationCard } from './components/AutomationCard';
import { LogsModal } from './components/LogsModal';
import { NewAutomationModal } from './components/NewAutomationModal';
import { AutomationDetailsModal } from './components/AutomationDetailsModal';
import { EditAutomationModal } from './components/EditAutomationModal';
import { SettingsPage } from './components/SettingsPage';
import { Automation, DashboardStats, ViewMode, LogEntry, N8nWorkflow, N8nWorkflowExecution } from './types';
import { CATEGORIES } from './constants';
import { n8nApiService } from './services/n8nApi';
import { Plus, CheckCircle, AlertOctagon } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('list'); // Default to list for better admin view
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0] || 'כל הקטגוריות');
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Logs Modal State
  const [isLogsOpen, setIsLogsOpen] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // New Automation Modal State
  const [isNewAutomationOpen, setIsNewAutomationOpen] = useState(false);

  // Automation Details Modal State
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedAutomationForDetails, setSelectedAutomationForDetails] = useState<Automation | null>(null);

  // Edit Automation Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [automationToEdit, setAutomationToEdit] = useState<Automation | null>(null);

  // Settings Page State
  const [showSettings, setShowSettings] = useState(false);

  // Toast Notification State
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  // Load real n8n workflows on component mount
  useEffect(() => {
    loadN8nWorkflows();
  }, []);

  const loadN8nWorkflows = async () => {
    try {
      setIsLoading(true);
      const n8nWorkflows = await n8nApiService.getWorkflows();

      // Convert n8n workflows to our Automation format
      const realAutomations: Automation[] = await Promise.all(
        n8nWorkflows.map(async (workflow: N8nWorkflow) => {
          const stats = await n8nApiService.getWorkflowStats(workflow.id);

          // Get last execution status
          let lastExecutionStatus: 'success' | 'warning' | 'error' = 'success';
          if (stats.lastExecution) {
            lastExecutionStatus = stats.lastExecution.status === 'error' ? 'error' : 'success';
          }

          // Format last run time
          let lastRun = 'מעולם לא';
          if (stats.lastExecution) {
            const lastRunDate = new Date(stats.lastExecution.startedAt);
            const now = new Date();
            const diffMs = now.getTime() - lastRunDate.getTime();
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMins / 60);
            const diffDays = Math.floor(diffHours / 24);

            if (diffMins < 60) {
              lastRun = `לפני ${diffMins} דקות`;
            } else if (diffHours < 24) {
              lastRun = `לפני ${diffHours} שעות`;
            } else {
              lastRun = `לפני ${diffDays} ימים`;
            }
          }

          // Ensure all values are properly formatted strings
          const tags = workflow.tags || [];
          const category = Array.isArray(tags) && tags.length > 0
            ? (typeof tags[0] === 'string' ? tags[0] : 'כללי')
            : 'כללי';

          return {
            id: workflow.id,
            name: String(workflow.name || 'אוטומציה ללא שם'),
            category,
            status: workflow.active ? 'active' : 'inactive',
            lastRun,
            executionCount: stats.totalExecutions,
            errorCount: stats.failedExecutions,
            lastExecutionStatus,
            webhookUrl: `http://localhost:5678/webhook/${workflow.id}`,
            n8nWorkflowId: workflow.id,
            n8nActive: workflow.active,
            versionId: String(workflow.versionId || ''),
            ownedBy: workflow.ownedBy
          };
        })
      );

      // Set only real n8n workflows
      setAutomations(realAutomations);
    } catch (error) {
      console.error('Failed to load n8n workflows:', error);
      showNotification('שגיאה בטעינת אוטומציות מ-n8n', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Computed Stats
  const stats: DashboardStats = useMemo(() => {
    // Calculate total errors from actual execution history
    const totalErrors = automations.reduce((acc, automation) => {
      // For real n8n workflows, we need to get actual error count from executions
      // For now, we'll use the errorCount from the automation object
      return acc + automation.errorCount;
    }, 0);

    return {
      total: automations.length,
      active: automations.filter(a => a.status === 'active').length,
      inactive: automations.filter(a => a.status === 'inactive').length,
      errors: totalErrors,
      totalExecutions: automations.reduce((acc, curr) => acc + curr.executionCount, 0),
    };
  }, [automations]);

  // Filtering Logic
  const filteredAutomations = useMemo(() => {
    return automations.filter(auto => {
      const matchesSearch = auto.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === CATEGORIES[0] || auto.category === selectedCategory;
      const matchesStatus = !showActiveOnly || auto.status === 'active';
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [automations, searchTerm, selectedCategory, showActiveOnly]);

  // --- Handlers ---

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleToggleAutomation = async (id: string, newState: boolean) => {
    try {
      // Find the automation to check if it's a real n8n workflow
      const automation = automations.find(a => a.id === id);

      if (automation?.n8nWorkflowId) {
        // Real n8n workflow - update via API
        await n8nApiService.activateWorkflow(automation.n8nWorkflowId, newState);
      }

      // Update local state
      setAutomations(prev => prev.map(auto =>
        auto.id === id
          ? { ...auto, status: newState ? 'active' : 'inactive' }
          : auto
      ));

      showNotification(
        newState ? 'האוטומציה הופעלה בהצלחה' : 'האוטומציה הושבתה',
        'success'
      );
    } catch (error) {
      console.error('Failed to toggle automation:', error);
      showNotification('שגיאה בשינוי סטטוס האוטומציה', 'error');
    }
  };

  const handleRunAutomation = async (id: string) => {
    try {
      // Find the automation to check if it's a real n8n workflow
      const automation = automations.find(a => a.id === id);

      if (automation?.n8nWorkflowId) {
        // Real n8n workflow - execute via API
        await n8nApiService.executeWorkflow(automation.n8nWorkflowId);

        // Reload workflows to get updated stats
        setTimeout(() => {
          loadN8nWorkflows();
        }, 2000);
      }

      // Update local state for immediate feedback
      const now = new Date();
      const timeString = now.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

      setAutomations(prev => prev.map(auto => {
        if (auto.id !== id) return auto;

        return {
          ...auto,
          lastRun: `היום, ${timeString}`,
          executionCount: auto.executionCount + 1,
          lastExecutionStatus: 'success'
        };
      }));

      showNotification('הריצה הסתיימה בהצלחה', 'success');
    } catch (error) {
      console.error('Failed to run automation:', error);

      // Update local state for error
      setAutomations(prev => prev.map(auto => {
        if (auto.id !== id) return auto;

        return {
          ...auto,
          errorCount: auto.errorCount + 1,
          lastExecutionStatus: 'error'
        };
      }));

      showNotification('אירעה שגיאה במהלך הריצה', 'error');
    }
  };

  const handleViewLogs = async (id: string) => {
    try {
      const auto = automations.find(a => a.id === id);
      if (!auto) return;

      let mockLogs: LogEntry[] = [];

      if (auto.n8nWorkflowId) {
        // Get real execution logs from n8n
        const executions = await n8nApiService.getWorkflowExecutions(auto.n8nWorkflowId, 10);
        mockLogs = executions.map(exec => ({
          id: exec.id,
          timestamp: new Date(exec.startedAt).toLocaleString('en-US', {
            month: 'numeric',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }),
          status: exec.status === 'error' ? 'error' : 'success',
          duration: exec.stoppedAt ?
            `${new Date(exec.stoppedAt).getTime() - new Date(exec.startedAt).getTime()}ms` :
            'N/A',
          message: exec.status === 'error' ? 'Execution failed' : 'Execution completed successfully'
        }));
      } else {
        // Generate mock logs for demo automations
        mockLogs = Array.from({ length: 8 }).map((_, i) => {
          const date = new Date();
          date.setMinutes(date.getMinutes() - (i * 45)); // Stagger times
          const isError = i === 2 || i === 5;

          return {
            id: `log-${id}-${i}`,
            timestamp: date.toLocaleString('en-US', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }),
            status: isError ? 'error' : 'success',
            duration: `${Math.floor(Math.random() * 500) + 100}ms`,
            message: isError ? 'Connection timeout on HTTP Request node' : 'Execution finished successfully'
          };
        });
      }

      setLogs(mockLogs);
      setSelectedAutomation(auto);
      setIsLogsOpen(true);
    } catch (error) {
      console.error('Failed to load logs:', error);
      showNotification('שגיאה בטעינת הלוגים', 'error');
    }
  };

  const handleCreateAutomation = (automationData: Omit<Automation, 'id'>) => {
    const newAutomation: Automation = {
      ...automationData,
      id: Date.now().toString()
    };

    setAutomations(prev => [newAutomation, ...prev]);
    showNotification('האוטומציה נוצרה בהצלחה', 'success');
  };

  const handleEditAutomation = (id: string) => {
    const automation = automations.find(a => a.id === id);
    if (automation) {
      setAutomationToEdit(automation);
      setIsEditModalOpen(true);
    }
  };

  const handleSaveAutomation = (updatedAutomation: Automation) => {
    setAutomations(prev => prev.map(auto =>
      auto.id === updatedAutomation.id ? updatedAutomation : auto
    ));
    showNotification('האוטומציה עודכנה בהצלחה', 'success');
  };

  const handleDuplicateAutomation = (id: string) => {
    const automation = automations.find(a => a.id === id);
    if (automation) {
      const duplicatedAutomation: Automation = {
        ...automation,
        id: Date.now().toString(),
        name: `${automation.name} (עותק)`,
        executionCount: 0,
        errorCount: 0,
        lastRun: 'מעולם לא',
        lastExecutionStatus: 'success'
      };

      setAutomations(prev => [duplicatedAutomation, ...prev]);
      showNotification('האוטומציה שוכפלה בהצלחה', 'success');
    }
  };

  const handleDeleteAutomation = (id: string) => {
    setAutomations(prev => prev.filter(auto => auto.id !== id));
    showNotification('האוטומציה נמחקה בהצלחה', 'success');
  };

  const handleViewDetails = (id: string) => {
    const automation = automations.find(a => a.id === id);
    if (automation) {
      setSelectedAutomationForDetails(automation);
      setIsDetailsOpen(true);
    }
  };

  if (showSettings) {
    return (
      <div className="min-h-screen pb-12 px-4 md:px-8 max-w-7xl mx-auto font-sans relative">
        <SettingsPage onBack={() => setShowSettings(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12 px-4 md:px-8 max-w-7xl mx-auto font-sans relative">

      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 start-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border animate-in slide-in-from-bottom-5 fade-in duration-300 ${notification.type === 'success'
          ? 'bg-emerald-900/90 border-emerald-500/30 text-emerald-100'
          : 'bg-rose-900/90 border-rose-500/30 text-rose-100'
          }`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertOctagon size={20} />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* Logs Modal */}
      <LogsModal
        isOpen={isLogsOpen}
        onClose={() => setIsLogsOpen(false)}
        automation={selectedAutomation}
        logs={logs}
      />

      {/* New Automation Modal */}
      <NewAutomationModal
        isOpen={isNewAutomationOpen}
        onClose={() => setIsNewAutomationOpen(false)}
        onSave={handleCreateAutomation}
      />

      {/* Edit Automation Modal */}
      <EditAutomationModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setAutomationToEdit(null);
        }}
        automation={automationToEdit}
        onSave={handleSaveAutomation}
      />

      {/* Automation Details Modal */}
      <AutomationDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        automation={selectedAutomationForDetails}
        onRun={handleRunAutomation}
        onToggle={handleToggleAutomation}
        onEdit={(automation) => handleEditAutomation(automation.id)}
        onDelete={handleDeleteAutomation}
        onDuplicate={(automation) => handleDuplicateAutomation(automation.id)}
      />

      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        onSettingsClick={() => setShowSettings(true)}
      />

      <main>
        {/* Statistics Section */}
        <StatsCards stats={stats} />

        {/* Action Bar & Filters */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-200">
              רשימת תהליכים
              <span className="ms-2 text-sm font-normal text-slate-500">({filteredAutomations.length})</span>
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={loadN8nWorkflows}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                title="רענן נתונים"
              >
                <span>רענן</span>
              </button>
              <button
                onClick={() => setIsNewAutomationOpen(true)}
                className="hidden md:flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-900/50 hover:shadow-primary-600/20 transform hover:-translate-y-0.5"
              >
                <Plus size={18} />
                <span>אוטומציה חדשה</span>
              </button>
            </div>
          </div>

          <FilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            showActiveOnly={showActiveOnly}
            setShowActiveOnly={setShowActiveOnly}
          />

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          )}

          {/* Automations Grid/List */}
          {!isLoading && filteredAutomations.length > 0 ? (
            <>
              {/* List Header Row */}
              {viewMode === 'list' && (
                <div className="hidden md:flex items-center justify-between px-6 py-3 mb-2 bg-slate-800/20 rounded-lg border border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="flex-1">שם האוטומציה</div>
                  <div className="flex items-center gap-6">
                    <div className="w-32 text-center border-e border-slate-800/50 pe-6">סטטיסטיקה</div>
                    <div className="w-28 text-center">פעולות</div>
                    <div className="w-auto min-w-[140px] text-end pe-4">סטטוס</div>
                  </div>
                </div>
              )}

              <div className={`
                ${viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                  : 'flex flex-col gap-2'
                }
              `}>
                {filteredAutomations.map(auto => (
                  <AutomationCard
                    key={auto.id}
                    automation={auto}
                    viewMode={viewMode}
                    onToggle={handleToggleAutomation}
                    onRun={handleRunAutomation}
                    onViewLogs={handleViewLogs}
                    onEdit={handleEditAutomation}
                    onDuplicate={handleDuplicateAutomation}
                    onDelete={handleDeleteAutomation}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </>
          ) : !isLoading && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-slate-800/20 rounded-xl border border-dashed border-slate-700">
              <div className="bg-slate-800 p-4 rounded-full mb-4">
                <Plus size={32} className="opacity-20" />
              </div>
              <p className="text-lg font-medium">לא נמצאו אוטומציות</p>
              <p className="text-sm opacity-60">נסה לשנות את סינון החיפוש</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button for Mobile */}
      <button
        onClick={() => setIsNewAutomationOpen(true)}
        className="md:hidden fixed bottom-6 end-6 bg-primary-600 hover:bg-primary-500 text-white p-4 rounded-full shadow-xl shadow-primary-900/50 z-40 active:scale-95 transition-transform"
        title="הוסף אוטומציה חדשה"
      >
        <Plus size={24} />
      </button>

    </div>
  );
};

export default App;