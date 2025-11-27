import React, { useState } from 'react';
import { Automation, ViewMode } from '../types';
import { Play, Settings, Clock, FileText, Loader2 } from 'lucide-react';
import { StatusBadge } from './ui/StatusBadge';
import { Toggle } from './ui/Toggle';
import { DropdownMenu } from './ui/DropdownMenu';

interface AutomationCardProps {
  automation: Automation;
  viewMode: ViewMode;
  onToggle: (id: string, newState: boolean) => void;
  onRun: (id: string) => Promise<void>;
  onViewLogs: (id: string) => void;
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export const AutomationCard: React.FC<AutomationCardProps> = ({
  automation,
  viewMode,
  onToggle,
  onRun,
  onViewLogs,
  onEdit,
  onDuplicate,
  onDelete,
  onViewDetails
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const isGrid = viewMode === 'grid';

  const handleRunClick = async () => {
    if (isRunning) return;
    setIsRunning(true);
    try {
      await onRun(automation.id);
    } finally {
      setIsRunning(false);
    }
  };

  // Dynamic glow based on status
  const statusGlow = automation.status === 'active'
    ? 'shadow-[0_0_15px_-5px_rgba(99,102,241,0.15)]'
    : '';

  const borderClass = automation.lastExecutionStatus === 'error'
    ? 'border-rose-500/30 hover:border-rose-500/50'
    : 'border-slate-700/50 hover:border-primary-500/30';

  const RunButton = () => (
    <button
      onClick={handleRunClick}
      disabled={isRunning || automation.status === 'inactive'}
      className={`
        p-2 rounded-lg transition-all duration-200 group relative overflow-hidden
        ${isRunning
          ? 'text-primary-400 bg-primary-400/10 cursor-wait'
          : automation.status === 'inactive'
            ? 'text-slate-600 cursor-not-allowed'
            : 'text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10'
        }
      `}
      title={automation.status === 'inactive' ? 'הפעל את האוטומציה כדי להריץ' : 'הרץ כעת'}
    >
      {isRunning ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <Play size={16} className={automation.status === 'active' ? "group-hover:fill-current" : ""} />
      )}
    </button>
  );

  if (isGrid) {
    return (
      <div className={`
        group relative flex flex-col justify-between
        bg-slate-800/50 hover:bg-slate-800 
        backdrop-blur-sm border ${borderClass} 
        rounded-xl p-5 transition-all duration-300 
        ${statusGlow} hover:-translate-y-1
      `}>
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${automation.status === 'active' ? 'bg-primary-500/20 text-primary-400' : 'bg-slate-700/50 text-slate-500'
              }`}>
              <Settings size={20} />
            </div>
            <div>
              <h3 className="text-slate-100 font-semibold line-clamp-1 text-base group-hover:text-primary-400 transition-colors">
                {automation.name}
              </h3>
              <span className="text-xs text-slate-400 bg-slate-700/50 px-2 py-0.5 rounded text-center inline-block mt-1">
                {automation.category}
              </span>
            </div>
          </div>
          <DropdownMenu
            automation={automation}
            onEdit={onEdit}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
            onViewDetails={onViewDetails}
            onViewLogs={onViewLogs}
          />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-5 p-3 bg-slate-900/40 rounded-lg border border-slate-700/30">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500">הרצות</span>
            <div className="text-sm font-medium text-slate-200">{automation.executionCount.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500">שגיאות</span>
            <div className={`text-sm font-medium ${automation.errorCount > 0 ? 'text-rose-400' : 'text-slate-200'}`}>
              {automation.errorCount}
            </div>
          </div>
          <div className="col-span-2 border-t border-slate-700/30 pt-2 flex items-center gap-1.5">
            <Clock size={12} className="text-slate-500" />
            <span className="text-xs text-slate-400" dir="ltr">{automation.lastRun}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between mt-auto">
          <StatusBadge status={automation.lastExecutionStatus} />
          <div className="flex items-center gap-2">
            <div className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
              <button
                onClick={() => onViewLogs(automation.id)}
                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors"
                title="צפה בלוגים"
              >
                <FileText size={16} />
              </button>
              <RunButton />
            </div>
            <div className="w-px h-4 bg-slate-700 mx-1"></div>
            <Toggle
              checked={automation.status === 'active'}
              onChange={(val) => onToggle(automation.id, val)}
            />
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className={`
      group flex flex-col md:flex-row md:items-center justify-between
      bg-slate-800/30 hover:bg-slate-800/80
      border ${borderClass}
      rounded-lg p-4 transition-all duration-200
      hover:shadow-md
    `}>
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center transition-colors ${automation.status === 'active' ? 'bg-primary-500/20 text-primary-400' : 'bg-slate-700/50 text-slate-500'
          }`}>
          <Settings size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="text-slate-100 font-medium truncate group-hover:text-primary-400 transition-colors">
            {automation.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-400 bg-slate-700/30 px-2 py-0.5 rounded border border-slate-700/50">
              {automation.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500" dir="ltr">
              <Clock size={10} />
              {automation.lastRun}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 mt-4 md:mt-0 flex-shrink-0">
        <div className="flex items-center gap-6 text-sm text-slate-400 border-e border-slate-700/50 pe-6 w-32 justify-center">
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase">הרצות</span>
            <span className="text-slate-200">{automation.executionCount.toLocaleString()}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase">שגיאות</span>
            <span className={`font-medium ${automation.errorCount > 0 ? 'text-rose-400' : 'text-slate-200'}`}>
              {automation.errorCount}
            </span>
          </div>
        </div>

        {/* Actions Column */}
        <div className="flex items-center gap-2 w-28 justify-center">
          <RunButton />
          <button
            onClick={() => onViewLogs(automation.id)}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-lg transition-colors"
            title="צפה בלוגים"
          >
            <FileText size={16} />
          </button>
        </div>

        <div className="flex items-center gap-4 w-auto justify-end">
          <div className="w-20 flex justify-center">
            <StatusBadge status={automation.lastExecutionStatus} />
          </div>
          <div className="h-6 w-px bg-slate-700/50 hidden md:block"></div>
          <Toggle
            checked={automation.status === 'active'}
            onChange={(val) => onToggle(automation.id, val)}
          />
          <DropdownMenu
            automation={automation}
            onEdit={onEdit}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
            onViewDetails={onViewDetails}
            onViewLogs={onViewLogs}
          />
        </div>
      </div>
    </div>
  );
};