import React from 'react';
import { LayoutGrid, List, Zap, Settings } from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onSettingsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, onSettingsClick }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-tr from-primary-600 to-indigo-400 p-2.5 rounded-xl shadow-lg shadow-primary-500/20">
          <Zap className="text-white" size={24} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
            מרכז אוטומציות
          </h1>
          <p className="text-sm text-slate-500">ניהול ובקרה של תהליכי N8N</p>
        </div>
      </div>

      <div className="flex items-center gap-3 self-start md:self-auto">
        <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all ${viewMode === 'grid'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
              }`}
            aria-label="תצוגת רשת"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-all ${viewMode === 'list'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
              }`}
            aria-label="תצוגת רשימה"
          >
            <List size={18} />
          </button>
        </div>

        <button
          onClick={onSettingsClick}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          aria-label="הגדרות"
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
};