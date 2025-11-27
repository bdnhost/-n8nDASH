import React from 'react';
import { X, CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { LogEntry, Automation } from '../types';

interface LogsModalProps {
  isOpen: boolean;
  onClose: () => void;
  automation: Automation | null;
  logs: LogEntry[];
}

export const LogsModal: React.FC<LogsModalProps> = ({ isOpen, onClose, automation, logs }) => {
  if (!isOpen || !automation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">היסטוריית ריצות</h3>
            <p className="text-sm text-slate-400">{automation.name}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-white hover:bg-slate-800 p-2 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[60vh] overflow-y-auto p-0">
          <table className="w-full text-sm text-right">
            <thead className="text-xs text-slate-500 uppercase bg-slate-800/50 sticky top-0 backdrop-blur-md">
              <tr>
                <th className="px-6 py-3 font-medium">סטטוס</th>
                <th className="px-6 py-3 font-medium">זמן ריצה</th>
                <th className="px-6 py-3 font-medium">משך</th>
                <th className="px-6 py-3 font-medium">הודעה</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <StatusIcon status={log.status} />
                  </td>
                  <td className="px-6 py-4 text-slate-300 font-mono text-xs" dir="ltr">
                    {log.timestamp}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {log.duration}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {log.message}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    לא נמצאו ריצות בהיסטוריה
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};

const StatusIcon = ({ status }: { status: LogEntry['status'] }) => {
  switch (status) {
    case 'success':
      return <div className="flex items-center gap-2 text-emerald-400"><CheckCircle2 size={16} /> <span>הצלחה</span></div>;
    case 'warning':
      return <div className="flex items-center gap-2 text-amber-400"><AlertTriangle size={16} /> <span>אזהרה</span></div>;
    case 'error':
      return <div className="flex items-center gap-2 text-rose-400"><XCircle size={16} /> <span>שגיאה</span></div>;
  }
};
