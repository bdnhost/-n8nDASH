import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { FilterBar } from './components/FilterBar';
import { AutomationCard } from './components/AutomationCard';
import { LogsModal } from './components/LogsModal';
import { Automation, DashboardStats, ViewMode, LogEntry } from './types';
import { INITIAL_AUTOMATIONS, CATEGORIES } from './constants';
import { Plus, CheckCircle, AlertOctagon } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [automations, setAutomations] = useState<Automation[]>(INITIAL_AUTOMATIONS);
  const [viewMode, setViewMode] = useState<ViewMode>('list'); // Default to list for better admin view
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  
  // Logs Modal State
  const [isLogsOpen, setIsLogsOpen] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  
  // Toast Notification State
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  // Computed Stats
  const stats: DashboardStats = useMemo(() => {
    return {
      total: automations.length,
      active: automations.filter(a => a.status === 'active').length,
      inactive: automations.filter(a => a.status === 'inactive').length,
      errors: automations.reduce((acc, curr) => acc + curr.errorCount, 0),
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

  const handleToggleAutomation = (id: string, newState: boolean) => {
    setAutomations(prev => prev.map(auto => 
      auto.id === id 
        ? { ...auto, status: newState ? 'active' : 'inactive' } 
        : auto
    ));
    showNotification(
      newState ? 'האוטומציה הופעלה בהצלחה' : 'האוטומציה הושבתה',
      'success'
    );
  };

  const handleRunAutomation = async (id: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Random success/failure for simulation
    const isSuccess = Math.random() > 0.2;
    const now = new Date();
    const timeString = now.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

    setAutomations(prev => prev.map(auto => {
      if (auto.id !== id) return auto;
      
      return {
        ...auto,
        lastRun: `היום, ${timeString}`,
        executionCount: auto.executionCount + 1,
        lastExecutionStatus: isSuccess ? 'success' : 'error',
        errorCount: isSuccess ? auto.errorCount : auto.errorCount + 1
      };
    }));

    if (isSuccess) {
      showNotification('הריצה הסתיימה בהצלחה', 'success');
    } else {
      showNotification('אירעה שגיאה במהלך הריצה', 'error');
    }
  };

  const handleViewLogs = (id: string) => {
    const auto = automations.find(a => a.id === id);
    if (!auto) return;

    // Generate mock logs
    const mockLogs: LogEntry[] = Array.from({ length: 8 }).map((_, i) => {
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

    setLogs(mockLogs);
    setSelectedAutomation(auto);
    setIsLogsOpen(true);
  };

  return (
    <div className="min-h-screen pb-12 px-4 md:px-8 max-w-7xl mx-auto font-sans relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 start-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border animate-in slide-in-from-bottom-5 fade-in duration-300 ${
          notification.type === 'success' 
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

      <Header viewMode={viewMode} setViewMode={setViewMode} />
      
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
             <button className="hidden md:flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-900/50 hover:shadow-primary-600/20 transform hover:-translate-y-0.5">
                <Plus size={18} />
                <span>אוטומציה חדשה</span>
             </button>
          </div>

          <FilterBar 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            showActiveOnly={showActiveOnly}
            setShowActiveOnly={setShowActiveOnly}
          />

          {/* Automations Grid/List */}
          {filteredAutomations.length > 0 ? (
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
                  />
                ))}
              </div>
            </>
          ) : (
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
      <button className="md:hidden fixed bottom-6 end-6 bg-primary-600 hover:bg-primary-500 text-white p-4 rounded-full shadow-xl shadow-primary-900/50 z-40 active:scale-95 transition-transform">
        <Plus size={24} />
      </button>

    </div>
  );
};

export default App;