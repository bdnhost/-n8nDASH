import React, { useState } from 'react';
import { X, Settings, Clock, Play, FileText, Edit, Trash2, Copy, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Automation, ExecutionStatus } from '../types';
import { StatusBadge } from './ui/StatusBadge';

interface AutomationDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    automation: Automation | null;
    onRun: (id: string) => Promise<void>;
    onToggle: (id: string, newState: boolean) => void;
    onEdit: (automation: Automation) => void;
    onDelete: (id: string) => void;
    onDuplicate: (automation: Automation) => void;
}

export const AutomationDetailsModal: React.FC<AutomationDetailsModalProps> = ({
    isOpen,
    onClose,
    automation,
    onRun,
    onToggle,
    onEdit,
    onDelete,
    onDuplicate
}) => {
    const [isRunning, setIsRunning] = useState(false);

    if (!isOpen || !automation) return null;

    const handleRun = async () => {
        if (isRunning) return;
        setIsRunning(true);
        try {
            await onRun(automation.id);
        } finally {
            setIsRunning(false);
        }
    };

    const handleToggle = () => {
        onToggle(automation.id, automation.status === 'inactive');
    };

    const getStatusIcon = (status: ExecutionStatus) => {
        switch (status) {
            case 'success':
                return <CheckCircle2 size={16} className="text-emerald-400" />;
            case 'warning':
                return <AlertCircle size={16} className="text-amber-400" />;
            case 'error':
                return <AlertCircle size={16} className="text-rose-400" />;
            default:
                return <Zap size={16} className="text-slate-400" />;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-slate-900 border border-slate-700 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${automation.status === 'active'
                                ? 'bg-primary-500/20 text-primary-400'
                                : 'bg-slate-700/50 text-slate-500'
                            }`}>
                            <Settings size={24} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white">{automation.name}</h3>
                            <div className="flex items-center gap-3 mt-2">
                                <span className="text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                                    {automation.category}
                                </span>
                                <StatusBadge status={automation.lastExecutionStatus} />
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-500 hover:text-white hover:bg-slate-800 p-2 rounded-lg transition-colors"
                        title="סגור"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                        {/* Left Column - Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Status and Actions */}
                            <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="text-lg font-semibold text-white">סטטוס ופעולות</h4>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={handleToggle}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${automation.status === 'active'
                                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                                    : 'bg-slate-700 text-slate-400 border border-slate-600'
                                                }`}
                                        >
                                            {automation.status === 'active' ? 'פעיל' : 'מושבת'}
                                        </button>
                                        <button
                                            onClick={handleRun}
                                            disabled={isRunning || automation.status === 'inactive'}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isRunning || automation.status === 'inactive'
                                                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                                    : 'bg-emerald-500 hover:bg-emerald-400 text-white'
                                                }`}
                                        >
                                            {isRunning ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    מריץ...
                                                </>
                                            ) : (
                                                <>
                                                    <Play size={16} />
                                                    הרץ עכשיו
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Statistics Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                                        <div className="text-2xl font-bold text-white mb-1">
                                            {automation.executionCount.toLocaleString()}
                                        </div>
                                        <div className="text-sm text-slate-400">סך הכל הרצות</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                                        <div className={`text-2xl font-bold mb-1 ${automation.errorCount > 0 ? 'text-rose-400' : 'text-white'
                                            }`}>
                                            {automation.errorCount}
                                        </div>
                                        <div className="text-sm text-slate-400">שגיאות</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                                        <div className="text-2xl font-bold text-white mb-1">
                                            {automation.errorCount > 0
                                                ? `${((automation.executionCount - automation.errorCount) / automation.executionCount * 100).toFixed(1)}%`
                                                : '100%'
                                            }
                                        </div>
                                        <div className="text-sm text-slate-400">אחוז הצלחה</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                                        <div className="flex items-center gap-2 text-white mb-1">
                                            <Clock size={16} className="text-slate-400" />
                                            <span className="text-sm">{automation.lastRun}</span>
                                        </div>
                                        <div className="text-sm text-slate-400">ריצה אחרונה</div>
                                    </div>
                                </div>
                            </div>

                            {/* Webhook Information */}
                            {automation.webhookUrl && (
                                <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                                    <h4 className="text-lg font-semibold text-white mb-4">Webhook</h4>
                                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                                        <code className="text-sm text-slate-300 break-all">
                                            {automation.webhookUrl}
                                        </code>
                                    </div>
                                    <p className="text-sm text-slate-400 mt-2">
                                        ניתן להשתמש בכתובת זו כדי להפעיל את האוטומציה מבחוץ
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Right Column - Actions and Info */}
                        <div className="space-y-6">
                            {/* Quick Actions */}
                            <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                                <h4 className="text-lg font-semibold text-white mb-4">פעולות מהירות</h4>
                                <div className="space-y-3">
                                    <button
                                        onClick={() => onEdit(automation)}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors text-right"
                                    >
                                        <Edit size={18} />
                                        <span>ערוך אוטומציה</span>
                                    </button>
                                    <button
                                        onClick={() => onDuplicate(automation)}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors text-right"
                                    >
                                        <Copy size={18} />
                                        <span>שכפל אוטומציה</span>
                                    </button>
                                    <button
                                        onClick={() => onDelete(automation.id)}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-lg transition-colors text-right"
                                    >
                                        <Trash2 size={18} />
                                        <span>מחק אוטומציה</span>
                                    </button>
                                </div>
                            </div>

                            {/* Automation Info */}
                            <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                                <h4 className="text-lg font-semibold text-white mb-4">מידע על האוטומציה</h4>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-slate-400">מזהה:</span>
                                        <code className="text-xs text-slate-300 bg-slate-900 px-2 py-1 rounded">
                                            {automation.id}
                                        </code>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-slate-400">סטטוס נוכחי:</span>
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(automation.lastExecutionStatus)}
                                            <span className={`text-sm ${automation.lastExecutionStatus === 'success' ? 'text-emerald-400' :
                                                    automation.lastExecutionStatus === 'warning' ? 'text-amber-400' :
                                                        'text-rose-400'
                                                }`}>
                                                {automation.lastExecutionStatus === 'success' ? 'תקין' :
                                                    automation.lastExecutionStatus === 'warning' ? 'אזהרה' : 'שגיאה'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-slate-400">נוצר:</span>
                                        <span className="text-sm text-slate-300">לפני 3 ימים</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-slate-400">עודכן:</span>
                                        <span className="text-sm text-slate-300">היום, 14:30</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex gap-3 p-6 border-t border-slate-800 bg-slate-900/50">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        סגור
                    </button>
                    <button
                        onClick={() => onEdit(automation)}
                        className="flex-1 px-4 py-3 text-sm font-medium text-white bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        <Edit size={16} />
                        ערוך אוטומציה
                    </button>
                </div>
            </div>
        </div>
    );
};